// Claim submitted confirmation. Next: track claim.
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Button } from "@/components/button";
import { Icon } from "@/components/icon";
import { Brand as brand } from "@/constants/theme";

const ITEM = { title: "Black leather wallet", finder: "Daniel T." };

const STEPS = [
  { title: "Daniel reviews", sub: "You get a notification" },
  { title: "You may get a question", sub: "Reply in the chat" },
  { title: "Arrange pickup", sub: "In a public place or at the desk" },
];

export default function ClaimSent() {
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const claimId = id ?? "m1";

  return (
    <View style={styles.screen}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          flexGrow: 1,
          paddingTop: insets.top + 56,
          paddingBottom: Math.max(insets.bottom, 20) + 4,
        }}
      >
        <View style={styles.hero}>
          <View style={styles.circle}>
            <Icon name="check" size={40} color={brand.ink} strokeWidth={3} />
          </View>
        </View>

        <View style={styles.intro}>
          <Text style={styles.title}>Claim sent</Text>
          <Text style={styles.subtitle}>
            Daniel will review your answers. Most claims are answered within a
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
          <View style={styles.badge}>
            <Text style={styles.badgeText}>Found</Text>
          </View>
        </View>

        <Text style={styles.sectionLabel}>What happens next</Text>
        <View style={styles.stepsCard}>
          {STEPS.map((step, i) => (
            <View
              key={step.title}
              style={[styles.stepRow, i > 0 && styles.divider]}
            >
              <View style={styles.stepCircle}>
                <Text style={styles.stepNum}>{i + 1}</Text>
              </View>
              <View style={{ flex: 1, marginLeft: 14 }}>
                <Text style={styles.stepTitle}>{step.title}</Text>
                <Text style={styles.stepSub}>{step.sub}</Text>
              </View>
            </View>
          ))}
        </View>

        <View style={{ flex: 1, minHeight: 24 }} />

        <View style={styles.footer}>
          <Button
            label="Track my claim"
            tone="yellow"
            onPress={() =>
              router.replace({
                pathname: "/claim/[id]/status",
                params: { id: claimId },
              })
            }
          />
          <Button
            label="Back to home"
            tone="white"
            onPress={() => router.replace("/(tabs)")}
          />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: brand.bg },
  pressed: { opacity: 0.85 },
  hero: { alignItems: "center", marginBottom: 18 },
  circle: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: brand.yellow,
    alignItems: "center",
    justifyContent: "center",
  },
  intro: { alignItems: "center", paddingHorizontal: 32, marginBottom: 20 },
  title: {
    fontSize: 30,
    fontWeight: "800",
    color: brand.ink,
    letterSpacing: -0.5,
    textAlign: "center",
  },
  subtitle: {
    marginTop: 8,
    fontSize: 16,
    lineHeight: 24,
    color: brand.muted,
    textAlign: "center",
  },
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
  badge: {
    borderRadius: 14,
    paddingHorizontal: 10,
    paddingVertical: 6,
    backgroundColor: brand.ink,
    marginLeft: 8,
  },
  badgeText: { fontSize: 12, fontWeight: "600", color: brand.white },
  sectionLabel: {
    fontSize: 15,
    fontWeight: "800",
    color: brand.muted,
    paddingHorizontal: 26,
    marginTop: 18,
    marginBottom: 10,
  },
  stepsCard: {
    backgroundColor: brand.white,
    borderRadius: 20,
    paddingHorizontal: 18,
    marginHorizontal: 20,
  },
  stepRow: { flexDirection: "row", alignItems: "center", paddingVertical: 15 },
  divider: { borderTopWidth: 1, borderTopColor: "#E6E8EE" },
  stepCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: brand.yellow,
    alignItems: "center",
    justifyContent: "center",
  },
  stepNum: { fontSize: 16, fontWeight: "600", color: brand.ink },
  stepTitle: { fontSize: 17, fontWeight: "600", color: brand.ink },
  stepSub: { marginTop: 2, fontSize: 15, color: brand.muted },
  footer: { paddingHorizontal: 20, gap: 12 },
});
