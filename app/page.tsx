import { headers } from 'next/headers'
import { auth } from '@/lib/auth'
import { TravelPlanner } from '@/components/travel-planner'

export default async function Page() {
  const session = await auth.api.getSession({ headers: await headers() })
  const user = session?.user ?? null

  return <TravelPlanner user={user ? { name: user.name, email: user.email } : null} />
}
