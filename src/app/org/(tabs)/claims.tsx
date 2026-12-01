import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { router } from "expo-router";

import { Chip } from "@/components/chip";
import { Avatar, Badge } from "@/components/claim-ui";
import { Button } from "@/components/button";
import { OrgTabScreen } from "@/components/org-ui";
import { Brand as brand } from "@/constants/theme";
import { CLAIMS, TINTS, type OrgClaim } from "@/lib/org-mock";

const TABS = ["Pending", "Approved", "Declined"] as const;
type Tab = (typeof TABS)[number];
const IN_TAB: Record<Tab, OrgClaim["status"][]> = { Pending: ["New", "Needs info"], Approved: ["Approved"], Declined: ["Declined"] };

export default function Claims() {
  const [tab, setTab] = useState<Tab>("Pending");
  const list = CLAIMS.filter((c) => IN_TAB[tab].includes(c.status));
  const pending = CLAIMS.filter((c) => IN_TAB.Pending.includes(c.status)).length;
  return (
    <OrgTabScreen title="Claims">
      <View style={s.chips}>
        {TABS.map((t) => (
          <Chip key={t} label={t === "Pending" ? `Pending ${pending}` : t} selected={tab === t} onPress={() => setTab(t)} />
        ))}
      </View>
      {list.length === 0 ? <Text style={s.empty}>Nothing here yet.</Text> : null}
      {list.map((c) => (
        <View key={c.id} style={s.card}>
          <View style={s.top}>
            <Avatar initials={c.initials} tint={TINTS[c.tint]} size={52} />
            <View style={{ flex: 1, marginLeft: 12, minWidth: 0 }}>
              <Text style={s.title} numberOfLines={1}>{c.item}</Text>
              <Text style={s.meta} numberOfLines={1}>{c.name}, {c.when}, {c.answers}</Text>
            </View>
            <Badge label={c.status} tone={c.status === "New" ? "yellow" : "grey"} />
          </View>
          <View style={s.actions}>
            <View style={{ flex: 1 }}>
              <Button compact tone="grey" label="Review" onPress={() => router.push({ pathname: "/org/claims/[id]", params: { id: c.id } })} />
            </View>
            <View style={{ flex: 1 }}>
              <Button compact tone="grey" label="Message" onPress={() => router.push({ pathname: "/org/messages/[id]", params: { id: c.id } })} />
            </View>
          </View>
        </View>
      ))}
    </OrgTabScreen>
  );
}

const s = StyleSheet.create({
  chips: { flexDirection: "row", gap: 8, paddingHorizontal: 20, marginBottom: 14 },
  card: { backgroundColor: brand.white, borderRadius: 28, padding: 16, marginHorizontal: 20, marginBottom: 12 },
  top: { flexDirection: "row", alignItems: "center" },
  title: { fontSize: 17, fontWeight: "600", color: brand.ink },
  meta: { marginTop: 3, fontSize: 13, color: brand.muted },
  actions: { flexDirection: "row", gap: 10, marginTop: 14 },
  empty: { paddingHorizontal: 26, fontSize: 15, color: brand.muted },
});
