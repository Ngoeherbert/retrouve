import { useMemo, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Icon } from "@/components/icon";
import { Brand as brand } from "@/constants/theme";

type Tab = "all" | "claims" | "items";

type Thread = {
  id: string;
  type: "claim" | "item";
  name: string;
  initials: string;
  tint: string;
  item: string;
  preview: string;
  time: string;
  unread: boolean;
};

const TABS: { key: Tab; label: string }[] = [
  { key: "all", label: "All" },
  { key: "claims", label: "Claims" },
  { key: "items", label: "Items" },
];

const MOCK_THREADS: Thread[] = [
  {
    id: "t1",
    type: "claim",
    name: "Daniel T.",
    initials: "DT",
    tint: brand.yellow,
    item: "Black leather wallet",
    preview: "Can you describe the cards inside?",
    time: "2m",
    unread: true,
  },
  {
    id: "t2",
    type: "item",
    name: "Marie N.",
    initials: "MN",
    tint: "#D5DFEC",
    item: "Grey backpack",
    preview: "I think I saw it near the bus stop",
    time: "1h",
    unread: true,
  },
  {
    id: "t3",
    type: "claim",
    name: "Univ. lost property",
    initials: "UB",
    tint: "#EBDDCB",
    item: "Student ID card",
    preview: "You can collect it Monday, 9am to 4pm.",
    time: "Yesterday",
    unread: false,
  },
  {
    id: "t4",
    type: "item",
    name: "Paul K.",
    initials: "PK",
    tint: "#D6E5D9",
    item: "House keys",
    preview: "Thank you so much!",
    time: "Mon",
    unread: false,
  },
];

export default function Messages() {
  const insets = useSafeAreaInsets();
  const [tab, setTab] = useState<Tab>("all");

  const threads = useMemo(() => {
    if (tab === "all") return MOCK_THREADS;
    const type = tab === "claims" ? "claim" : "item";
    return MOCK_THREADS.filter((t) => t.type === type);
  }, [tab]);

  const isEmpty = threads.length === 0;

  const onBrowse = () => router.push("/(tabs)/search");

  return (
    <View style={styles.screen}>
      <View style={{ paddingTop: insets.top + 12 }}>
        <View style={styles.header}>
          <Text style={styles.title}>Messages</Text>
          {!isEmpty ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Notifications"
              hitSlop={8}
              onPress={() => router.push("/notifications")}
              style={({ pressed }) => [styles.bell, pressed && styles.pressed]}
            >
              <Icon name="bell" size={22} color={brand.ink} strokeWidth={2} />
            </Pressable>
          ) : null}
        </View>

        <View style={styles.tabs}>
          {TABS.map((t) => {
            const active = t.key === tab;
            return (
              <Pressable
                key={t.key}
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
              </Pressable>
            );
          })}
        </View>
      </View>

      {isEmpty ? (
        <>
          <View style={styles.empty}>
            <View style={styles.ringOuter}>
              <View style={styles.ringInner}>
                <View style={styles.iconCircle}>
                  <Icon name="chat" size={26} color={brand.ink} />
                </View>
              </View>
            </View>
            <Text style={styles.emptyTitle}>No messages yet</Text>
            <Text style={styles.emptyBody}>
              Chats show up here when you contact a finder or someone replies to
              your claim.
            </Text>
          </View>

          <View style={[styles.cta, { paddingBottom: insets.bottom + 62 }]}>
            <Pressable
              accessibilityRole="button"
              onPress={onBrowse}
              style={({ pressed }) => [
                styles.ctaBtn,
                pressed && styles.pressed,
              ]}
            >
              <Text style={styles.ctaText}>Browse found items</Text>
            </Pressable>
          </View>
        </>
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            paddingHorizontal: 20,
            paddingTop: 16,
            paddingBottom: insets.bottom + 120,
          }}
        >
          <View style={styles.list}>
            {threads.map((t, index) => (
              <Pressable
                key={t.id}
                accessibilityRole="button"
                onPress={() =>
                  router.push({
                    pathname: "/messages/[id]",
                    params: { id: t.id },
                  })
                }
              >
                {/* Row layout lives on this View (not the Pressable style callback)
                    so flexDirection: "row" always applies. */}
                {({ pressed }) => (
                  <View style={[styles.row, pressed && styles.rowPressed]}>
                    <View style={[styles.avatar, { backgroundColor: t.tint }]}>
                      <Text style={styles.avatarText}>{t.initials}</Text>
                    </View>

                    <View
                      style={[styles.rowBody, index > 0 && styles.rowDivider]}
                    >
                      <View style={styles.rowText}>
                        <Text style={styles.name} numberOfLines={1}>
                          {t.name}
                        </Text>
                        <Text style={styles.itemName} numberOfLines={1}>
                          {t.item}
                        </Text>
                        <Text style={styles.preview} numberOfLines={1}>
                          {t.preview}
                        </Text>
                      </View>
                      <View style={styles.meta}>
                        <Text style={styles.time}>{t.time}</Text>
                        {t.unread ? <View style={styles.dot} /> : null}
                      </View>
                    </View>
                  </View>
                )}
              </Pressable>
            ))}
          </View>
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: brand.bg },
  pressed: { opacity: 0.85 },

  header: {
    paddingHorizontal: 20,
    minHeight: 48,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  title: {
    fontSize: 32,
    fontWeight: "800",
    color: brand.ink,
    letterSpacing: -0.6,
  },
  bell: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: brand.white,
    alignItems: "center",
    justifyContent: "center",
  },

  tabs: { flexDirection: "row", gap: 8, paddingHorizontal: 20, marginTop: 16 },
  tab: {
    height: 38,
    paddingHorizontal: 16,
    borderRadius: 19,
    alignItems: "center",
    justifyContent: "center",
  },
  tabActive: { backgroundColor: brand.ink },
  tabIdle: { backgroundColor: brand.white },
  tabText: { fontSize: 14, fontWeight: "600" },

  list: {
    backgroundColor: brand.white,
    borderRadius: 28,
    overflow: "hidden",
    paddingLeft: 18,
  },
  row: { flexDirection: "row", alignItems: "center", paddingTop: 0 },
  rowPressed: { backgroundColor: "#F6F7FA" },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: { fontSize: 16, fontWeight: "600", color: brand.ink },
  rowBody: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    marginLeft: 16,
    paddingVertical: 16,
    paddingRight: 18,
    alignSelf: "stretch",
  },
  rowDivider: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: "#E3E6EC",
  },
  rowText: { flex: 1, minWidth: 0 },
  name: { fontSize: 17, fontWeight: "600", color: brand.ink },
  itemName: {
    marginTop: 2,
    fontSize: 13,
    fontWeight: "600",
    color: brand.muted,
  },
  preview: { marginTop: 4, fontSize: 15, color: brand.muted },
  meta: { marginLeft: 10, alignItems: "flex-end", gap: 8 },
  time: { fontSize: 13, color: brand.muted },
  dot: { width: 10, height: 10, borderRadius: 5, backgroundColor: brand.ink },

  empty: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 44,
    paddingBottom: 40,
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

  cta: { paddingHorizontal: 20 },
  ctaBtn: {
    height: 54,
    borderRadius: 27,
    backgroundColor: brand.yellow,
    alignItems: "center",
    justifyContent: "center",
  },
  ctaText: { fontSize: 16, fontWeight: "600", color: brand.ink },
});
