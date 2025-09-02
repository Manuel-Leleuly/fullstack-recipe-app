import { Slot } from "expo-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { StatusBar } from "react-native";
import { ClerkProvider } from "@clerk/clerk-expo";
import { tokenCache } from "@clerk/clerk-expo/token-cache";
import { SafeScreen } from "@/components/SafeScreen";

const queryClient = new QueryClient();

export default function RootLayout() {
  return (
    <>
      <StatusBar hidden />
      <QueryClientProvider client={queryClient}>
        <ClerkProvider tokenCache={tokenCache}>
          <SafeScreen>
            <Slot />
          </SafeScreen>
        </ClerkProvider>
      </QueryClientProvider>
    </>
  );
}
