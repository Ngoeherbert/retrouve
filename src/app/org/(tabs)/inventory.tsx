import { useMemo, useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { router } from "expo-router";

import { Chip } from "@/components/chip";
import { Input } from "@/components/claim-ui";
import { ListCard, OrgTabScreen } from "@/components/org-ui";
import { ITEMS, type ItemStatus } from "@/lib/org-mock";

const FILTERS = ["All", "Unclaimed", "Claimed", "Overdue"] as const;
type Filter = (typeof FILTERS)[number];
const MATCH: Record<Filter, ItemStatus[]> = { All: ["Unclaimed", "Claim", "Overdue", "Returned"], Unclaimed: ["Unclaimed"], Claimed: ["Claim"], Overdue: ["Overdue"] };

export default function Inventory() {
  const [filter, setFilter] = useState<Filter>("All");
  const [q, setQ] = useState("");
  const list = useMemo(
    () => ITEMS.filter((i) => MATCH[filter].includes(i.status) && i.title.toLowerCase().includes(q.trim().toLowerCase())),
    [filter, q],
  );
  return (
    <OrgTabScreen title="Inventory" subtitle={`${ITEMS.length} items`}>
      <View style={s.pad}>
        <Input value={q} onChangeText={setQ} placeholder="Search this desk" returnKeyType="search" accessibilityLabel="Search inventory" />
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.chips}>
        {FILTERS.map((f) => (
          <Chip key={f} label={f} selected={filter === f} onPress={() => setFilter(f)} />
        ))}
      </ScrollView>
      {list.map((i) => (
        <ListCard
          key={i.id}
          title={i.title}
          meta={`${i.shelf}, held ${i.held}d`}
          tint={i.tint}
          badge={i.status}
          tone={i.status === "Unclaimed" ? "yellow" : i.status === "Claim" ? "ink" : "grey"}
          onPress={() => router.push({ pathname: "/org/item/[id]", params: { id: i.id } })}
        />
      ))}
    </OrgTabScreen>
  );
}

const s = StyleSheet.create({
  pad: { paddingHorizontal: 20 },
  chips: { paddingHorizontal: 20, gap: 8, paddingVertical: 14 },
});
