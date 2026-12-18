import { Link, useNavigate } from '@tanstack/solid-router'
import { createSignal, Show } from 'solid-js'
import { Eye, EyeClosed } from 'lucide-solid'
import { createForm } from "solid-hook-form";
import type { LoginType } from '../../../types/login.type';
import { zodResolver } from '@hookform/resolvers/zod';
import { loginSchema } from '../../../utils/zod.login.schema';
import { loginWithCredentials } from '../../server/auth/login.serverFn';
import { loginWithPasskey } from '../../server/auth/login.passkey.serverFn';
import { startAuthentication } from '@simplewebauthn/browser';
export default function LoginBeforeAuth() {
  const navigate = useNavigate();
  const { handleSubmit, register, errors } = createForm<LoginType>({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(loginSchema),
  });
  const [showPassword, setShowPassword] = createSignal(false)
  const [loading, setLoading] = createSignal(false)
  const [error, setError] = createSignal('')
  const SubmitLogin = async (LoginValues: LoginType) => {
    console.log("Submit Login");
    
    if (!LoginValues.email || !LoginValues.password) return;
    setLoading(true)
    try {
    console.log("1. Sending login credentials");
    const login = await loginWithCredentials({
      data : LoginValues,
    });
    const credential = await startAuthentication({
      optionsJSON : login.options,
    });
    await loginWithPasskey({
      data : {
        attemptId : login.attemptId,
        credential,
      }
    });
    await navigate({to : "/"});
    } catch (err) {
      if(err instanceof Error && err.name === "NotAllowedError")
      {
        setError("Passkey authentication was cancalled or timed out");
      }
      else {
        setError(err instanceof Error ? err.message : 'Login failed.')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <main class="min-h-screen flex items-center justify-center bg-[#fafafa] px-5 py-12 text-black dark:bg-black dark:text-white">
      <div class="w-full max-w-105">
        {/* Brand */}
        <div class="mb-12 text-center">
          <h1 class="text-4xl font-bold">
            DeenX<span class="text-neutral-400">.</span>
          </h1>

          <p class="mt-2 text-[10px] font-medium uppercase tracking-[0.3em] text-neutral-400">
            The Digital Islamic Hub
          </p>
        </div>

        <div class="space-y-7">
          {/* Heading */}
          <div class="space-y-2">
            <h2 class="text-3xl font-semibold tracking-[-0.045em]">
              Welcome back.
            </h2>

            <p class="text-sm leading-relaxed text-neutral-400">
              Sign in to continue your journey with DeenX.
            </p>
          </div>

          {/* Login Form */}
         <form
  class="space-y-7"
  onSubmit={(event) => {
    event.preventDefault();
    console.log("FORM SUBMIT EVENT FIRED");
    handleSubmit(SubmitLogin)(event);
  }}
>
            {/* Email */}
            <div class="space-y-2.5">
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
                {...register("email", { required: true })}
                placeholder="deenx@example.com"
                class="w-full border-b-2 dark:border-white/20 not-dark:border-black bg-transparent py-3 text-xl font-medium outline-none not-dark:placeholder:text-neutral-700 dark:placeholder:text-neutral-400 focus:border-white"
              />
              {
                errors.email && <p class='text-red-600 text-sm'>{errors.email.message}</p>
              }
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
                  type={showPassword() ? 'text' : 'password'}
                  autocomplete="current-password"
                  {...register("password")}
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
              {
                errors.password && <p class='text-red-600 text-sm'>{errors.password.message}</p>
              }
            </div>
            {/* Forgot Password */}
            <div class='w-full flex justify-end'>
              <Link
                to="/reset"
                class="text-sm text-neutral-500 underline underline-offset-4"
              >
                Forgot password?
              </Link>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading()}
              class="flex w-full items-center justify-center not-disabled:cursor-pointer disabled:cursor-not-allowed bg-black px-5 py-4 font-semibold text-white transition hover:bg-neutral-800 disabled:opacity-50 dark:bg-white dark:text-black"
            >
              {loading() ? 'Authenticating...' : 'Continue with passkey →'}
            </button>

            <p class="text-center text-xs text-neutral-500">
              Your password and registered passkey are both required.
            </p>
          </form>

          {/* Error */}
          <Show when={error()}>
            <p role="alert" class="text-sm text-red-500 text-center">
              {error()}
            </p>
          </Show>

          {/* Signup */}
          <div class="border-t border-neutral-200 pt-7 text-center dark:border-neutral-800">
            <p class="text-neutral-500">
              New to DeenX?{' '}
              <Link
                to="/signup"
                class="font-semibold text-black underline underline-offset-4 dark:text-white"
              >
                Create an account
              </Link>
            </p>
          </div>
        </div>

        <p class="mt-12 text-center text-[10px] uppercase tracking-[0.25em] text-neutral-400">
          Soul over scroll.
        </p>
      </div>
    </main>
  )
}
