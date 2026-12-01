import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Icon } from "@/components/icon";
import { Brand as brand } from "@/constants/theme";

const LAST_UPDATED = "November 2026";

const ITEMS: { label: string; href: string }[] = [
  { label: "Terms of service", href: "/settings/terms-privacy/terms" },
  { label: "Privacy policy", href: "/settings/terms-privacy/privacy" },
  { label: "Community guidelines", href: "/settings/terms-privacy/guidelines" },
  { label: "How we use your data", href: "/settings/terms-privacy/data-usage" },
];

export default function TermsAndPrivacy() {
  const insets = useSafeAreaInsets();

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
            Terms and privacy
          </Text>
        </View>

        <View style={styles.group}>
          {ITEMS.map((item, index) => (
            <TouchableOpacity
              key={item.label}
              activeOpacity={0.7}
              accessibilityRole="button"
              onPress={() => router.push(item.href as never)}
            >
              <View style={[styles.row, index > 0 && styles.rowDivider]}>
                <Text style={styles.label}>{item.label}</Text>
                <Icon name="next" size={20} color={brand.muted} strokeWidth={2} />
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.updated}>Last updated {LAST_UPDATED}</Text>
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
    marginTop: 16,
    marginHorizontal: 20,
    backgroundColor: brand.white,
    borderRadius: 32,
    overflow: "hidden",
    paddingLeft: 18,
  },
  row: {
    minHeight: 51,
    flexDirection: "row",
    alignItems: "center",
    paddingRight: 14,
    paddingVertical: 14,
  },
  rowDivider: { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: "#E3E6EC" },
  label: { flex: 1, fontSize: 18, fontWeight: "600", color: brand.ink },

  updated: { marginTop: 14, textAlign: "center", fontSize: 15, color: brand.muted },
});
