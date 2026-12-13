import { Link, useNavigate } from '@tanstack/solid-router'
import { createSignal, Show } from 'solid-js'
import { Eye, EyeClosed } from 'lucide-solid'
import { createForm } from "solid-hook-form";
import { signupSchema, type SignupValues } from '../../../utils/zod.signup.schema';
import { zodResolver } from "@hookform/resolvers/zod";
import PasskeyUI from './passkey.ui';
import { startRegistration } from '@simplewebauthn/browser';
import { createPasskeyRegistrationOptions } from '../../server/auth/passkey-registration.fn'; 
import { getDeviceFingerprint } from '../../../utils/device.finger.print';
export default function SignupPage() {
  const [showPassword, setShowPassword] = createSignal(false);
  const [loading, setLoading] = createSignal<boolean>(false);
  const [error, setError] = createSignal('');
  const [step, setStep] = createSignal<'details' | 'passkey'>('details');
  const [signupData, setSignupData] = createSignal<SignupValues | null>(null);
  const navigate = useNavigate();
  const [passkeyRegistration, setPasskeyRegistration] = createSignal<{
    attemptId: string;
    credential: Awaited<ReturnType<typeof startRegistration>>;
  } | null>(null);
  const { register, handleSubmit, errors } = createForm<SignupValues>({
    defaultValues: {
      email: "",
      fullName: "",
      password: "",
      username: "",
    },
    resolver: zodResolver(signupSchema),
  });
  const SignupAccount = async (signupValues: SignupValues) => {
    try {
      setLoading(true);
      setError("");
      //
      setSignupData({ ...signupValues });
      setStep("passkey");
    } catch (error) {
      setError(error instanceof Error ? error.message : "Signup failed");
    }
    finally {
      setLoading(false);
    }
  }
  const handleCreatePasskey = async () => {
    const data = signupData();
    if (!data) return;

    try {
      setLoading(true);
      setError("");
      const result = await createPasskeyRegistrationOptions({
        data : {
          fullName : data.fullName,
          username : data.username,
        }
      });
      const credential = await startRegistration({
        optionsJSON: result.options,
      });
      console.log("Passkey created:", credential);
      console.log("Attempt ID:", result.attemptId);
      setPasskeyRegistration({
        attemptId: result.attemptId,
        credential,
      });

    } catch (error) {
      setError(error instanceof Error ? error.message : "Passkey creation failed");
    } finally {
      setLoading(false);
    }
  };
  const handleFinalSignup = async () => {
  const data = signupData();
  const registration = passkeyRegistration();
  if (!data || !registration) {
    setError("Complete passkey registration first.");
    return;
  }
  try {
    setLoading(true);
    setError("");

    const deviceInfo = await getDeviceFingerprint();

    const response = await fetch(
      `${import.meta.env.VITE_BACKEND_URL}/api/auth/signup`,
      {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
          "x-device-fingerprint": deviceInfo.fingerprint,
        },
        body: JSON.stringify({
          fullName: data.fullName,
          username: data.username,
          email: data.email,
          password: data.password,
          attemptId: registration.attemptId,
          credential: registration.credential,
        }),
      }
    );

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.message || "Signup failed");
    }
    console.log("Signup successful:", result);
    navigate({to : "/"});
  } catch (error) {
    setError(error instanceof Error ? error.message : "Signup failed");
  } finally {
    setLoading(false);
  }
};
  const SignupForm = () => {
    return (
      <>
        <form class="space-y-7" onSubmit={handleSubmit(SignupAccount)}>
          {/* Email */}
          <div class="space-y-2.5">
            <label
              for="fullname"
              class="block text-xl font-semibold text-neutral-600 dark:text-neutral-300"
            >
              Full Name
            </label>
            <input
              type="text"
              id="fullname"
              autocomplete="fullname"
              required
              {...register("fullName")}
              placeholder="Enter your full name"
              class="w-full bg-transparent py-3 text-xl font-medium outline-none not-dark:placeholder:text-neutral-700 dark:placeholder:text-neutral-400  border-b-2 dark:border-white/20 not-dark:border-black dark:focus:border-white transition-colors duration-200"
            />
            {errors.fullName && <p class='text-sm font-semibold text-red-500'>{errors.fullName.message}</p>}
            <label
              for="username"
              class="block text-xl font-semibold text-neutral-600 dark:text-neutral-300"
            >
              Username
            </label>
            <input
              type="username"
              id="username"
              autocomplete="username"
              required
              {...register("username")}
              placeholder="Enter your username"
              class="w-full bg-transparent py-3 text-xl font-medium outline-none not-dark:placeholder:text-neutral-700 dark:placeholder:text-neutral-400 border-b-2 dark:border-white/20 not-dark:border-black focus:border-white transition-colors duration-200"
            />
            {errors.username && <p class='text-sm font-semibold text-red-500'>{errors.username.message}</p>}
            <label
              for="email"
              class="block text-xl font-semibold text-neutral-600 dark:text-neutral-300"
            >
              Email Address
            </label>

            <input
              type="email"
              id="email"
              autocomplete="email"
              required
              {...register("email")}
              placeholder="deenx@example.com"
              class="w-full bg-transparent py-3 text-xl font-medium outline-none not-dark:placeholder:text-neutral-700 dark:placeholder:text-neutral-400 border-b-2 dark:border-white/20 not-dark:border-black focus:border-white transition-colors duration-200"
            />
            {errors.email && <p class='text-sm font-semibold text-red-500'>{errors.email.message}</p>}
          </div>
          {/* Password */}
          <div class="space-y-2.5">
            <label
              for="password"
              class="block text-xl font-semibold text-neutral-600 dark:text-neutral-300"
            >
              Password
            </label>

            <div class="flex items-center">
              <input
                id="password"
                {...register("password")}
                type={showPassword() ? 'text' : 'password'}
                autocomplete="new-password"
                required
                placeholder="Enter your password"
                class="w-full border-b-2 dark:border-white/20 not-dark:border-black bg-transparent py-3 text-xl font-medium outline-none not-dark:placeholder:text-neutral-700 dark:placeholder:text-neutral-400 focus:border-white"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword())}
                aria-label={
                  showPassword() ? 'Hide password' : 'Show password'
                }
                class="px-2  not-dark:text-neutral-700 dark:text-neutral-500 hover-highlight"
              >
                {showPassword() ? <Eye /> : <EyeClosed />}
              </button>
            </div>
            {errors.password && <p class='text-sm font-semibold text-red-500'>{errors.password.message}</p>}
          </div>
          {/* Submit */}
          <button
            type="submit"
            disabled={loading()}
            class="flex w-full items-center justify-center not-disabled:cursor-pointer  disabled:cursor-not-allowed bg-black px-5 py-4 font-semibold text-white transition hover:bg-neutral-800 disabled:opacity-50 dark:bg-white dark:text-black"
          >
            {loading() ? 'Authenticating...' : 'Create a passkey →'}
          </button>

          <p class="text-center text-xs text-neutral-500">
            All details are required.
          </p>
        </form>
        {/* Error */}
        <Show when={error()}>
          <p role="alert" class="text-sm text-red-500">
            {error()}
          </p>
        </Show>
        {/* Signup */}
        <div class="border-t border-neutral-200 pt-7 text-center dark:border-neutral-800">
          <p class="text-neutral-500">
            Already have an account?{' '}
            <Link
              to="/login"
              class="font-semibold text-black underline underline-offset-4 dark:text-white"
            >
              Login
            </Link>
          </p>
        </div>
      </>
    )
  }

  return (
    <main class="min-h-screen flex items-center justify-center bg-[#fafafa] px-5 py-12 text-black dark:bg-black dark:text-white">
      <div class="w-full max-w-105">
        {/* Brand */}
        <div class="mb-12 text-center">
          <h1 class="text-4xl font-bold">
            DeenX<span class="text-neutral-400">.</span>
          </h1>

          <p class="mt-2 text-[10px] font-medium uppercase tracking-[0.3em] text-neutral-400 ">
            The Digital Islamic Hub
          </p>
        </div>

        <div class="space-y-7">
          {/* Heading */}
          <div class="space-y-2">
            <h2 class="text-3xl font-semibold tracking-[-0.045em]">
              Salam, New User
            </h2>

            <p class="text-sm leading-relaxed text-neutral-400">
              Sign up to explore DeenX.
            </p>
          </div>

          <Show when={step() === 'details'}
            fallback={
              <PasskeyUI
               onBack={() => setStep('details')}
                signupData={signupData()}
                 onCreatePasskey={handleCreatePasskey}
                  loading={loading()} 
                  onFinalSignup={handleFinalSignup}
                  passkeyCreated={!!passkeyRegistration()}
                  />
            }>
            {/* Login Form */}
            <SignupForm />
          </Show>
        </div>
        <p class="mt-12 text-center text-[10px] uppercase tracking-[0.25em] text-neutral-400">
          Soul over scroll.
        </p>
      </div>
    </main>
  )
}
