import { Stack } from "expo-router";
import "../../globals.css";
import { useColorTheme } from "@/hooks/useColorTheme";
import { useFonts } from "expo-font"
import { ActivityIndicator, View } from "react-native";
import { colors } from "@/hooks/colors";
export default function RootLayout() {

  const [fontsLoaded, fontError] = useFonts({
    Satoshi: require("@/assets/fonts/Satoshi.otf"),
    Neue: require("@/assets/fonts/Neue.otf"),
    Uthmani: require("@/assets/fonts/Uthmani.otf"),
    SatoshiBold: require("@/assets/fonts/Satoshi-Bold.otf"),
  })
  const theme = useColorTheme();
  const isDark = theme === "dark";
  if (fontError) {
    console.error("Font loading error:", fontError);
  }

  if (!fontsLoaded && !fontError) {
    return (
      <View className="flex-1 items-center justify-center bg-white dark:bg-black">
        <ActivityIndicator color={`${isDark ? colors["neutral-400"] : colors.black}`} size={20}/>
      </View>
    );
  }

  return (
    <Stack
      screenOptions={{
        contentStyle: {
          backgroundColor: theme === "dark" ? "black" : "white",
        },
        headerShown: false,
      }}
    >
      <Stack.Screen name="index"/>
    </Stack>
  );
}