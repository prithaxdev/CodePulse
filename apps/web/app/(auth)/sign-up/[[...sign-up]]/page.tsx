import type { Metadata } from "next"
import { SignUp } from "@clerk/nextjs"
import { authAppearance } from "@/components/auth/appearance"
import { AuthPanel } from "@/components/auth/auth-panel"

export const metadata: Metadata = { title: "Create your account | CodePulse" }

export default function SignUpPage() {
  return (
    <AuthPanel
      title="Create your account"
      lead="Free forever for students. No credit card. No nonsense."
      swap={{
        question: "Already have an account?",
        label: "Sign in",
        href: "/sign-in",
      }}
    >
      {/* forceRedirectUrl overrides Clerk Dashboard redirect settings — guarantees
          new users always land on onboarding regardless of dashboard config. */}
      <SignUp forceRedirectUrl="/onboarding" appearance={authAppearance} />
    </AuthPanel>
  )
}
