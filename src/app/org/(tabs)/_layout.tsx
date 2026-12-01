import { Tabs } from "expo-router";

import { OrgTabBar, type OrgTabBarProps } from "@/components/org-tab-bar";

export default function OrgTabsLayout() {
  return (
    <Tabs tabBar={(props) => <OrgTabBar {...(props as unknown as OrgTabBarProps)} />} screenOptions={{ headerShown: false }}>
      <Tabs.Screen name="index" />
      <Tabs.Screen name="inventory" />
      <Tabs.Screen name="claims" />
      <Tabs.Screen name="messages" />
    </Tabs>
  );
}
