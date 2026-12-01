import { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Icon } from "@/components/icon";
import { Toggle } from "@/components/toggle";
import { Brand as brand } from "@/constants/theme";

type Setting = { key: string; title: string; sub?: string; on: boolean };

const SECTIONS: { title: string; items: Setting[] }[] = [
  {
    title: "Activity",
    items: [
      {
        key: "matches",
        title: "Possible matches",
        sub: "When an item looks like yours",
        on: true,
      },
      {
        key: "claims",
        title: "Claims and responses",
        sub: "Updates on your reports",
        on: true,
      },
      {
        key: "messages",
        title: "Messages",
        sub: "New chats and replies",
        on: true,
      },
    ],
  },
  {
    title: "Nearby",
    items: [
      {
        key: "nearby",
        title: "Items near me",
        sub: "Within your alert radius",
        on: false,
      },
      {
        key: "digest",
        title: "Weekly digest",
        sub: "Summary every Monday",
        on: true,
      },
    ],
  },
  {
    title: "How to reach me",
    items: [
      { key: "push", title: "Push", on: true },
      { key: "email", title: "Email", on: true },
      { key: "sms", title: "SMS", on: false },
    ],
  },
];

export default function NotificationSettings() {
  const insets = useSafeAreaInsets();
  const [values, setValues] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(
      SECTIONS.flatMap((s) => s.items.map((i) => [i.key, i.on])),
    ),
  );

  const set = (key: string, next: boolean) => {
    setValues((prev) => ({ ...prev, [key]: next }));
    // TODO: persist the setting
  };

  return (
    <View style={styles.screen}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingTop: insets.top + 12,
          paddingBottom: insets.bottom + 40,
        }}
      >
        <View style={styles.header}>
          <TouchableOpacity
            activeOpacity={0.85}
            accessibilityRole="button"
            accessibilityLabel="Go back"
            onPress={() =>
              router.canGoBack() ? router.back() : router.replace("/(tabs)")
            }
            style={styles.back}
          >
            <Icon name="back" size={22} color={brand.ink} strokeWidth={2} />
          </TouchableOpacity>
        </View>

        <Text style={styles.title}>Notifications</Text>

        {SECTIONS.map((section) => (
          <View key={section.title}>
            <Text style={styles.section}>{section.title}</Text>
            <View style={styles.group}>
              {section.items.map((item, index) => (
                <View
                  key={item.key}
                  style={[
                    styles.row,
                    item.sub ? styles.rowTall : styles.rowShort,
                    index > 0 && styles.rowDivider,
                  ]}
                >
                  <View style={styles.rowText}>
                    <Text style={styles.rowTitle}>{item.title}</Text>
                    {item.sub ? (
                      <Text style={styles.rowSub}>{item.sub}</Text>
                    ) : null}
                  </View>
                  <Toggle
                    value={values[item.key]}
                    onChange={(next) => set(item.key, next)}
                    label={item.title}
                  />
                </View>
              ))}
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: brand.bg },

  header: {
    paddingHorizontal: 20,
    height: 48,
    flexDirection: "row",
    alignItems: "center",
  },
  back: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: brand.white,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  title: {
    marginTop: 16,
    paddingHorizontal: 20,
    fontSize: 36,
    fontWeight: "800",
    color: brand.ink,
    letterSpacing: -0.8,
  },

  section: {
    marginTop: 18,
    marginBottom: 8,
    marginLeft: 26,
    fontSize: 15,
    fontWeight: "600",
    color: brand.muted,
  },
  group: {
    marginHorizontal: 20,
    backgroundColor: brand.white,
    borderRadius: 32,
    overflow: "hidden",
    paddingLeft: 18,
  },
  row: { flexDirection: "row", alignItems: "center", paddingRight: 18 },
  rowTall: { minHeight: 71 },
  rowShort: { minHeight: 61 },
  rowDivider: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: "#E3E6EC",
  },
  rowText: { flex: 1, paddingRight: 12, paddingVertical: 12 },
  rowTitle: { fontSize: 19, fontWeight: "600", color: brand.ink },
  rowSub: { marginTop: 4, fontSize: 15, color: brand.muted },
});
