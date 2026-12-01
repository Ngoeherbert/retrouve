// "Is this yours?" - confirms intent before proof.
import { router, useLocalSearchParams } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Button } from "@/components/button";
import { Icon } from "@/components/icon";
import { Brand as brand } from "@/constants/theme";

const STEPS = [
  { title: "Answer a few questions", sub: "Only the real owner would know" },
  { title: "The finder reviews", sub: "Usually within a day" },
  { title: "Arrange pickup", sub: "In a public place or at the desk" },
];

export default function ClaimIntro() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const claimId = id ?? "m1";

  return (
    <View style={[styles.screen, { paddingTop: insets.top + 12 }]}>
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          paddingBottom: Math.max(insets.bottom, 20) + 4,
        }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Go back"
            onPress={() =>
              router.canGoBack() ? router.back() : router.replace("/(tabs)")
            }
            hitSlop={8}
            style={styles.backBtn}
          >
            <Icon name="back" size={22} color={brand.ink} strokeWidth={2} />
          </Pressable>
          <Text style={styles.headerTitle}>Claim this item</Text>
          <Text style={styles.step}>Step 1 of 3</Text>
        </View>

        <View style={styles.intro}>
          <Text style={styles.title}>Is this yours?</Text>
          <Text style={styles.subtitle}>
            Claims keep items safe. It takes about two minutes.
          </Text>
        </View>

        <View style={styles.itemCard}>
          <View style={styles.thumb}>
            <Icon name="wallet" size={26} color={brand.muted} />
          </View>
          <View style={{ flex: 1, marginLeft: 14 }}>
            <Text style={styles.itemTitle}>Black leather wallet</Text>
            <Text style={styles.itemMeta}>Found by Daniel T.</Text>
          </View>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>Found</Text>
          </View>
        </View>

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

        <Text style={styles.note}>Never send money to claim an item.</Text>
        <View style={{ flex: 1, minHeight: 24 }} />

        <View style={styles.footer}>
          <Button
            label="Start claim"
            tone="yellow"
            onPress={() =>
              router.push({
                pathname: "/claim/[id]/prove",
                params: { id: claimId },
              })
            }
          />
          <Button
            label="Message the finder first"
            tone="grey"
            onPress={() =>
              router.push({
                pathname: "/messages/[id]",
                params: { id: claimId },
              })
            }
          />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: brand.bg },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    height: 48,
  },
  backBtn: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: brand.white,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  headerTitle: { fontSize: 17, fontWeight: "600", color: brand.ink },
  step: { fontSize: 14, fontWeight: "600", color: brand.muted },
  intro: { paddingHorizontal: 20, marginTop: 20, marginBottom: 18 },
  title: {
    fontSize: 30,
    fontWeight: "800",
    color: brand.ink,
    letterSpacing: -0.5,
  },
  subtitle: { marginTop: 6, fontSize: 16, lineHeight: 22, color: brand.muted },
  itemCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: brand.white,
    borderRadius: 28,
    padding: 14,
    marginHorizontal: 20,
  },
  thumb: {
    width: 60,
    height: 60,
    borderRadius: 18,
    backgroundColor: "#D6DFEA",
    alignItems: "center",
    justifyContent: "center",
  },
  itemTitle: { fontSize: 17, fontWeight: "600", color: brand.ink },
  itemMeta: { marginTop: 4, fontSize: 14, color: brand.muted },
  badge: {
    borderRadius: 14,
    paddingHorizontal: 10,
    paddingVertical: 6,
    backgroundColor: brand.ink,
    marginLeft: 8,
  },
  badgeText: { fontSize: 12, fontWeight: "600", color: brand.white },
  stepsCard: {
    backgroundColor: brand.white,
    borderRadius: 20,
    paddingHorizontal: 18,
    marginHorizontal: 20,
    marginTop: 16,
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
  stepNum: { fontSize: 16, fontWeight: "800", color: brand.ink },
  stepTitle: { fontSize: 17, fontWeight: "800", color: brand.ink },
  stepSub: { marginTop: 2, fontSize: 15, color: brand.muted },
  note: {
    paddingHorizontal: 26,
    marginTop: 14,
    fontSize: 14,
    color: brand.muted,
  },
  footer: { paddingHorizontal: 20, gap: 12 },
});
