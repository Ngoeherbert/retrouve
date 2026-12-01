import { router } from "expo-router";
import { Pressable, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Icon, type IconName } from "@/components/icon";
import { Brand as brand } from "@/constants/theme";

type TabState = { index: number; routes: { name: string }[] };
type Nav = { navigate: (name: string) => void };

const LEFT: { name: string; label: string; icon: IconName }[] = [
  { name: "index", label: "Overview", icon: "home" },
  { name: "inventory", label: "Inventory", icon: "bag" },
];
const RIGHT: { name: string; label: string; icon: IconName }[] = [
  { name: "claims", label: "Claims", icon: "document" },
  { name: "messages", label: "Messages", icon: "chat" },
];

export type OrgTabBarProps = { state: TabState; navigation: Nav };

export function OrgTabBar({ state, navigation }: OrgTabBarProps) {
  const insets = useSafeAreaInsets();
  const active = state.routes[state.index]?.name;
  const tab = (t: { name: string; label: string; icon: IconName }) => {
    const on = active === t.name;
    return (
      <Pressable
        key={t.name}
        accessibilityRole="tab"
        accessibilityLabel={t.label}
        accessibilityState={{ selected: on }}
        onPress={() => navigation.navigate(t.name)}
        style={[s.item, on && { backgroundColor: brand.yellow }]}
      >
        <Icon name={t.icon} size={22} color={on ? brand.ink : brand.white} />
      </Pressable>
    );
  };
  return (
    <View style={[s.bar, { bottom: Math.max(insets.bottom, 16) }]}>
      {LEFT.map(tab)}
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Log a found item"
        onPress={() => router.push("/org/log-item")}
        style={[s.item, { width: 52, height: 52, borderRadius: 26, backgroundColor: brand.yellow }]}
      >
        <Icon name="add" size={26} color={brand.ink} />
      </Pressable>
      {RIGHT.map(tab)}
    </View>
  );
}

const s = StyleSheet.create({
  bar: {
    position: "absolute",
    left: 20,
    right: 20,
    height: 68,
    borderRadius: 34,
    paddingHorizontal: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: brand.ink,
  },
  item: { width: 48, height: 48, borderRadius: 24, alignItems: "center", justifyContent: "center" },
});
