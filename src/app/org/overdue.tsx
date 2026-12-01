import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { router } from "expo-router";

import { Button } from "@/components/button";
import { ClaimScreen, Intro, PillButton } from "@/components/claim-ui";
import { Checkbox, Thumb } from "@/components/org-ui";
import { Brand as brand } from "@/constants/theme";
import { ITEMS } from "@/lib/org-mock";

const OVERDUE = [...ITEMS.filter((i) => i.held > 30), { id: "6", title: "Umbrella", shelf: "Shelf C2", held: 41, status: "Overdue" as const, tint: 2, category: "Other", loggedBy: "Joel N." }, { id: "7", title: "Scarf", shelf: "Shelf C1", held: 36, status: "Overdue" as const, tint: 1, category: "Other", loggedBy: "Esther M." }];

export default function Overdue() {
  const [picked, setPicked] = useState<string[]>(["4", "6"]);
  const toggle = (id: string) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  const none = picked.length === 0;
  return (
    <ClaimScreen
      title="Overdue items"
      footer={
        <>
          <View style={s.actions}>
            <View style={{ flex: 1 }}><Button label={`Donate (${picked.length})`} disabled={none} onPress={() => router.back()} /></View>
            <View style={{ flex: 1 }}><PillButton label="Dispose" onPress={() => router.back()} /></View>
          </View>
          <PillButton label="Extend 14 days" onPress={() => router.back()} />
        </>
      }
    >
      <Intro title="Held over 30 days" subtitle="Pick what happens next." />
      {OVERDUE.map((i) => (
        <Pressable key={i.id} accessibilityRole="button" onPress={() => toggle(i.id)} style={s.card}>
          <Checkbox label={`Select ${i.title}`} checked={picked.includes(i.id)} onChange={() => toggle(i.id)} />
          <View style={{ marginLeft: 12 }}><Thumb tint={i.tint} size={52} /></View>
          <View style={{ flex: 1, marginLeft: 12 }}>
            <Text style={s.title}>{i.title}</Text>
            <Text style={s.meta}>{i.shelf}, {i.held} days</Text>
          </View>
        </Pressable>
      ))}
    </ClaimScreen>
  );
}

const s = StyleSheet.create({
  card: { flexDirection: "row", alignItems: "center", backgroundColor: brand.white, borderRadius: 28, padding: 14, marginHorizontal: 20, marginBottom: 10 },
  title: { fontSize: 16, fontWeight: "600", color: brand.ink },
  meta: { marginTop: 2, fontSize: 13, color: brand.muted },
  actions: { flexDirection: "row", gap: 10 },
});
