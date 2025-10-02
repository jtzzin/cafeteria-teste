// app/_layout.tsx

import React, { useEffect } from "react";
import { Slot, useRouter, usePathname } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  useFonts,
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
} from "@expo-google-fonts/inter";
import { Loading } from "@/components/loading";
import { useAuthStore } from "@/stores/helpers/auth-store";
import { useColorScheme, View } from "react-native";
import { Header } from "@/components/header";

const PUBLIC_ROUTES = ["/login"];

export default function Layout() {
  const router = useRouter();
  const pathname = usePathname();
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const theme = useColorScheme();

  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
  });

  useEffect(() => {
    if (!fontsLoaded) return;

    const isPublicRoute = PUBLIC_ROUTES.includes(pathname);

    if (!isAuthenticated && !isPublicRoute) {
      router.replace("/login");
    }
  }, [fontsLoaded, isAuthenticated, pathname, router]);

  if (!fontsLoaded) {
    return <Loading />;
  }

  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: theme === "dark" ? "#111" : "#fff" }}
    >
      <View
        style={{
          backgroundColor: "#1e293b",
          paddingVertical: 16,
          paddingHorizontal: 12,
        }}
      >
        <Header title="Produtos" />
      </View>

      <Slot />
    </SafeAreaView>
  );
}
