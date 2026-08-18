import { useState } from "react"
import { createFileRoute, Link, useNavigate } from '@tanstack/react-router'
import { useForm } from "@tanstack/react-form"
import { UserPlus } from 'lucide-react'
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

export const Route = createFileRoute('/(auth)/sign-up')({
  component: RouteComponent,
})

const formSchema = z.object({
  email: z.email(),
  password: z.string().min(8, "password must be at least 8 characters long"),
  confirmPassword: z.string()
})
.refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
})

function RouteComponent() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<undefined | string>(undefined)

  const navigate = useNavigate({ from: "/" })

  const form = useForm({
    defaultValues: {
      email: "",
      password: "",
      confirmPassword: ""
    },
    validators: {
      onSubmit: formSchema
    },
    onSubmit: async (values) => {
      setIsSubmitting(true)
      setSubmitError(undefined)

      await new Promise((resolve) => setTimeout(resolve, 3500))

      await authClient.signUp.email({
        email: values.value.email,
        password: values.value.password,
        name: values.value.email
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
          <UserPlus className="w-12 h-12 mx-auto dark:bg-input/30 text-muted-foreground border-1 border-input rounded-xl p-2 mb-4 shadow-sm" />
          <CardTitle>Sign up with email</CardTitle>
          <CardDescription>This is a template sign up, for checking if project config is working.</CardDescription>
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
                      <FieldLabel htmlFor={field.name}>Password</FieldLabel>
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
              <form.Field
                name="confirmPassword"
                children={(field) => {
                  const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid

                  return (
                    <Field data-invalid={isInvalid}>
                      <FieldLabel htmlFor={field.name}>Confirm Password</FieldLabel>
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
                  <div className={cn("absolute opacity-100 scale-100 blur-0 transition-all", isSubmitting && "opacity-0 scale-25 blur-[4px]")}>Sign up</div>
                  <div className={cn("absolute flex items-center opacity-100 scale-100 blur-0 transition-all", !isSubmitting && "opacity-0 scale-25 blur-[4px]")}>
                    <Spinner className="mr-2" /> Signing up
                  </div>
                </Button>
                <FieldDescription className="text-center">
                  Already have an account? <Link to={"/sign-in"}>Sign in</Link>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
