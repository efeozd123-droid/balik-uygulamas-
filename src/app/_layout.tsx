import { Stack } from "expo-router";
import {ThemeProvider} from "@/hooks/useTheme";
import {ConvexProvider, ConvexReactClient} from "convex/react";

// Convex adresi .env.local dosyasından gelir (npx convex dev oluşturur)
const convex = new ConvexReactClient(
    process.env.EXPO_PUBLIC_CONVEX_URL!,
    {unsavedChangesWarning:false}
);

export default function RootLayout() {
  return (
      <ConvexProvider client={convex}>
          <ThemeProvider>
              <Stack screenOptions={{headerShown: false}} />
          </ThemeProvider>
      </ConvexProvider>
  );
}
