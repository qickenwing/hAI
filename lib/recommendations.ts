import data from '@/data/recommendations.json'

type Pattern = {
  id: string
  verdict: string
  why: string
  workflow: string[]
}

const patterns = data.patterns as Record<string, Pattern>

export function getRecommendation(task: string, recall: string, position: string): Pattern {
  // Admin and brainstorming have simple mappings regardless of other factors
  if (task === 'admin') return patterns.low_stakes
  if (task === 'brainstorming') return patterns.brainstorm

  // Studying is inherently about future recall — treat all recall answers the same
  if (task === 'studying') return patterns.study_guide

  // Done with work → always use as verifier
  if (position === 'done') return patterns.verifier

  // No recall needed → use freely (for non-studying tasks)
  if (recall === 'no') return patterns.low_stakes

  // From here: recall is yes/maybe, position is start/stuck
  // treat 'maybe' the same as 'yes' — err on the side of caution

  if (task === 'reading') return patterns.reading_assist

  if (position === 'start') {
    if (task === 'essay') return patterns.writing_scaffold
    // pset, coding → scaffold danger
    return patterns.scaffold_danger
  }

  if (position === 'stuck') {
    // pset, essay, coding → stuck helper
    return patterns.stuck_helper
  }

  return patterns.stuck_helper
}
