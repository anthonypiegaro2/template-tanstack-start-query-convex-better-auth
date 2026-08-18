import { ModeToggle } from '#/components/mode-toggle'
import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/')({ component: Home })

const setUpItems = ["TanStack Query", "Convex", "Better-Auth", "Dark Mode"]

function Home() {
  return (
    <div className="p-8">
      <ModeToggle className="absolute top-4 right-4" />
      <h1 className="text-4xl font-bold">Welcome to TanStack Start Template</h1>
      <p className="mt-4 text-lg">This template has set up the following for you:</p>
      <ul className="list-disc pl-8">
        {setUpItems.map(item => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <p className="mt-2 text-lg">
        The only configuration left is the setting of the environment variables.
      </p>
      <p className="mt-1 text-base">For local variables, navigate to the .env.example file in the root of the project. All instructions are included there</p>
      <p className="mt-1 txet-base">For settings up convex variables, run the following:</p>
      <ul className="list-disc pl-8">
        <li>pnpx convex env set BETTER_AUTH_SECRET=$(openssl rand -base64 32)</li>
        <li>pnpx convex env set SITE_URL {"{your_site_url}"} (usually http://localhost:3000 for local development)</li>
        <li>pnpx convex env set TRUSTED_ORIGINS {"{trusted_origins"} (this is a list of valkues like http://localhost:3000,https://localhost:3000)</li>
      </ul>
      <p className="mt-2 text-lg">Once set, test out the project by using the sign-up, sign-in and dashbaord pages to check if the config is working.</p>
      <p className="mt-4 text-lg">
        Refer to{" "}
        <a 
          href="https://labs.convex.dev/better-auth/framework-guides/tanstack-start#usage" 
          target='blank' 
          className="text-blue-600 underline decoration-blue-300 underline-offset-4 hover:text-blue-700 hover:decoration-blue-500 transition-colors"
        >
          Convex docs
        </a> 
        {" "}for Better-Auth usage.
      </p>
      <div>
        <Link to={"/sign-in"} className="text-blue-600 underline decoration-blue-300 underline-offset-4 hover:text-blue-700 hover:decoration-blue-500 transition-colors">Test sign in</Link>
      </div>
      <div>
        <Link to="/sign-up" className="text-blue-600 underline decoration-blue-300 underline-offset-4 hover:text-blue-700 hover:decoration-blue-500 transition-colors">Test sign up</Link>
      </div>
    </div>
  )
}
