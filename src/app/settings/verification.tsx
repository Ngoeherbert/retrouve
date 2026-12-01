import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Icon } from "@/components/icon";
import { VerifiedBadge } from "@/components/rating-ui";
import { Brand as brand } from "@/constants/theme";

const STATUS = [
  { label: "Phone", value: "Verified" },
  { label: "ID document", value: "Not submitted" },
  { label: "Selfie", value: "Not submitted" },
];

export default function Verification() {
  const insets = useSafeAreaInsets();

  const onUpload = () => {
    // TODO: open the camera / image picker for the ID photo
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
            Verification
          </Text>
        </View>

        <View style={styles.hero}>
          <VerifiedBadge size={64} />
          <Text style={styles.heroTitle}>Get your verified badge</Text>
          <Text style={styles.heroBody}>
            Others trust verified people more, so returns happen faster.
          </Text>
        </View>

        <View style={styles.group}>
          {STATUS.map((s, index) => (
            <View
              key={s.label}
              style={[styles.row, index > 0 && styles.rowDivider]}
            >
              <Text style={styles.rowLabel}>{s.label}</Text>
              <Text style={styles.rowValue}>{s.value}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.note}>
          Your ID is used only to confirm who you are and is deleted after
          review.
        </Text>
      </View>

      <View style={styles.spacer} />

      <View style={[styles.footer, { paddingBottom: insets.bottom + 2 }]}>
        <TouchableOpacity
          activeOpacity={0.85}
          accessibilityRole="button"
          onPress={onUpload}
          style={styles.cta}
        >
          <Text style={styles.ctaText}>Upload ID photo</Text>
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
    fontWeight: "800",
    color: brand.ink,
  },

  hero: {
    marginTop: 16,
    marginHorizontal: 20,
    backgroundColor: brand.white,
    borderRadius: 32,
    alignItems: "center",
    paddingTop: 18,
    paddingBottom: 18,
    paddingHorizontal: 30,
  },
  heroTitle: {
    marginTop: 12,
    fontSize: 21,
    fontWeight: "800",
    color: brand.ink,
  },
  heroBody: {
    marginTop: 6,
    fontSize: 16.5,
    lineHeight: 20,
    textAlign: "center",
    color: brand.muted,
  },

  group: {
    marginTop: 14,
    marginHorizontal: 20,
    backgroundColor: brand.white,
    borderRadius: 32,
    overflow: "hidden",
    paddingLeft: 18,
  },
  row: {
    height: 47,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingRight: 18,
  },
  rowDivider: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: "#E3E6EC",
  },
  rowLabel: { fontSize: 18, color: brand.muted },
  rowValue: { fontSize: 18, fontWeight: "800", color: brand.ink },

  note: {
    marginTop: 14,
    marginHorizontal: 26,
    fontSize: 15,
    lineHeight: 20,
    color: brand.muted,
  },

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
