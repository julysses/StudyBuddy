export function calculateFadingLevel(profile) {
  const {
    consecutive_sessions_completed,
    checkin_completion_rate_14d,
    avg_quiz_accuracy_14d,
    current_streak,
  } = profile

  let level = 0
  if (consecutive_sessions_completed >= 7) level = Math.max(level, 1)
  if (checkin_completion_rate_14d >= 0.8)  level = Math.max(level, 2)
  if (avg_quiz_accuracy_14d >= 0.75)        level = Math.max(level, 3)
  if (current_streak >= 14)                 level = Math.max(level, 4)
  return level
}

export const FADING_CONFIG = {
  0: { morningNudgeEveryDay: true,  checkinQuestions: 3, showAnnotations: true  },
  1: { morningNudgeEveryDay: false, checkinQuestions: 3, showAnnotations: true  },
  2: { morningNudgeEveryDay: false, checkinQuestions: 1, showAnnotations: true  },
  3: { morningNudgeEveryDay: false, checkinQuestions: 1, showAnnotations: false },
  4: { morningNudgeEveryDay: false, checkinQuestions: 1, showAnnotations: false },
  5: { morningNudgeEveryDay: false, checkinQuestions: 0, showAnnotations: false },
}

export function shouldShowRestartProtocol(missedDays) {
  return missedDays >= 2
}

export const CRISIS_KEYWORDS = [
  "i'm done", "im done", "can't do this", "cant do this",
  "failing everything", "giving up", "hopeless", "drop out",
  "no point", "pointless", "can't catch up", "too far behind",
]

export function detectCrisis(text) {
  const lower = text.toLowerCase()
  return CRISIS_KEYWORDS.some(kw => lower.includes(kw))
}

export function adaptSessionToEnergy(energyScore, scheduledSprints) {
  if (energyScore >= 4) return { sprints: scheduledSprints, mode: 'full', challengeMode: true }
  if (energyScore === 3) return { sprints: scheduledSprints, mode: 'full', attentionCheckInterval: 5 }
  if (energyScore === 2) return { sprints: 1, mode: 'reduced', offerAudioOnly: true }
  if (energyScore === 1) return { sprints: 0, mode: 'micro', offerReschedule: true }
  return { sprints: scheduledSprints, mode: 'full' }
}

export const MICRO_TASK_SEQUENCE = [
  { task: 'Read the Big Picture Hook', seconds: 30, xp: 5 },
  { task: 'Read 1 mnemonic from the Vault', seconds: 30, xp: 5 },
  { task: 'Answer 1 fill-in-blank question', seconds: 60, xp: 5 },
  { task: 'Read 1 ELI5 explanation', seconds: 90, xp: 5 },
]

export function checkForAutoWins({ sprintCompleted, quizScore, streak, previousQuizScore }) {
  const wins = []
  if (sprintCompleted) {
    wins.push({ type: 'sprint_complete', text: 'Completed a full sprint session', xp: 10 })
  }
  if (quizScore >= 0.7) {
    wins.push({ type: 'quiz_score', text: `Scored ${Math.round(quizScore * 100)}% on quiz`, xp: 15 })
  }
  if ([3, 7, 14, 30].includes(streak)) {
    wins.push({ type: 'streak_milestone', text: `${streak}-day study streak`, xp: 25 })
  }
  if (previousQuizScore && quizScore - previousQuizScore >= 0.1) {
    wins.push({
      type: 'accuracy_improvement',
      text: `Quiz accuracy improved by ${Math.round((quizScore - previousQuizScore) * 100)}%`,
      xp: 20,
    })
  }
  return wins
}
