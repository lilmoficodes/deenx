import { Link } from '@tanstack/solid-router'
import { createSignal, Show } from 'solid-js'
import { Eye, EyeClosed } from 'lucide-solid'

export default function SignupB() {
  const [email, setEmail] = createSignal('')
  const [fullName, setfullName] = createSignal("");
  const [username, setuserName] = createSignal("");
  const [password, setPassword] = createSignal('')
  const [showPassword, setShowPassword] = createSignal(false)
  const [loading, setLoading] = createSignal(false)
  const [error, setError] = createSignal('')

  const login = async (event: SubmitEvent) => {
    event.preventDefault()
    setError('')

    if (!email().trim() || !password() || !username().trim()) {
      setError('Enter all the details to continue')
      return
    }

    setLoading(true)

    try {
      // 1. Verify email and password with your server.
      // 2. Request WebAuthn authentication options.
      // 3. Call navigator.credentials.get().
      // 4. Send the assertion to your server.
      // 5. Verify the passkey and establish the session.

      console.log({
        email: email().trim(),
        username: username().trim(),
        fullName: fullName().trim(),
        password: password(),
      })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main class="min-h-screen flex items-center justify-center bg-[#fafafa] px-5 py-12 text-black dark:bg-[#080808] dark:text-white">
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

          {/* Login Form */}
          <form class="space-y-7" onSubmit={login}>
            {/* Email */}
            <div class="space-y-2.5">
              <label
                for="fullname"
                class="block text-xl font-semibold text-neutral-600 dark:text-neutral-300"
              >
                Full Name
              </label>
              <input
                type="fullname"
                name="fullname"
                id="fullname"
                autocomplete="fullname"
                required
                value={fullName()}
                onInput={(event) => setfullName(event.currentTarget.value)}
                placeholder="Enter your full name"
                class="w-full bg-transparent py-3 text-xl font-medium outline-none not-dark:placeholder:text-neutral-700 dark:placeholder:text-neutral-400  border-b-2 dark:border-white/20 not-dark:border-black dark:focus:border-white transition-colors duration-200"
              />
              <label
                for="username"
                class="block text-xl font-semibold text-neutral-600 dark:text-neutral-300"
              >
                Username
              </label>
              <input
                type="username"
                name="username"
                id="username"
                autocomplete="username"
                required
                value={username()}
                onInput={(event) => setuserName(event.currentTarget.value)}
                placeholder="Enter your username"
                class="w-full bg-transparent py-3 text-xl font-medium outline-none not-dark:placeholder:text-neutral-700 dark:placeholder:text-neutral-400 border-b-2 dark:border-white/20 not-dark:border-black focus:border-white transition-colors duration-200"
              />
              <label
                for="email"
                class="block text-xl font-semibold text-neutral-600 dark:text-neutral-300"
              >
                Email Address
              </label>

              <input
                type="email"
                name="email"
                id="email"
                autocomplete="email"
                required
                value={email()}
                onInput={(event) => setEmail(event.currentTarget.value)}
                placeholder="deenx@example.com"
                class="w-full bg-transparent py-3 text-xl font-medium outline-none not-dark:placeholder:text-neutral-700 dark:placeholder:text-neutral-400 border-b-2 dark:border-white/20 not-dark:border-black focus:border-white transition-colors duration-200"
              />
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
                  name="password"
                  type={showPassword() ? 'text' : 'password'}
                  autocomplete="current-password"
                  required
                  value={password()}
                  onInput={(event) => setPassword(event.currentTarget.value)}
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
            </div>
            {/* Submit */}
            <button
              type="submit"
              disabled={loading() || !email().trim() || !password()}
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
        </div>

        <p class="mt-12 text-center text-[10px] uppercase tracking-[0.25em] text-neutral-400">
          Soul over scroll.
        </p>
      </div>
    </main>
  )
}
