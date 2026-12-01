import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Icon } from "@/components/icon";
import { Brand as brand } from "@/constants/theme";

type Mode = "light" | "dark" | "system";

const OPTIONS: { key: Mode; label: string }[] = [
  { key: "light", label: "Light" },
  { key: "dark", label: "Dark" },
  { key: "system", label: "System" },
];

export default function ThemeSettings() {
  const insets = useSafeAreaInsets();
  const [mode, setMode] = useState<Mode>("system");

  const choose = (next: Mode) => {
    setMode(next);
    // TODO: persist the choice and apply it to the app theme
  };

  return (
    <View style={styles.screen}>
      <View style={{ paddingTop: insets.top + 12 }}>
        <View style={styles.header}>
          <TouchableOpacity
            activeOpacity={0.85}
            accessibilityRole="button"
            accessibilityLabel="Go back"
            onPress={() => (router.canGoBack() ? router.back() : router.replace("/(tabs)"))}
            style={styles.back}
          >
            <Icon name="back" size={22} color={brand.ink} strokeWidth={2} />
          </TouchableOpacity>
          <Text style={styles.headerTitle} pointerEvents="none">
            Theme
          </Text>
        </View>

        <View style={styles.group}>
          {OPTIONS.map((o, index) => {
            const selected = o.key === mode;
            return (
              <TouchableOpacity
                key={o.key}
                activeOpacity={0.7}
                accessibilityRole="radio"
                accessibilityState={{ selected }}
                onPress={() => choose(o.key)}
              >
                <View style={[styles.row, index > 0 && styles.rowDivider]}>
                  <Text style={styles.label}>{o.label}</Text>
                  {selected ? <Icon name="check" size={22} color={brand.ink} strokeWidth={2.4} /> : null}
                </View>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: brand.bg },

  header: { paddingHorizontal: 20, height: 48, flexDirection: "row", alignItems: "center" },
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

  group: {
    marginTop: 20,
    marginHorizontal: 20,
    backgroundColor: brand.white,
    borderRadius: 32,
    overflow: "hidden",
    paddingLeft: 18,
  },
  row: {
    minHeight: 50,
    flexDirection: "row",
    alignItems: "center",
    paddingRight: 16,
    paddingVertical: 14,
  },
  rowDivider: { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: "#E3E6EC" },
  label: { flex: 1, fontSize: 18, fontWeight: "600", color: brand.ink },
});
