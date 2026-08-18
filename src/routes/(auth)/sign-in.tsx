import { useState } from "react"
import { createFileRoute, Link, useNavigate } from '@tanstack/react-router'
import { useForm } from "@tanstack/react-form"
import { LogIn } from 'lucide-react'
import { z } from "zod"

import { ModeToggle } from '@/components/mode-toggle'
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "@/components/ui/card"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Spinner } from "@/components/ui/spinner"

import { authClient } from "@/lib/auth-client"
import { cn } from "@/lib/utils"

export const Route = createFileRoute('/(auth)/sign-in')({
  component: RouteComponent,
})

const formSchema = z.object({
  email: z.string().min(1),
  password: z.string().min(1)
})

function RouteComponent() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<undefined | string>(undefined)

  const navigate = useNavigate({ from: "/" })

  const form = useForm({
    defaultValues: {
      email: "",
      password: ""
    },
    validators: {
      onSubmit: formSchema
    },
    onSubmit: async (values) => {
      setIsSubmitting(true)
      setSubmitError(undefined)

      await new Promise((resolve) => setTimeout(resolve, 3500))

      await authClient.signIn.email({
        email: values.value.email,
        password: values.value.password
      }, {
        onSuccess: () => {
          navigate({ to: "/app" })
        },
        onError: (ctx) => {
          console.log("Error ctx:", ctx)
          setSubmitError(ctx.error.message)
          setIsSubmitting(false)
        }
      })
    }
  })

  return (
    <div className="w-full h-dvh flex justify-center items-center">
      <ModeToggle className="absolute top-4 right-4" />
      <Card className="w-full max-w-sm max-sm:bg-background max-sm:shadow-none max-sm:ring-0 max-sm:border-none max-sm:ring-none">
        <CardHeader>
          <LogIn className="w-12 h-12 mx-auto dark:bg-input/30 text-muted-foreground border-1 border-input rounded-xl p-2 mb-4 shadow-sm" />
          <CardTitle>Sign in with email</CardTitle>
          <CardDescription>This is a template sign in, for checking if project config is working.</CardDescription>
        </CardHeader>
        <CardContent>
          <form 
            onSubmit={e => {
              e.preventDefault()
              form.handleSubmit()
            }}
          >
            <FieldGroup>
              <form.Field
                name="email"
                children={(field) => {
                  const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid

                  return (
                    <Field data-invalid={isInvalid}>
                      <FieldLabel htmlFor={field.name}>Email</FieldLabel>
                      <Input 
                        id={field.name}
                        name={field.name}
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={e => field.handleChange(e.target.value)}
                        aria-invalid={isInvalid}
                        placeholder="john.doe@email.com"
                        autoComplete="off"
                        disabled={isSubmitting}
                        required
                      />
                      {isInvalid && (
                        <FieldError errors={field.state.meta.errors} />
                      )}
                    </Field>
                  )
                }}
              />
              <form.Field
                name="password"
                children={(field) => {
                  const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid

                  return (
                    <Field data-invalid={isInvalid}>
                      <div className="flex items-center">
                        <FieldLabel htmlFor="password">Password</FieldLabel>
                        <a
                          href="#"
                          className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                        >
                          Forgot your password?
                        </a>
                      </div>
                      <Input 
                        id={field.name}
                        name={field.name}
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={e => field.handleChange(e.target.value)}
                        aria-invalid={isInvalid}
                        type="password"
                        placeholder="superHard-password12"
                        autoComplete="off"
                        disabled={isSubmitting}
                        required
                      />
                      {isInvalid && (
                        <FieldError errors={field.state.meta.errors} />
                      )}
                    </Field>
                  )
                }}
              />
              <Field>
                <FieldError errors={[{message: submitError}]} />
                <Button type="submit" className="relative" disabled={isSubmitting}>
                  <div className={cn("absolute opacity-100 scale-100 blur-0 transition-all", isSubmitting && "opacity-0 scale-25 blur-[4px]")}>Sign in</div>
                  <div className={cn("absolute flex items-center opacity-100 scale-100 blur-0 transition-all", !isSubmitting && "opacity-0 scale-25 blur-[4px]")}>
                    <Spinner className="mr-2" /> Signing in
                  </div>
                </Button>
                <FieldDescription className="text-center">
                  Don&apos;t have an account? <Link to="/sign-up">Sign up</Link>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
