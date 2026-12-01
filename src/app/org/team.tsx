import { StyleSheet, Text, View } from "react-native";
import { router } from "expo-router";

import { Button } from "@/components/button";
import { Avatar, Badge, ClaimScreen } from "@/components/claim-ui";
import { Group, SettingRow, LINE } from "@/components/org-ui";
import { Brand as brand } from "@/constants/theme";
import { MEMBERS, TINTS } from "@/lib/org-mock";

export default function Team() {
  return (
    <ClaimScreen title="Team" right={<View style={{ width: 96 }}><Button compact label="Invite" onPress={() => router.push("/org/invite")} /></View>}>
      <View style={{ marginTop: 18 }}>
        <Group>
          {MEMBERS.map((m, i) => (
            <View key={m.id} style={[s.row, i < MEMBERS.length - 1 && { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: LINE }]}>
              <Avatar initials={m.initials} tint={TINTS[m.tint]} size={44} />
              <View style={{ flex: 1, marginLeft: 12 }}>
                <Text style={s.name}>{m.name}</Text>
                <Text style={s.email}>{m.email}</Text>
              </View>
              <Badge label={m.role} tone={m.role === "Admin" ? "ink" : "grey"} />
            </View>
          ))}
        </Group>
      </View>
      <View style={{ marginTop: 18 }}>
        <Group>
          <SettingRow label="Roles and permissions" onPress={() => router.push("/org/settings/roles")} last />
        </Group>
      </View>
    </ClaimScreen>
  );
}

const s = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", paddingVertical: 12 },
  name: { fontSize: 16, fontWeight: "700", color: brand.ink },
  email: { fontSize: 13, color: brand.muted },
});
