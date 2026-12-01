import { useMemo, useState } from "react";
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
import { Brand as brand } from "@/constants/theme";

type Tab = "all" | "matches" | "claims";
type Kind = "match" | "claim" | "message" | "nearby";

type Notice = {
  id: string;
  kind: Kind;
  title: string;
  body: string;
  time: string;
  unread: boolean;
};

const TABS: { key: Tab; label: string }[] = [
  { key: "all", label: "All" },
  { key: "matches", label: "Matches" },
  { key: "claims", label: "Claims" },
];

const KIND_STYLE: Record<Kind, { bg: string; icon: string }> = {
  match: { bg: brand.yellow, icon: "search" },
  claim: { bg: "#D6E5D9", icon: "check" },
  message: { bg: "#E6D9EC", icon: "chat" },
  nearby: { bg: "#D5DFEC", icon: "add" },
};

// Set to [] to see the empty state.
const NOTICES: Notice[] = [
  {
    id: "n1",
    kind: "match",
    title: "Possible match",
    body: "Grey bag found near Molyko",
    time: "4m",
    unread: true,
  },
  {
    id: "n2",
    kind: "claim",
    title: "Claim approved",
    body: "Black leather wallet, arrange pickup",
    time: "1h",
    unread: true,
  },
  {
    id: "n3",
    kind: "message",
    title: "New message",
    body: "Daniel T. replied",
    time: "2h",
    unread: false,
  },
  {
    id: "n4",
    kind: "nearby",
    title: "New items near you",
    body: "3 items within 5 km",
    time: "Yesterday",
    unread: false,
  },
];

const TAB_KINDS: Record<Tab, Kind[] | null> = {
  all: null,
  matches: ["match", "nearby"],
  claims: ["claim", "message"],
};

export default function Notifications() {
  const insets = useSafeAreaInsets();
  const [tab, setTab] = useState<Tab>("all");

  const items = useMemo(() => {
    const kinds = TAB_KINDS[tab];
    return kinds ? NOTICES.filter((n) => kinds.includes(n.kind)) : NOTICES;
  }, [tab]);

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
            Notifications
          </Text>
        </View>

        <View style={styles.tabs}>
          {TABS.map((t) => {
            const active = t.key === tab;
            return (
              <TouchableOpacity
                key={t.key}
                activeOpacity={0.85}
                accessibilityRole="button"
                accessibilityState={{ selected: active }}
                onPress={() => setTab(t.key)}
                style={[styles.tab, active ? styles.tabActive : styles.tabIdle]}
              >
                <Text
                  style={[
                    styles.tabText,
                    { color: active ? brand.white : brand.ink },
                  ]}
                >
                  {t.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      {items.length === 0 ? (
        <View style={styles.empty}>
          <View style={styles.ringOuter}>
            <View style={styles.ringInner}>
              <View style={styles.iconCircle}>
                <Icon name="bell" size={26} color={brand.ink} />
              </View>
            </View>
          </View>
          <Text style={styles.emptyTitle}>No notifications yet</Text>
          <Text style={styles.emptyBody}>
            We will tell you about matches, claims and replies here.
          </Text>
        </View>
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            paddingTop: 16,
            paddingBottom: insets.bottom + 40,
          }}
        >
          <View style={styles.list}>
            {items.map((n, index) => {
              const k = KIND_STYLE[n.kind];
              return (
                <TouchableOpacity
                  key={n.id}
                  activeOpacity={0.7}
                  accessibilityRole="button"
                >
                  <View style={styles.row}>
                    <View style={[styles.iconWrap, { backgroundColor: k.bg }]}>
                      <Icon
                        name={k.icon as never}
                        size={20}
                        color={brand.ink}
                        strokeWidth={2}
                      />
                    </View>
                    <View
                      style={[styles.rowBody, index > 0 && styles.rowDivider]}
                    >
                      <View style={styles.rowText}>
                        <Text style={styles.title} numberOfLines={1}>
                          {n.title}
                        </Text>
                        <Text style={styles.body} numberOfLines={1}>
                          {n.body}
                        </Text>
                      </View>
                      <View style={styles.meta}>
                        <Text style={styles.time}>{n.time}</Text>
                        {n.unread ? <View style={styles.dot} /> : null}
                      </View>
                    </View>
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        </ScrollView>
      )}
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

  tabs: { marginTop: 14, flexDirection: "row", gap: 8, paddingHorizontal: 20 },
  tab: {
    height: 38,
    paddingHorizontal: 16,
    borderRadius: 19,
    alignItems: "center",
    justifyContent: "center",
  },
  tabActive: { backgroundColor: brand.ink },
  tabIdle: { backgroundColor: brand.white },
  tabText: { fontSize: 15, fontWeight: "800" },

  list: {
    marginHorizontal: 20,
    backgroundColor: brand.white,
    borderRadius: 32,
    overflow: "hidden",
    paddingLeft: 18,
  },
  row: { flexDirection: "row", alignItems: "center" },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
  },
  rowBody: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    marginLeft: 12,
    paddingVertical: 15,
    paddingRight: 18,
  },
  rowDivider: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: "#E3E6EC",
  },
  rowText: { flex: 1, minWidth: 0 },
  title: { fontSize: 18, fontWeight: "800", color: brand.ink },
  body: { marginTop: 3, fontSize: 15, fontWeight: "600", color: brand.muted },
  meta: { marginLeft: 10, alignItems: "flex-end", gap: 8 },
  time: { fontSize: 14, fontWeight: "700", color: brand.muted },
  dot: { width: 10, height: 10, borderRadius: 5, backgroundColor: brand.ink },

  empty: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 44,
    paddingBottom: 60,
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
  emptyTitle: {
    marginTop: 30,
    fontSize: 28,
    fontWeight: "800",
    color: brand.ink,
    letterSpacing: -0.5,
    textAlign: "center",
  },
  emptyBody: {
    marginTop: 12,
    fontSize: 16,
    lineHeight: 24,
    color: brand.muted,
    textAlign: "center",
  },
});
