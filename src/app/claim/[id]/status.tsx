// Claim tracker. Shows progress and actions based on claim status.
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Button } from "@/components/button";
import { Icon } from "@/components/icon";
import { Brand as brand } from "@/constants/theme";
import { PICKUP_PLACE } from "@/lib/place";

type ClaimStatus = "sent" | "reviewing" | "pickup" | "returned";
const ORDER: ClaimStatus[] = ["sent", "reviewing", "pickup", "returned"];

const ITEM = { title: "Black leather wallet", finder: "Daniel T." };
const STATUS: ClaimStatus = "reviewing";
const SENT_AT = "Today, 10:12";

const STEPS = [
  { title: "Claim sent", sub: SENT_AT },
  { title: "Finder is reviewing", sub: "Waiting for a reply" },
  { title: "Pickup arranged", sub: PICKUP_PLACE },
  { title: "Returned", sub: "Confirm when you have it" },
];

function Dot({ state }: { state: "done" | "current" | "todo" }) {
  if (state === "done") {
    return (
      <View style={[styles.dot, { backgroundColor: brand.ink }]}>
        <Icon name="check" size={14} color={brand.yellow} strokeWidth={3} />
      </View>
    );
  }
  if (state === "current") {
    return <View style={[styles.dot, styles.dotCurrent]} />;
  }
  return <View style={[styles.dot, { backgroundColor: "#DDE0E8" }]} />;
}

export default function ClaimStatusScreen() {
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const claimId = id ?? "m1";
  const currentIdx = ORDER.indexOf(STATUS);

  const withdraw = () =>
    Alert.alert("Withdraw claim?", "Daniel will be told you withdrew it.", [
      { text: "Keep claim", style: "cancel" },
      {
        text: "Withdraw",
        style: "destructive",
        onPress: () => router.replace("/(tabs)"),
      },
    ]);

  return (
    <View style={styles.screen}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          flexGrow: 1,
          paddingTop: insets.top + 12,
          paddingBottom: Math.max(insets.bottom, 20) + 4,
        }}
      >
        <View style={styles.header}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Go back"
            onPress={() =>
              router.canGoBack() ? router.back() : router.replace("/(tabs)")
            }
            hitSlop={8}
            className="w-12 h-12 rounded-full bg-white items-center justify-center"
            style={({ pressed }) => pressed && styles.pressed}
          >
            <Icon name="back" size={22} color={brand.ink} strokeWidth={2} />
          </Pressable>
          <Text style={styles.headerTitle}>Your claim</Text>
          <View style={{ width: 48 }} />
        </View>

        <View style={styles.intro}>
          <Text style={styles.title}>Claim sent</Text>
          <Text style={styles.subtitle}>
            Daniel is reviewing your answers. Most claims are answered within a
            day.
          </Text>
        </View>

        <View style={styles.itemCard}>
          <View style={styles.thumb}>
            <Icon name="wallet" size={22} color={brand.muted} />
          </View>
          <View style={{ flex: 1, marginLeft: 12 }}>
            <Text style={styles.itemTitle} numberOfLines={1}>
              {ITEM.title}
            </Text>
            <Text style={styles.itemMeta}>Found by {ITEM.finder}</Text>
          </View>
        </View>

        <View style={styles.timeline}>
          {STEPS.map((step, i) => {
            const state: "done" | "current" | "todo" =
              i < currentIdx ? "done" : i === currentIdx ? "current" : "todo";
            const last = i === STEPS.length - 1;
            return (
              <View key={step.title} style={[styles.row, !last && { minHeight: 71 }]}>
                <View style={styles.rail}>
                  <Dot state={state} />
                  {!last && (
                    <View
                      style={[
                        styles.line,
                        { backgroundColor: state === "done" ? brand.ink : "#DDE0E8" },
                      ]}
                    />
                  )}
                </View>
                <View style={styles.body}>
                  <Text style={styles.stepTitle}>{step.title}</Text>
                  <Text style={styles.stepSub}>{step.sub}</Text>
                </View>
              </View>
            );
          })}
        </View>

        <View style={{ flex: 1, minHeight: 24 }} />

        <View style={styles.footer}>
          <Button
            label="Message finder"
            tone="yellow"
            onPress={() =>
              router.push({ pathname: "/messages/[id]", params: { id: claimId } })
            }
          />
          <Pressable
            accessibilityRole="button"
            onPress={withdraw}
            style={({ pressed }) => [styles.withdrawBtn, pressed && styles.pressed]}
          >
            <Text style={styles.withdrawText}>Withdraw claim</Text>
          </Pressable>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: brand.bg },
  pressed: { opacity: 0.85 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    height: 48,
  },
  headerTitle: { fontSize: 17, fontWeight: "600", color: brand.ink },
  intro: { paddingHorizontal: 20, marginTop: 20, marginBottom: 18 },
  title: { fontSize: 30, fontWeight: "800", color: brand.ink, letterSpacing: -0.5 },
  subtitle: { marginTop: 6, fontSize: 16, lineHeight: 22, color: brand.muted },
  itemCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: brand.white,
    borderRadius: 20,
    padding: 14,
    marginHorizontal: 20,
  },
  thumb: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: "#D5DFEC",
    alignItems: "center",
    justifyContent: "center",
  },
  itemTitle: { fontSize: 16, fontWeight: "600", color: brand.ink },
  itemMeta: { marginTop: 2, fontSize: 14, color: brand.muted },
  timeline: { paddingHorizontal: 20, marginTop: 26 },
  row: { flexDirection: "row" },
  rail: { width: 28, alignItems: "center", marginRight: 16 },
  dot: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  dotCurrent: {
    backgroundColor: brand.yellow,
    borderWidth: 3,
    borderColor: brand.ink,
  },
  line: { position: "absolute", top: 28, bottom: 0, width: 2 },
  body: { flex: 1, marginTop: -2 },
  stepTitle: { fontSize: 17, fontWeight: "600", color: brand.ink },
  stepSub: { marginTop: 3, fontSize: 14, color: brand.muted },
  footer: { paddingHorizontal: 20, gap: 12 },
  withdrawBtn: {
    height: 54,
    borderRadius: 27,
    alignItems: "center",
    justifyContent: "center",
  },
  withdrawText: {
    fontSize: 16,
    fontWeight: "800",
    color: "#C0392B",
    textAlign: "center",
  },
});
