
import { Fingerprint, ArrowLeft, ShieldCheck, KeyRound } from 'lucide-solid'
import type { SignupValues } from '../../../utils/zod.signup.schema'

type PasskeyUIProps = {
  onBack?: () => void
  onCreatePasskey?: () => void
  onFinalSignup?: () => void
  passkeyCreated?: boolean
  signupData: SignupValues | null,
  loading?: boolean
}

export default function PasskeyUI(props: PasskeyUIProps) {
  return (
    <div class="space-y-8">
      <div class="space-y-3">
        <button
          type="button"
          onClick={props.onBack}
          class="flex items-center gap-2 text-sm text-neutral-500 hover:text-black dark:hover:text-white transition-colors"
        >
          <ArrowLeft size={17} />
          Edit account details
        </button>

        <div class="space-y-2 pt-3">
          <h2 class="text-3xl font-semibold tracking-[-0.045em]">
            Secure your account.
          </h2>

          <p class="text-sm leading-relaxed text-neutral-400">
            Create a passkey for faster, safer sign-ins to DeenX.
          </p>
        </div>
      </div>

      {/* Fingerprint */}
      <div class="flex flex-col items-center justify-center py-8">
        <div class="relative flex size-32 items-center justify-center rounded-full border border-neutral-200 dark:border-white/10">
          <div class="absolute inset-3 rounded-full border border-neutral-200 dark:border-white/10" />

          <Fingerprint
            size={66}
            strokeWidth={1.2}
            class="text-black dark:text-white"
          />
        </div>

        <h3 class="mt-7 text-lg font-semibold">
          Your device. Your identity.
        </h3>

        <p class="mt-2 max-w-70 text-center text-sm leading-relaxed text-neutral-400">
          Use your fingerprint, face recognition or device PIN to protect your account.
        </p>
      </div>

      {/* Benefits */}
      <div class="space-y-5 border-y border-neutral-200 py-6 dark:border-neutral-800">
        <div class="flex items-start gap-4">
          <ShieldCheck size={21} class="mt-0.5 shrink-0 text-neutral-500" />
          <div>
            <p class="text-sm font-semibold">Stronger protection</p>
            <p class="mt-1 text-xs leading-relaxed text-neutral-400">
              Passkeys are resistant to phishing and password theft.
            </p>
          </div>
        </div>

        <div class="flex items-start gap-4">
          <KeyRound size={21} class="mt-0.5 shrink-0 text-neutral-500" />
          <div>
            <p class="text-sm font-semibold">No password to remember</p>
            <p class="mt-1 text-xs leading-relaxed text-neutral-400">
              Authenticate using your device's built-in security.
            </p>
          </div>
        </div>
      </div>
      {/* Action */}
      <div class="space-y-4">
        {props.passkeyCreated ? (
          <button
            type="button"
            disabled={props.loading}
            onClick={props.onFinalSignup}
            class="flex w-full items-center justify-center gap-2 bg-black px-5 py-4 font-semibold text-white transition hover:bg-neutral-800 disabled:opacity-50 dark:bg-white dark:text-black"
          >
            {props.loading ? "Creating your account..." : "Complete signup"}
            {!props.loading && <ShieldCheck size={19} />}
          </button>
        ) : (
          <button
            type="button"
            disabled={props.loading}
            onClick={props.onCreatePasskey}
            class="flex w-full items-center justify-center gap-2 bg-black px-5 py-4 font-semibold text-white transition hover:bg-neutral-800 disabled:opacity-50 dark:bg-white dark:text-black"
          >
            {props.loading ? "Setting up passkey..." : "Create a passkey"}
            {!props.loading && <Fingerprint size={19} />}
          </button>
        )}

        <p class="text-center text-xs leading-relaxed text-neutral-500">
          Your biometric information never leaves your device.
        </p>
      </div>
    </div>
  )
}
