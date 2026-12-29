import type { Metadata } from "next"
import { SignIn } from "@clerk/nextjs"
import { authAppearance } from "@/components/auth/appearance"
import { AuthPanel } from "@/components/auth/auth-panel"

export const metadata: Metadata = { title: "Sign in | CodePulse" }

export default function SignInPage() {
  return (
    <AuthPanel
      title="Welcome back"
      lead="Sign in to see which snippets are due today."
      swap={{
        question: "New here?",
        label: "Create an account",
        href: "/sign-up",
      }}
    >
      <SignIn forceRedirectUrl="/dashboard" appearance={authAppearance} />
    </AuthPanel>
  )
}
