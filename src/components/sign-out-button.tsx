import { useState } from "react"
import { useNavigate } from "@tanstack/react-router"

import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"
import { authClient } from "@/lib/auth-client"
import { cn } from "@/lib/utils"


export function SignOutButton({ className }: { className?: string }) {
  const [signingOut, setSigningOut] = useState(false)

  const navigate = useNavigate()

  const signOut = async () => {
    setSigningOut(true)
  
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          navigate({ to: "/" })
        },
        onError: () => {
          setSigningOut(false)
        }
      }
    })
  }

  return (
    <Button type="submit" className={cn("relative tranition-all duration-200 w-20 h-8", signingOut && "w-30 h-8", className)} disabled={signingOut} onClick={signOut}>
      <div className={cn("absolute opacity-100 scale-100 blur-0 transition-all", signingOut && "opacity-0 scale-25 blur-[4px]")}>Sign out</div>
      <div className={cn("absolute flex items-center opacity-100 scale-100 blur-0 transition-all", !signingOut && "opacity-0 scale-25 blur-[4px]")}>
        <Spinner className="mr-1" /> Signing out
      </div>
    </Button>
  )
}