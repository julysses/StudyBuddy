export function buildSchedule({ examDate, dailyHours, units }) {
  const today = new Date()
  const exam = new Date(examDate)
  const daysUntilExam = Math.ceil((exam - today) / (1000 * 60 * 60 * 24))
  const sprintsPerDay = Math.floor((dailyHours * 60) / 30)
  const mode = daysUntilExam < 7 ? 'quick_start' : 'standard'

  if (mode === 'quick_start') {
    return buildQuickStartSchedule({ daysUntilExam, sprintsPerDay, units, examDate })
  }
  return buildStandardSchedule({ daysUntilExam, sprintsPerDay, units, examDate })
}

function buildStandardSchedule({ daysUntilExam, sprintsPerDay, units, examDate }) {
  const teachingDays = daysUntilExam - 2
  const schedule = []

  const sorted = [...units].sort((a, b) => b.complexity_score - a.complexity_score)

  const totalComplexity = sorted.reduce((sum, u) => sum + u.complexity_score, 0)
  let dayOffset = 0

  sorted.forEach(unit => {
    const daysAllocated = Math.max(1, Math.round((unit.complexity_score / totalComplexity) * teachingDays))
    const initialDay = dayOffset
    dayOffset += daysAllocated

    schedule.push({ unitId: unit.id, type: 'study', dayOffset: initialDay })

    ;[2, 5, 9].forEach(gap => {
      const reviewDay = initialDay + gap
      if (reviewDay < daysUntilExam - 1) {
        schedule.push({ unitId: unit.id, type: 'review', dayOffset: reviewDay })
      }
    })
  })

  ;[daysUntilExam - 2, daysUntilExam - 1].forEach(day => {
    sorted.forEach(unit => {
      schedule.push({ unitId: unit.id, type: 'final_review', dayOffset: day })
    })
  })

  return groupScheduleByDay(schedule, sprintsPerDay, examDate)
}

function buildQuickStartSchedule({ daysUntilExam, sprintsPerDay, units, examDate }) {
  const sorted = [...units].sort((a, b) =>
    (b.exam_probability * b.complexity_score) - (a.exam_probability * a.complexity_score)
  )

  const schedule = []
  let dayOffset = 0

  sorted.forEach((unit, i) => {
    schedule.push({ unitId: unit.id, type: 'cram', dayOffset })
    if ((i + 1) % sprintsPerDay === 0) dayOffset++
  })

  schedule.push({ unitId: null, type: 'boss_battle', dayOffset: daysUntilExam - 1 })

  return groupScheduleByDay(schedule, sprintsPerDay, examDate)
}

function groupScheduleByDay(schedule, sprintsPerDay, examDate) {
  const grouped = {}
  schedule.forEach(item => {
    if (!grouped[item.dayOffset]) grouped[item.dayOffset] = []
    if (grouped[item.dayOffset].length < sprintsPerDay) {
      grouped[item.dayOffset].push(item)
    }
  })

  const exam = new Date(examDate)
  return Object.entries(grouped).map(([dayOffset, topics]) => {
    const date = new Date(exam)
    date.setDate(date.getDate() - parseInt(dayOffset))
    return {
      scheduled_date: date.toISOString().split('T')[0],
      sprint_count: topics.length,
      topics,
      status: 'pending',
    }
  })
}

export function reschedule({ missedSessions, remainingSchedule, dailyHours }) {
  const sprintsPerDay = Math.floor((dailyHours * 60) / 30)
  const maxSprintsPerDay = Math.floor(sprintsPerDay * 1.2)

  const missedTopics = missedSessions.flatMap(s => s.topics)
  const redistributeOver = 3

  const chunkSize = Math.ceil(missedTopics.length / redistributeOver)
  const chunks = []
  for (let i = 0; i < missedTopics.length; i += chunkSize) {
    chunks.push(missedTopics.slice(i, i + chunkSize))
  }

  const updated = [...remainingSchedule]
  chunks.forEach((chunk, i) => {
    if (updated[i]) {
      const combined = [...updated[i].topics, ...chunk]
      if (combined.length > maxSprintsPerDay) {
        updated[i].overloaded = true
      }
      updated[i].topics = combined
      updated[i].sprint_count = combined.length
    }
  })

  return { updatedSchedule: updated, overloaded: updated.some(d => d.overloaded) }
}
