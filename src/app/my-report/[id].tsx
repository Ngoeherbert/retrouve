import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Icon } from "@/components/icon";
import { Brand as brand } from "@/constants/theme";

const DANGER = "#C4392D";

// Mock report. Replace with real data loaded by `id`.
const REPORT = {
  title: "Grey backpack",
  kind: "Lost" as "Lost" | "Found",
  place: "Molyko",
  posted: "2d ago",
  expiresIn: "88 days",
  responses: 2,
  matches: 2,
};

export default function MyReport() {
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  void id; // TODO: load the report for this id

  const onEdit = () => {
    // TODO: open the edit screen for this report
  };
  const onMarkFound = () => {
    // TODO: mark the report as found / resolved
  };
  const onDelete = () => {
    Alert.alert("Delete this report?", "This cannot be undone.", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => {
          // TODO: delete the report via your API, then go back
        },
      },
    ]);
  };

  return (
    <View style={styles.screen}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingTop: insets.top + 12,
          paddingBottom: 24,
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
          <Text style={styles.headerTitle} pointerEvents="none">
            My report
          </Text>
        </View>

        <View style={styles.hero}>
          <Icon name="wallet" size={44} color="#6E7A85" />
        </View>

        <View style={styles.titleRow}>
          <Text style={styles.title} numberOfLines={1}>
            {REPORT.title}
          </Text>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{REPORT.kind}</Text>
          </View>
        </View>
        <Text style={styles.meta}>
          {REPORT.place}, posted {REPORT.posted}. Expires in {REPORT.expiresIn}.
        </Text>

        <View style={styles.stats}>
          <View style={styles.stat}>
            <Text style={styles.statValue}>{REPORT.responses}</Text>
            <Text style={styles.statLabel}>Responses</Text>
          </View>
          <View style={[styles.stat, styles.statHighlight]}>
            <Text style={styles.statValue}>{REPORT.matches}</Text>
            <Text style={[styles.statLabel, { color: "#3C3A2E" }]}>
              Possible matches
            </Text>
          </View>
        </View>

        <View style={styles.group}>
          <TouchableOpacity
            activeOpacity={0.7}
            accessibilityRole="button"
            onPress={onEdit}
          >
            <View style={styles.row}>
              <Text style={styles.rowLabel}>Edit details</Text>
              <Icon name="next" size={20} color={brand.muted} strokeWidth={2} />
            </View>
          </TouchableOpacity>
          <TouchableOpacity
            activeOpacity={0.7}
            accessibilityRole="button"
            onPress={onMarkFound}
          >
            <View style={[styles.row, styles.rowDivider]}>
              <Text style={styles.rowLabel}>Mark as found</Text>
              <Icon name="next" size={20} color={brand.muted} strokeWidth={2} />
            </View>
          </TouchableOpacity>
          <TouchableOpacity
            activeOpacity={0.7}
            accessibilityRole="button"
            onPress={onDelete}
          >
            <View style={[styles.row, styles.rowDivider]}>
              <Text style={[styles.rowLabel, { color: DANGER }]}>
                Delete report
              </Text>
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: insets.bottom + 2 }]}>
        <TouchableOpacity
          activeOpacity={0.85}
          accessibilityRole="button"
          onPress={() => router.replace("/report/matches")}
          style={styles.cta}
        >
          <Text style={styles.ctaText}>See possible matches</Text>
        </TouchableOpacity>
      </View>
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
  headerTitle: {
    position: "absolute",
    left: 0,
    right: 0,
    textAlign: "center",
    fontSize: 20,
    fontWeight: "600",
    color: brand.ink,
  },

  hero: {
    marginTop: 16,
    marginHorizontal: 20,
    height: 130,
    borderRadius: 32,
    backgroundColor: "#D6E0EC",
    alignItems: "center",
    justifyContent: "center",
  },

  titleRow: {
    marginTop: 20,
    paddingHorizontal: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  title: {
    flex: 1,
    fontSize: 34,
    fontWeight: "800",
    color: brand.ink,
    letterSpacing: -0.7,
  },
  badge: {
    backgroundColor: brand.ink,
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 7,
  },
  badgeText: { fontSize: 15, fontWeight: "600", color: brand.white },
  meta: {
    marginTop: 8,
    paddingHorizontal: 20,
    fontSize: 17,
    color: brand.muted,
  },

  stats: {
    marginTop: 16,
    paddingHorizontal: 20,
    flexDirection: "row",
    gap: 20,
  },
  stat: {
    flex: 1,
    height: 84,
    borderRadius: 28,
    backgroundColor: brand.white,
    paddingHorizontal: 14,
    justifyContent: "center",
  },
  statHighlight: { backgroundColor: brand.yellow },
  statValue: { fontSize: 26, fontWeight: "700", color: brand.ink },
  statLabel: { marginTop: 4, fontSize: 16, color: brand.muted },

  group: {
    marginTop: 14,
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
  rowDivider: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: "#E3E6EC",
  },
  rowLabel: { flex: 1, fontSize: 18, fontWeight: "600", color: brand.ink },

  footer: { paddingHorizontal: 20, paddingTop: 8 },
  cta: {
    height: 54,
    borderRadius: 27,
    backgroundColor: brand.yellow,
    alignItems: "center",
    justifyContent: "center",
  },
  ctaText: { fontSize: 17, fontWeight: "600", color: brand.ink },
});
