import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
} from "react-native";
import { Link } from "expo-router";
import { Eye, EyeClosed } from "lucide-react-native";
import { useColorTheme } from "@/hooks/useColorTheme";
import { colors } from "@/hooks/colors";
export default function LoginScreen() {
    const theme = useColorTheme();
    const isDark = theme === "dark";
  return (
    <ScrollView
      className="flex-1 bg-[#fafafa] dark:bg-[#080808]"
      contentContainerClassName="flex-grow items-center justify-center px-5 py-12"
      keyboardShouldPersistTaps="handled"
    >
      <View className="w-full max-w-[420px]">
        {/* Brand */}
        <View className="mb-12 items-center">
          <Text className="text-4xl text-black dark:text-white font-satoshi-bold">
            DeenX<Text className="text-neutral-400">.</Text>
          </Text>

          <Text className="mt-2 text-[10px] uppercase tracking-[3px] text-neutral-400">
            The Digital Islamic Hub
          </Text>
        </View>

        <View className="gap-y-7">
          {/* Heading */}
          <View className="gap-y-2">
            <Text className="text-3xl tracking-[-1.35px] text-black dark:text-white font-satoshi-bold">
              Welcome back.
            </Text>

            <Text className="text-sm leading-relaxed dark:text-neutral-400">
              Sign in to continue your journey with DeenX.
            </Text>
          </View>

          {/* Login Form UI */}
          <View className="gap-y-7">
            {/* Email */}
            <View className="gap-y-2.5">
              <Text className="text-xl text-black dark:text-neutral-300 font-satoshi">
                Email Address
              </Text>

              <TextInput
                placeholder="deenx@example.com"
                keyboardType="email-address"
                autoCapitalize="none"
                autoComplete="email"
                className="border-b-2 border-black bg-transparent py-3 text-xl font-satoshi  text-black dark:border-white/20 dark:text-white"
                placeholderTextColor={isDark ? colors["neutral-400"] : colors["neutral-700"]}
              />
            </View>

            {/* Password */}
            <View className="gap-y-2.5">
              <Text className="text-xl text-black dark:text-neutral-300">
                Password
              </Text>

              <View className="flex-row items-center">
                <TextInput
                  placeholder="Enter your password"
                  secureTextEntry
                  autoComplete="current-password"
                  className="flex-1 border-b-2 border-black bg-transparent py-3 text-xl  text-black dark:border-white/20 dark:text-white"
                  placeholderTextColor={isDark ? colors["neutral-400"] : colors["neutral-700"]}
                />

                <Pressable className="px-2 py-3 hover-highlight">
                  {({ pressed }) => {
                    const Icon = pressed ? Eye : EyeClosed;
                    return (
                      <Icon
                        size={22}
                        color={isDark ? colors["neutral-500"] : colors["neutral-700"]}
                      />
                    );
                  }}
                </Pressable>
              </View>
            </View>

            {/* Forgot Password */}
            <View className="w-full flex-row justify-center">
              <Link href="/reset" className="text-lg dark:text-white underline tracking-wider font-satoshi">
                Forgot password?
              </Link>
            </View>

            {/* Submit */}
            <Pressable className="w-full flex-row items-center justify-center bg-black px-5 py-4 dark:bg-white">
              {({ pressed }) => (
                <Text
                  className={`font-semibold text-white dark:text-black ${
                    pressed ? "opacity-70" : ""
                  }`}
                >
                  Continue with passkey →
                </Text>
              )}
            </Pressable>

            <Text className="text-center text-xs text-neutral-500">
              Your password and registered passkey are both required.
            </Text>
          </View>

          {/* Error */}
          {/* Render your error message here when needed. */}

          {/* Signup */}
          <View className="border-t border-neutral-200 pt-7 dark:border-neutral-800">
            <Text className="text-center text-neutral-500">
              New to DeenX?{" "}
              <Link href="/signup" className="font-semibold text-black underline dark:text-white">
                Create an account
              </Link>
            </Text>
          </View>
        </View>

        <Text className="mt-12 text-center text-[10px] uppercase tracking-[2.5px] text-neutral-400">
          Soul over scroll.
        </Text>
      </View>
    </ScrollView>
  );
}