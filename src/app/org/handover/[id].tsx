import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";

import { Button } from "@/components/button";
import { Avatar, Badge, ClaimScreen, Intro } from "@/components/claim-ui";
import { Checkbox, Group, Thumb } from "@/components/org-ui";
import { Brand as brand } from "@/constants/theme";
import { CLAIMS, TINTS } from "@/lib/org-mock";

export default function OrgHandover() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const claim = CLAIMS.find((c) => c.id === id) ?? CLAIMS[0];
  const [idChecked, setIdChecked] = useState(false);
  const [answers, setAnswers] = useState(false);
  const [condition, setCondition] = useState(false);
  const [signed, setSigned] = useState(false);
  const ready = idChecked && answers && signed;
  const Row = ({ label, value, set }: { label: string; value: boolean; set: (v: boolean) => void }) => (
    <View style={s.row}>
      <Text style={s.rowLabel}>{label}</Text>
      <Checkbox label={label} checked={value} onChange={set} />
    </View>
  );
  return (
    <ClaimScreen
      title="Confirm pickup"
      footer={<Button label="Mark as returned" disabled={!ready} onPress={() => router.dismissTo("/org/claims")} />}
    >
      <Intro title="Hand it over" subtitle="Check these before the item leaves the desk." />
      <View style={s.card}>
        <Thumb tint={claim.tint} />
        <View style={{ flex: 1, marginLeft: 14 }}>
          <Text style={s.title}>{claim.item}</Text>
          <Text style={s.meta}>Collected by {claim.name}</Text>
        </View>
        <Badge label="Verified" tone="yellow" />
      </View>
      <View style={{ marginTop: 12, paddingHorizontal: 20 }}>
        <View style={s.person}>
          <Avatar initials={claim.initials} tint={TINTS[claim.tint]} size={44} />
          <Text style={s.personName}>{claim.name}</Text>
        </View>
      </View>
      <View style={{ marginTop: 12 }}>
        <Group>
          <Row label="Photo ID checked" value={idChecked} set={setIdChecked} />
          <Row label="Answers match your note" value={answers} set={setAnswers} />
          <Row label="Item condition noted" value={condition} set={setCondition} />
        </Group>
      </View>
      <Pressable accessibilityRole="button" onPress={() => setSigned(!signed)} style={[s.sign, signed && s.signOn]}>
        <Text style={s.signText}>{signed ? "Signed" : "Collector signature"}</Text>
      </Pressable>
    </ClaimScreen>
  );
}

const s = StyleSheet.create({
  card: { flexDirection: "row", alignItems: "center", backgroundColor: brand.white, borderRadius: 28, padding: 14, marginHorizontal: 20 },
  title: { fontSize: 17, fontWeight: "600", color: brand.ink },
  meta: { marginTop: 3, fontSize: 14, color: brand.muted },
  person: { flexDirection: "row", alignItems: "center", gap: 12 },
  personName: { fontSize: 16, fontWeight: "700", color: brand.ink },
  row: { minHeight: 54, flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingVertical: 10, gap: 12 },
  rowLabel: { flex: 1, fontSize: 16, fontWeight: "600", color: brand.ink },
  sign: { height: 96, borderRadius: 24, borderWidth: 1.5, borderStyle: "dashed", borderColor: "#B9BCC9", marginHorizontal: 20, marginTop: 14, alignItems: "center", justifyContent: "center" },
  signOn: { borderStyle: "solid", borderColor: brand.ink, backgroundColor: brand.white },
  signText: { fontSize: 14, fontWeight: "600", color: brand.ink },
});
