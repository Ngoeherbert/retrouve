import { Pressable, StyleSheet, Text, View } from "react-native";
import { router } from "expo-router";

import { Avatar, SectionLabel } from "@/components/claim-ui";
import { ListCard, OrgTabScreen, StatCard, WeekBars } from "@/components/org-ui";
import { Brand as brand } from "@/constants/theme";
import { CLAIMS, ORG, WEEK } from "@/lib/org-mock";

export default function OrgOverview() {
  const first = CLAIMS[0];
  return (
    <OrgTabScreen
      title={ORG.name}
      subtitle={ORG.parent}
      right={
        <Pressable accessibilityRole="button" accessibilityLabel="Organization settings" onPress={() => router.push("/org/settings")}>
          <Avatar initials={ORG.initials} tint={brand.yellow} size={48} />
        </Pressable>
      }
    >
      <View style={s.grid}>
        <StatCard value="38" label="Items held" />
        <StatCard value="5" label="Claims waiting" yellow />
      </View>
      <View style={[s.grid, { marginTop: 12 }]}>
        <StatCard value="21" label="Returned this month" />
        <StatCard value="2.4d" label="Average return time" />
      </View>
      <Pressable accessibilityRole="button" onPress={() => router.push("/org/reports")} style={s.chart}>
        <View style={s.chartHead}>
          <Text style={s.chartTitle}>Returned this week</Text>
          <Text style={s.chartMeta}>9 items</Text>
        </View>
        <WeekBars values={WEEK} highlight={5} />
      </Pressable>
      <SectionLabel>Needs attention</SectionLabel>
      <ListCard
        title={first.item}
        meta={`Claim from ${first.name}, ${first.when}`}
        tint={first.tint}
        badge="Review"
        tone="yellow"
        onPress={() => router.push({ pathname: "/org/claims/[id]", params: { id: first.id } })}
      />
      <ListCard title="3 items over 30 days" meta="Donate or dispose" tint={3} badge="Open" tone="grey" onPress={() => router.push("/org/overdue")} />
    </OrgTabScreen>
  );
}

const s = StyleSheet.create({
  grid: { flexDirection: "row", gap: 12, paddingHorizontal: 20 },
  chart: { backgroundColor: brand.white, borderRadius: 26, padding: 18, marginHorizontal: 20, marginTop: 12 },
  chartHead: { flexDirection: "row", justifyContent: "space-between" },
  chartTitle: { fontSize: 16, fontWeight: "700", color: brand.ink },
  chartMeta: { fontSize: 14, color: brand.muted },
});
