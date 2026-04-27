export const XP_RULES = {
  sprint_complete: 50,
  quiz_correct:    10,
  quiz_attempted:  3,
  checkin_complete: 5,
  win_logged:      5,
  streak_3:        25,
  streak_7:        50,
  streak_14:       100,
  micro_task:      5,
}

export function calculateLevel(totalXP) {
  return Math.min(50, Math.floor(Math.sqrt(totalXP / 100)) + 1)
}

export function xpToNextLevel(totalXP) {
  const level = calculateLevel(totalXP)
  const nextLevelXP = Math.pow(level, 2) * 100
  return nextLevelXP - totalXP
}

export const BADGES = [
  { id: 'first_sprint',  label: 'First Sprint',   condition: (s) => s.total_sprints >= 1     },
  { id: 'streak_3',      label: '3-Day Streak',    condition: (s) => s.longest_streak >= 3    },
  { id: 'streak_7',      label: 'Week Warrior',    condition: (s) => s.longest_streak >= 7    },
  { id: 'streak_14',     label: 'Fortnight Focus', condition: (s) => s.longest_streak >= 14   },
  { id: 'perfect_quiz',  label: 'Perfect Score',   condition: (s) => s.perfect_quizzes >= 1   },
  { id: 'boss_slayer',   label: 'Boss Slayer',      condition: (s) => s.boss_battles_won >= 1 },
  { id: 'win_logger_5',  label: 'Win Logger',       condition: (s) => s.total_wins >= 5       },
  { id: 'comeback_kid',  label: 'Comeback Kid',     condition: (s) => s.total_restarts >= 1   },
]

export const DOPAMINE_REWARDS = [
  '5-min walk outside',
  'Watch one short video you enjoy',
  'Make yourself a drink',
  'Text a friend something funny',
  'Stretch for 5 minutes',
  'Play your favorite song once',
  'Close your eyes and do nothing for 5 min',
  '5 minutes of anything that makes you smile',
]

export function getRandomReward() {
  return DOPAMINE_REWARDS[Math.floor(Math.random() * DOPAMINE_REWARDS.length)]
}
