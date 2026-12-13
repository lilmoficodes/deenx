import {
  View,
  ScrollView,
  Pressable,
} from "react-native";

import {
  Bookmark,
  Ellipsis,
  Heart,
  MessageCircle,
  Repeat2,
  Send,
} from "lucide-react-native";

import Navbar from "./navbar";
import { SafeAreaView } from "../../lib/SafeAreaView";
import { Text } from "../../lib/Text";
import { useColorTheme } from "@/hooks/useColorTheme";
import { colors } from "@/hooks/colors";
const Feeds = () => {
  const theme = useColorTheme();
  const isDark: boolean = theme === "dark";
  return (
    <SafeAreaView className="flex-1">
      <View>
        <Navbar />
        <ScrollView
          showsVerticalScrollIndicator={false}
        >
          <View className="mt-7 px-2 gap-y-7 pb-7">

            {/* Post */}
            <View className="border theme-utility rounded-3xl py-4 my-5">

              {/* Post Header */}
              <View className="flex-row items-center justify-between px-2 border-b theme-utility">

                <View className="flex-row items-center gap-x-2 py-2">
                  <View className="h-10 w-10 rounded-full bg-neutral-400" />

                  <View>
                    <Text className="text-black dark:text-white">
                      Mafijur Ali
                    </Text>

                    <Text className="text-sm tracking-wide font-semibold">
                      @mafijurali
                    </Text>
                  </View>
                </View>

                <View className="flex-row gap-x-2 items-center">
                  <Text className="text-base dark:text-neutral-300">
                    {new Date().getFullYear()}
                  </Text>
                  <Pressable className="hover-highlight">
                    <Ellipsis
                      size={25}
                      color={`${isDark ? colors.white : colors.black}`}
                    />
                  </Pressable>
                </View>
              </View>
              {/* Post Content */}
              <View className="p-2 mt-2 border-b theme-utility">
                <View className="rounded-xl p-1">
                  <Text className="text-black dark:text-white text-lg">
                    Your heart will find peace when it stops chasing what Allah never destined for you.
                    What is written for you will reach you, even if the whole world stands in its way.
                    Be patient, make dua, trust His timing, and never let a temporary hardship weaken your faith.
                    Allah knows what your heart cannot explain.
                  </Text>
                </View>
              </View>

              {/* Post Actions */}
              <View className="flex-row items-center justify-between px-3 mt-3">

                <View className="flex-row items-center gap-x-5">
                  {/* Like */}
                  <Pressable className="flex-row items-center gap-x-2 hover-highlight">
                    {
                      ({ pressed }) => (
                        <>
                          <Heart
                            size={25}
                            strokeWidth={1.8}
                            color={`${pressed ? colors["pink-600"] : isDark ? colors["neutral-400"] : colors.black}`}
                          />
                          <Text className={`${pressed ? colors["pink-600"] : isDark ? "text-neutral-400" : "text-black"} text-lg`}>
                            24
                          </Text>
                        </>
                      )
                    }
                  </Pressable>

                  {/* Comments */}
                  <Pressable className="flex-row items-center gap-x-2">
                    <MessageCircle
                      size={25}
                      color={`${isDark ? "#a3a3a3" : "#000000"}`}
                      strokeWidth={1.8}
                    />

                    <Text className="dark:text-neutral-400 text-lg">
                      8
                    </Text>
                  </Pressable>

                  {/* Repost */}
                  <Pressable>
                    <Repeat2
                      size={30}
                      color={`${isDark ? "#a3a3a3" : "#000000"}`}
                      strokeWidth={1.9}
                    />
                  </Pressable>

                  {/* Share */}
                  <Pressable>
                    <Send
                      size={25}
                      color={`${isDark ? "#a3a3a3" : "#000000"}`}
                      strokeWidth={1.8}
                    />
                  </Pressable>

                </View>

                {/* Bookmark */}
                <Pressable>
                  <Bookmark
                    size={25}
                    color={`${isDark ? "#a3a3a3" : "#000000"}`}
                    strokeWidth={1.8}
                  />
                </Pressable>

              </View>
            </View>
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

export default Feeds;