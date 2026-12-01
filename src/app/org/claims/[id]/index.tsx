import { StyleSheet, Text, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";

import { Button } from "@/components/button";
import { Avatar, Badge, ClaimScreen, LinkButton, PillButton, SectionLabel, TextCard } from "@/components/claim-ui";
import { Brand as brand } from "@/constants/theme";
import { CLAIMS, TINTS } from "@/lib/org-mock";

const COMPARE = [
  { q: "What is on the back?", a: "Signature and faculty stamp", note: "Stamp, signature" },
  { q: "Marks or details?", a: "Small corner crease", note: "Bent corner" },
];

export default function OrgClaimReview() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const claim = CLAIMS.find((c) => c.id === id) ?? CLAIMS[0];
  return (
    <ClaimScreen
      title="Review claim"
      footer={
        <>
          <Button label="Approve and schedule pickup" onPress={() => router.push({ pathname: "/org/handover/[id]", params: { id: claim.id } })} />
          <PillButton label="Ask for more proof" onPress={() => router.push({ pathname: "/org/messages/[id]", params: { id: claim.id } })} />
          <LinkButton danger label="Decline claim" onPress={() => router.push({ pathname: "/org/claims/[id]/decline", params: { id: claim.id } })} />
        </>
      }
    >
      <View style={s.claimant}>
        <Avatar initials={claim.initials} tint={TINTS[claim.tint]} size={52} />
        <View style={{ flex: 1, marginLeft: 14, minWidth: 0 }}>
          <Text style={s.name}>{claim.name}</Text>
          <Text style={s.sub}>Claimed {claim.when}</Text>
        </View>
        <Badge label="Verified" tone="yellow" />
      </View>
      <SectionLabel>Their answers and your note</SectionLabel>
      <View style={s.card}>
        {COMPARE.map((c, i) => (
          <View key={c.q} style={[s.item, i > 0 && s.line]}>
            <Text style={s.q}>{c.q}</Text>
            <View style={s.answerRow}>
              <View style={{ flex: 1 }}>
                <Text style={s.a}>{c.a}</Text>
                <Text style={s.note}>Your note: {c.note}</Text>
              </View>
              <Badge label="Match" tone="yellow" />
            </View>
          </View>
        ))}
      </View>
      <View style={{ marginTop: 14 }}>
        <TextCard label="Item" text={claim.item} />
      </View>
    </ClaimScreen>
  );
}

const s = StyleSheet.create({
  claimant: { flexDirection: "row", alignItems: "center", backgroundColor: brand.white, borderRadius: 28, padding: 14, marginHorizontal: 20, marginTop: 16 },
  name: { fontSize: 19, fontWeight: "800", color: brand.ink },
  sub: { marginTop: 3, fontSize: 15, color: brand.muted },
  card: { backgroundColor: brand.white, borderRadius: 28, paddingHorizontal: 18, marginHorizontal: 20 },
  item: { paddingVertical: 15 },
  line: { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: "#E6E8EE" },
  q: { fontSize: 13, color: brand.muted },
  answerRow: { flexDirection: "row", alignItems: "center", marginTop: 4, gap: 8 },
  a: { fontSize: 16, fontWeight: "700", color: brand.ink },
  note: { marginTop: 2, fontSize: 13, color: brand.muted },
});
