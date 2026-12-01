import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";

import { Button } from "@/components/button";
import { Chip } from "@/components/chip";
import { ClaimScreen } from "@/components/claim-ui";
import { StatCard } from "@/components/org-ui";
import { Brand as brand } from "@/constants/theme";
import { CATEGORY_COUNTS } from "@/lib/org-mock";

const RANGES = ["7 days", "30 days", "90 days"] as const;

export default function Reports() {
  const [range, setRange] = useState<(typeof RANGES)[number]>("30 days");
  const max = Math.max(...CATEGORY_COUNTS.map(([, n]) => n));
  return (
    <ClaimScreen title="Reports" footer={<Button tone="white" label="Export CSV" onPress={() => {}} />}>
      <View style={s.chips}>
        {RANGES.map((r) => <Chip key={r} label={r} selected={range === r} onPress={() => setRange(r)} />)}
      </View>
      <View style={s.grid}>
        <StatCard yellow value="78%" label="Return rate" />
        <StatCard value="2.4d" label="Average time to return" />
      </View>
      <View style={s.card}>
        <Text style={s.cardTitle}>Items by category</Text>
        {CATEGORY_COUNTS.map(([name, n]) => (
          <View key={name} style={s.barRow}>
            <Text style={s.barName}>{name}</Text>
            <View style={s.track}><View style={[s.fill, { width: `${(n / max) * 100}%` }]} /></View>
            <Text style={s.barCount}>{n}</Text>
          </View>
        ))}
      </View>
      <View style={[s.card, s.totalRow]}>
        <Text style={s.cardTitle}>Items logged</Text>
        <Text style={s.total}>46</Text>
      </View>
    </ClaimScreen>
  );
}

const s = StyleSheet.create({
  chips: { flexDirection: "row", gap: 8, paddingHorizontal: 20, marginTop: 18 },
  grid: { flexDirection: "row", gap: 12, paddingHorizontal: 20, marginTop: 14 },
  card: { backgroundColor: brand.white, borderRadius: 26, padding: 18, marginHorizontal: 20, marginTop: 12 },
  cardTitle: { fontSize: 16, fontWeight: "700", color: brand.ink },
  barRow: { flexDirection: "row", alignItems: "center", gap: 12, marginTop: 14 },
  barName: { width: 64, fontSize: 14, color: brand.ink },
  track: { flex: 1, height: 14, borderRadius: 7, backgroundColor: "#E6E8EE", overflow: "hidden" },
  fill: { height: 14, borderRadius: 7, backgroundColor: brand.ink },
  barCount: { width: 26, textAlign: "right", fontWeight: "700", color: brand.ink },
  totalRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  total: { fontSize: 26, fontWeight: "800", color: brand.ink },
});
