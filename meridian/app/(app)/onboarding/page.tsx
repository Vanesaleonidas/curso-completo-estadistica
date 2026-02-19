// Onboarding: career diagnostic form
// Phase 5 will wire this to /api/analyze_state and then /api/generate_monthly_plan
// This stub shows the question structure so the shape is established now.

export default function OnboardingPage() {
  return (
    <div className="space-y-8 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Career Diagnostic</h1>
        <p className="text-gray-500 mt-2 text-sm leading-relaxed">
          Answer 6 questions honestly. We&apos;ll classify your current career state and generate
          your first monthly execution plan.
        </p>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 divide-y divide-gray-100">
        {QUESTIONS.map((q, i) => (
          <div key={q.id} className="p-5">
            <p className="text-sm font-medium text-gray-900 mb-1">
              <span className="text-gray-400 mr-2">{i + 1}.</span>
              {q.label}
            </p>
            <p className="text-xs text-gray-400 mb-3">{q.hint}</p>

            {q.type === 'textarea' && (
              <textarea
                disabled
                placeholder="Full form coming in Phase 5…"
                rows={3}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-400 resize-none bg-gray-50 cursor-not-allowed"
              />
            )}
            {q.type === 'scale' && (
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    disabled
                    className="w-10 h-10 rounded-lg border border-gray-200 text-sm text-gray-400 bg-gray-50 cursor-not-allowed"
                  >
                    {n}
                  </button>
                ))}
              </div>
            )}
            {q.type === 'select' && (
              <div className="flex flex-wrap gap-2">
                {q.options?.map((opt) => (
                  <button
                    key={opt.value}
                    disabled
                    className="px-3 py-1.5 rounded-lg border border-gray-200 text-sm text-gray-400 bg-gray-50 cursor-not-allowed"
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="flex items-center gap-3">
        <button
          disabled
          className="px-6 py-2.5 bg-black text-white text-sm font-medium rounded-lg opacity-40 cursor-not-allowed"
        >
          Analyze my career state — coming in Phase 5
        </button>
      </div>
    </div>
  )
}

// Question definitions — mirrors DiagnosticAnswers in lib/types.ts
const QUESTIONS = [
  {
    id: 'q1_current_role',
    label: 'What is your current role and how long have you been in it?',
    hint: 'Be specific: title, company type, years.',
    type: 'textarea',
  },
  {
    id: 'q2_biggest_challenge',
    label: 'What is your biggest professional challenge right now?',
    hint: 'What keeps you stuck or frustrated at work?',
    type: 'textarea',
  },
  {
    id: 'q3_desired_outcome',
    label: 'What would a successful career outcome look like in 12 months?',
    hint: 'Think concretely: role, environment, responsibilities.',
    type: 'textarea',
  },
  {
    id: 'q4_timeline_pressure',
    label: 'How much pressure do you feel to make a change?',
    hint: 'Be honest — urgency shapes the plan.',
    type: 'select',
    options: [
      { value: 'low', label: 'Low — no rush' },
      { value: 'medium', label: 'Medium — within a year' },
      { value: 'high', label: 'High — within 6 months' },
      { value: 'urgent', label: 'Urgent — now' },
    ],
  },
  {
    id: 'q5_energy_level',
    label: 'How is your current energy level at work?',
    hint: '1 = completely drained, 5 = energized and engaged.',
    type: 'scale',
  },
  {
    id: 'q6_clarity_level',
    label: 'How clear are you on what you want next in your career?',
    hint: '1 = no idea, 5 = very clear direction.',
    type: 'scale',
  },
] as const
