import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import type { CareerState, MonthlyPlanWithMilestones } from '@/lib/types'

const STATE_LABELS: Record<string, string> = {
  INTERNAL_PLATEAU: 'Internal Plateau',
  ROLE_RECONFIGURATION: 'Role Reconfiguration',
  PRE_MOVE_CLARITY: 'Pre-Move Clarity',
  ACTIVE_TRANSITION: 'Active Transition',
}

export default async function DashboardPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  // If no career state yet, push user through onboarding
  const { data: careerState } = await supabase
    .from('career_state')
    .select('*')
    .eq('user_id', user!.id)
    .eq('is_active', true)
    .maybeSingle<CareerState>()

  if (!careerState) {
    redirect('/onboarding')
  }

  // Fetch active plan with its milestones
  const { data: plan } = await supabase
    .from('monthly_plan')
    .select('*, milestones(*)')
    .eq('user_id', user!.id)
    .eq('status', 'active')
    .order('created_at', { ascending: false })
    .maybeSingle<MonthlyPlanWithMilestones>()

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-sm text-gray-500 mt-1">
          Career state:{' '}
          <span className="font-medium text-gray-700">
            {STATE_LABELS[careerState.state_type] ?? careerState.state_type}
          </span>
        </p>
      </div>

      {/* Career state summary */}
      {careerState.ai_summary && (
        <div className="bg-blue-50 border border-blue-100 rounded-xl p-5">
          <p className="text-sm text-blue-800 leading-relaxed">{careerState.ai_summary}</p>
        </div>
      )}

      {/* Active plan or CTA */}
      {!plan ? (
        <div className="bg-white rounded-xl border border-gray-200 p-8 text-center">
          <h2 className="font-semibold text-gray-900 mb-2">No active plan yet</h2>
          <p className="text-sm text-gray-500 mb-6">
            Generate your first monthly execution plan based on your career state.
          </p>
          {/* Plan generation wired up in Phase 3 */}
          <button
            disabled
            className="px-5 py-2.5 bg-black text-white text-sm font-medium rounded-lg opacity-40 cursor-not-allowed"
          >
            Generate Plan — coming soon
          </button>
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
          <div>
            <p className="text-xs font-medium text-gray-400 uppercase tracking-wide">
              {plan.focus_area}
            </p>
            <h2 className="text-lg font-semibold text-gray-900 mt-1">{plan.primary_goal}</h2>
          </div>

          {/* Milestone preview — full UI in Phase 6 */}
          {plan.milestones && plan.milestones.length > 0 && (
            <div className="border-t border-gray-100 pt-4">
              <p className="text-xs font-medium text-gray-400 uppercase tracking-wide mb-3">
                Milestones ({plan.milestones.length})
              </p>
              <ul className="space-y-2">
                {plan.milestones.slice(0, 4).map((m) => (
                  <li key={m.id} className="flex items-center gap-3 text-sm text-gray-700">
                    <span
                      className={`w-2 h-2 rounded-full flex-shrink-0 ${
                        m.status === 'completed'
                          ? 'bg-green-400'
                          : m.status === 'in_progress'
                          ? 'bg-yellow-400'
                          : 'bg-gray-300'
                      }`}
                    />
                    {m.title}
                  </li>
                ))}
                {plan.milestones.length > 4 && (
                  <li className="text-xs text-gray-400">
                    +{plan.milestones.length - 4} more
                  </li>
                )}
              </ul>
            </div>
          )}

          <div className="border-t border-gray-100 pt-4">
            <Link
              href="/checkin"
              className="inline-block px-4 py-2 bg-black text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-colors"
            >
              Weekly check-in
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}
