import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Icon } from "@/components/icon";
import { Brand as brand } from "@/constants/theme";

type Alert = { id: string; query: string; detail: string; on: boolean };

const INITIAL: Alert[] = [
  {
    id: "a1",
    query: "black wallet",
    detail: "Found, Molyko, within 5 km",
    on: true,
  },
  {
    id: "a2",
    query: "grey backpack",
    detail: "Found, Buea, within 10 km",
    on: true,
  },
  {
    id: "a3",
    query: "car keys",
    detail: "Any category, within 3 km",
    on: false,
  },
];

function Toggle({
  value,
  onChange,
  label,
}: {
  value: boolean;
  onChange: () => void;
  label: string;
}) {
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      accessibilityRole="switch"
      accessibilityLabel={label}
      accessibilityState={{ checked: value }}
      onPress={onChange}
      hitSlop={8}
      style={[styles.track, value ? styles.trackOn : styles.trackOff]}
    >
      <View style={[styles.knob, value ? styles.knobOn : styles.knobOff]} />
    </TouchableOpacity>
  );
}

export default function SavedSearches() {
  const insets = useSafeAreaInsets();
  const [alerts, setAlerts] = useState(INITIAL);

  const toggle = (id: string) =>
    setAlerts((prev) =>
      prev.map((a) => (a.id === id ? { ...a, on: !a.on } : a)),
    );

  const onNew = () => {
    // TODO: open the "new search alert" flow
  };

  return (
    <View style={styles.screen}>
      <View style={{ paddingTop: insets.top + 12 }}>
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
          <Text style={styles.headerTitle} pointerEvents="none">
            Saved searches
          </Text>
        </View>

        <Text style={styles.subtitle}>
          We alert you when something new matches.
        </Text>

        <View style={styles.list}>
          {alerts.map((a, index) => (
            <View
              key={a.id}
              style={[styles.row, index > 0 && styles.rowDivider]}
            >
              <View style={styles.rowText}>
                <Text style={styles.query} numberOfLines={1}>
                  {a.query}
                </Text>
                <Text style={styles.detail} numberOfLines={1}>
                  {a.detail}
                </Text>
              </View>
              <Toggle
                value={a.on}
                onChange={() => toggle(a.id)}
                label={`Alert for ${a.query}`}
              />
            </View>
          ))}
        </View>
      </View>

      <View style={styles.spacer} />

      <View style={[styles.footer, { paddingBottom: insets.bottom + 2 }]}>
        <TouchableOpacity
          activeOpacity={0.85}
          accessibilityRole="button"
          onPress={onNew}
          style={styles.cta}
        >
          <Text style={styles.ctaText}>New search alert</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: brand.bg },
  spacer: { flex: 1 },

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
  headerTitle: {
    position: "absolute",
    left: 0,
    right: 0,
    textAlign: "center",
    fontSize: 20,
    fontWeight: "600",
    color: brand.ink,
  },
  subtitle: {
    marginTop: 14,
    paddingHorizontal: 20,
    fontSize: 17,
    color: brand.muted,
  },

  list: {
    marginTop: 16,
    marginHorizontal: 20,
    backgroundColor: brand.white,
    borderRadius: 32,
    overflow: "hidden",
    paddingLeft: 18,
  },
  row: {
    minHeight: 71,
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    paddingRight: 18,
  },
  rowDivider: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: "#E3E6EC",
  },
  rowText: { flex: 1, minWidth: 0, paddingRight: 12 },
  query: { fontSize: 19, fontWeight: "600", color: brand.ink },
  detail: { marginTop: 4, fontSize: 15, color: brand.muted },

  track: {
    width: 52,
    height: 32,
    borderRadius: 16,
    padding: 3,
    justifyContent: "center",
  },
  trackOn: { backgroundColor: brand.ink },
  trackOff: { backgroundColor: "#D5D9E2" },
  knob: { width: 26, height: 26, borderRadius: 13 },
  knobOn: { backgroundColor: brand.yellow, alignSelf: "flex-end" },
  knobOff: { backgroundColor: brand.white, alignSelf: "flex-start" },

  footer: { paddingHorizontal: 20 },
  cta: {
    height: 54,
    borderRadius: 27,
    backgroundColor: brand.yellow,
    alignItems: "center",
    justifyContent: "center",
  },
  ctaText: { fontSize: 17, fontWeight: "600", color: brand.ink },
});
