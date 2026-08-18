import { SignOutButton } from '#/components/sign-out-button'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/app/')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div className="w-full flex flex-col px-2 md:px-4 lg:px-6 xl:px-8">
      <h1 className="mt-8 text-xl font-semibold">Welcome to the App</h1>
      <p className="mt-4 max-w-2xl">This page is protected by auth. If you made it here after signing in/up, the project's configuration is working.</p>
      <div>
        Try  to sign out {"->"} <SignOutButton />
      </div>
    </div>
  )
}
