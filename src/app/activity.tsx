import { useMemo, useState } from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Icon } from "@/components/icon";
import { Brand as brand } from "@/constants/theme";

type Status = "responses" | "review" | "returned";

type Entry = {
  id: string;
  title: string;
  sub: string;
  tint: string;
  status: Status;
  statusLabel: string;
};

type Tab = "reports" | "claims";

// Set both arrays to [] to see the "Nothing here yet" state.
const REPORTS: Entry[] = [
  { id: "1", title: "Grey backpack", sub: "Lost, Molyko", tint: "#D5DFEC", status: "responses", statusLabel: "2 responses" },
  { id: "2", title: "Student ID card", sub: "Found, University gate", tint: "#EBDDCB", status: "review", statusLabel: "Claim to review" },
  { id: "3", title: "House keys", sub: "Lost, Mile 17", tint: "#D6E5D9", status: "returned", statusLabel: "Returned" },
];

const CLAIMS: Entry[] = [
  { id: "4", title: "Black leather wallet", sub: "Found, Molyko market", tint: "#D5DFEC", status: "responses", statusLabel: "Waiting for finder" },
];

function BackButton() {
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      accessibilityRole="button"
      accessibilityLabel="Go back"
      onPress={() => (router.canGoBack() ? router.back() : router.replace("/(tabs)"))}
      style={styles.back}
    >
      <Icon name="back" size={22} color={brand.ink} strokeWidth={2} />
    </TouchableOpacity>
  );
}

function Stats({ reports, claims, returned, height }: { reports: number; claims: number; returned: number; height: number }) {
  const cards = [
    { value: reports, label: "Reports", highlight: false },
    { value: claims, label: "Claims", highlight: false },
    { value: returned, label: "Returned", highlight: returned > 0 },
  ];
  return (
    <View style={styles.stats}>
      {cards.map((c) => (
        <View key={c.label} style={[styles.stat, { height }, c.highlight && styles.statHighlight]}>
          <Text style={styles.statValue}>{c.value}</Text>
          <Text style={[styles.statLabel, c.highlight && { color: "#3C3A2E" }]}>{c.label}</Text>
        </View>
      ))}
    </View>
  );
}

export default function Activity() {
  const insets = useSafeAreaInsets();
  const [tab, setTab] = useState<Tab>("reports");

  const returned = REPORTS.filter((r) => r.status === "returned").length;
  const isEmpty = REPORTS.length === 0 && CLAIMS.length === 0;
  const entries = useMemo(() => (tab === "reports" ? REPORTS : CLAIMS), [tab]);

  const onReport = () => router.push("/report/step-1");

  if (isEmpty) {
    return (
      <View style={styles.screen}>
        <View style={{ paddingTop: insets.top + 12 }}>
          <View style={styles.header}>
            <BackButton />
            <Text style={styles.headerTitle} pointerEvents="none">
              Activity
            </Text>
          </View>
          <View style={{ marginTop: 18 }}>
            <Stats reports={0} claims={0} returned={0} height={84} />
          </View>
        </View>

        <View style={styles.empty}>
          <View style={styles.ringOuter}>
            <View style={styles.ringInner}>
              <View style={styles.iconCircle}>
                <View style={styles.lines}>
                  <View style={[styles.line, { width: 22 }]} />
                  <View style={[styles.line, { width: 22 }]} />
                  <View style={[styles.line, { width: 14, alignSelf: "flex-start" }]} />
                </View>
              </View>
            </View>
          </View>
          <Text style={styles.emptyTitle}>Nothing here yet</Text>
          <Text style={styles.emptyBody}>Report something lost or found and track it here.</Text>
        </View>

        <View style={[styles.footer, { paddingBottom: insets.bottom + 2 }]}>
          <TouchableOpacity activeOpacity={0.85} accessibilityRole="button" onPress={onReport} style={styles.cta}>
            <Text style={styles.ctaText}>Report an item</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingTop: insets.top + 12, paddingBottom: insets.bottom + 40 }}
      >
        <View style={styles.header}>
          <BackButton />
        </View>

        <Text style={styles.title}>Activity</Text>

        <View style={{ marginTop: 16 }}>
          <Stats reports={REPORTS.length} claims={CLAIMS.length} returned={returned} height={80} />
        </View>

        <View style={styles.tabs}>
          {(["reports", "claims"] as Tab[]).map((t) => {
            const active = t === tab;
            return (
              <TouchableOpacity
                key={t}
                activeOpacity={0.85}
                accessibilityRole="button"
                accessibilityState={{ selected: active }}
                onPress={() => setTab(t)}
                style={[styles.tab, active ? styles.tabActive : styles.tabIdle]}
              >
                <Text style={[styles.tabText, { color: active ? brand.white : brand.ink }]}>
                  {t === "reports" ? "My reports" : "My claims"}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={styles.list}>
          {entries.map((e) => {
            const done = e.status === "returned";
            return (
              <TouchableOpacity
                key={e.id}
                activeOpacity={0.85}
                accessibilityRole="button"
                onPress={() => router.push({ pathname: "/item/[id]", params: { id: e.id } })}
                style={[styles.card, done && styles.cardDone]}
              >
                <View style={[styles.thumb, { backgroundColor: e.tint, opacity: done ? 0.7 : 1 }]}>
                  <Icon name="wallet" size={28} color={brand.muted} />
                </View>
                <View style={styles.cardBody}>
                  <Text style={[styles.cardTitle, done && styles.cardTitleDone]} numberOfLines={1}>
                    {e.title}
                  </Text>
                  <Text style={[styles.cardSub, done && { color: "#8C93A1" }]} numberOfLines={1}>
                    {e.sub}
                  </Text>
                  <View
                    style={[
                      styles.pill,
                      e.status === "responses" && styles.pillYellow,
                      e.status === "review" && styles.pillDark,
                      e.status === "returned" && styles.pillGrey,
                    ]}
                  >
                    <Text
                      style={[
                        styles.pillText,
                        e.status === "review" && { color: brand.white },
                        e.status === "returned" && { color: "#8C93A1" },
                      ]}
                    >
                      {e.statusLabel}
                    </Text>
                  </View>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>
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
  headerTitle: {
    position: "absolute",
    left: 0,
    right: 0,
    textAlign: "center",
    fontSize: 20,
    fontWeight: "600",
    color: brand.ink,
  },
  title: {
    marginTop: 16,
    paddingHorizontal: 20,
    fontSize: 36,
    fontWeight: "800",
    color: brand.ink,
    letterSpacing: -0.8,
  },

  stats: { flexDirection: "row", gap: 10, paddingHorizontal: 20 },
  stat: {
    flex: 1,
    borderRadius: 28,
    backgroundColor: brand.white,
    paddingHorizontal: 14,
    justifyContent: "center",
  },
  statHighlight: { backgroundColor: brand.yellow },
  statValue: { fontSize: 26, fontWeight: "800", color: brand.ink },
  statLabel: { marginTop: 4, fontSize: 15, color: brand.muted },

  tabs: { marginTop: 20, flexDirection: "row", gap: 8, paddingHorizontal: 20 },
  tab: {
    height: 38,
    paddingHorizontal: 16,
    borderRadius: 19,
    alignItems: "center",
    justifyContent: "center",
  },
  tabActive: { backgroundColor: brand.ink },
  tabIdle: { backgroundColor: brand.white },
  tabText: { fontSize: 15, fontWeight: "600" },

  list: { marginTop: 16, paddingHorizontal: 20, gap: 12 },
  card: {
    height: 100,
    borderRadius: 32,
    backgroundColor: brand.white,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
  },
  cardDone: { backgroundColor: "rgba(255, 255, 255, 0.7)" },
  thumb: {
    width: 72,
    height: 72,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  cardBody: { flex: 1, minWidth: 0, marginLeft: 14 },
  cardTitle: { fontSize: 18, fontWeight: "600", color: brand.ink },
  cardTitleDone: { color: "#4A4F5B" },
  cardSub: { marginTop: 2, fontSize: 16, color: brand.muted },
  pill: {
    alignSelf: "flex-start",
    marginTop: 6,
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  pillYellow: { backgroundColor: brand.yellow },
  pillDark: { backgroundColor: brand.ink },
  pillGrey: { backgroundColor: "#E6E8EE" },
  pillText: { fontSize: 13, fontWeight: "800", color: brand.ink },

  empty: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 44,
    paddingBottom: 10,
  },
  ringOuter: {
    width: 170,
    height: 170,
    borderRadius: 85,
    backgroundColor: "#E5DAEC",
    alignItems: "center",
    justifyContent: "center",
  },
  ringInner: {
    width: 115,
    height: 115,
    borderRadius: 58,
    backgroundColor: "#D3DDEA",
    alignItems: "center",
    justifyContent: "center",
  },
  iconCircle: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: brand.white,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#6E7A99",
    shadowOpacity: 0.25,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 5 },
    elevation: 4,
  },
  lines: { gap: 4 },
  line: { height: 3, borderRadius: 2, backgroundColor: brand.ink },
  emptyTitle: {
    marginTop: 30,
    fontSize: 30,
    fontWeight: "800",
    color: brand.ink,
    letterSpacing: -0.6,
    textAlign: "center",
  },
  emptyBody: {
    marginTop: 12,
    fontSize: 17,
    lineHeight: 24,
    color: brand.muted,
    textAlign: "center",
  },

  footer: { paddingHorizontal: 20 },
  cta: {
    height: 54,
    borderRadius: 27,
    backgroundColor: brand.yellow,
    alignItems: "center",
    justifyContent: "center",
  },
  ctaText: { fontSize: 17, fontWeight: "800", color: brand.ink },
});