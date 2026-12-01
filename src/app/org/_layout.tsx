import { Stack } from "expo-router";

export default function OrgLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="claims/[id]/decline" options={{ presentation: "transparentModal", animation: "slide_from_bottom" }} />
    </Stack>
  );
}
