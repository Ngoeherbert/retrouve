import { StyleSheet, Text, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";

import { Button } from "@/components/button";
import { Badge, ClaimScreen, DetailRows, PillButton, SectionLabel } from "@/components/claim-ui";
import { Thumb } from "@/components/org-ui";
import { Brand as brand } from "@/constants/theme";
import { CLAIMS, ITEMS } from "@/lib/org-mock";

export default function OrgItemDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const item = ITEMS.find((i) => i.id === id) ?? ITEMS[0];
  const claim = CLAIMS.find((c) => c.itemId === item.id);
  return (
    <ClaimScreen
      title="Item"
      footer={
        <>
          {claim ? (
            <Button label="Review claim" onPress={() => router.push({ pathname: "/org/claims/[id]", params: { id: claim.id } })} />
          ) : null}
          <PillButton label="Edit item" onPress={() => router.push("/org/log-item")} />
        </>
      }
    >
      <View style={s.hero}>
        <Thumb tint={item.tint} size={96} />
      </View>
      <View style={s.titleRow}>
        <Text style={s.title}>{item.title}</Text>
        {claim ? <Badge label="1 claim" /> : null}
      </View>
      <DetailRows
        rows={[
          { label: "Stored at", value: item.shelf },
          { label: "Held for", value: `${item.held} days` },
          { label: "Logged by", value: item.loggedBy },
          { label: "Public", value: "Yes" },
        ]}
      />
      <SectionLabel>History</SectionLabel>
      <DetailRows
        rows={[
          ...(claim ? [{ label: `Claim by ${claim.name}`, value: claim.when }] : []),
          { label: "Published", value: `${item.held}d ago` },
          { label: "Logged", value: `${item.held}d ago` },
        ]}
      />
    </ClaimScreen>
  );
}

const s = StyleSheet.create({
  hero: { height: 150, borderRadius: 28, backgroundColor: brand.white, marginHorizontal: 20, marginTop: 18, alignItems: "center", justifyContent: "center" },
  titleRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 20, marginVertical: 16, gap: 12 },
  title: { flex: 1, fontSize: 26, fontWeight: "800", color: brand.ink, letterSpacing: -0.5 },
});
