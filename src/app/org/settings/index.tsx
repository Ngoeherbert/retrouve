import { StyleSheet, Text, View } from "react-native";
import { router } from "expo-router";

import { Avatar, ClaimScreen, LinkButton, SectionLabel } from "@/components/claim-ui";
import { Group, SettingRow } from "@/components/org-ui";
import { Brand as brand } from "@/constants/theme";
import { ORG } from "@/lib/org-mock";

export default function OrgSettings() {
  return (
    <ClaimScreen title="Settings">
      <View style={s.card}>
        <Avatar initials={ORG.initials} tint={brand.yellow} size={52} />
        <View style={{ flex: 1, marginLeft: 14 }}>
          <Text style={s.name}>{ORG.name}</Text>
          <Text style={s.sub}>{ORG.parent}</Text>
        </View>
      </View>
      <SectionLabel>Organization</SectionLabel>
      <Group>
        <SettingRow label="Profile and branding" onPress={() => router.push("/org/settings/profile")} />
        <SettingRow label="Opening hours" value="Mon to Fri" onPress={() => router.push("/org/settings/hours")} />
        <SettingRow last label="Handover rules" onPress={() => router.push("/org/settings/handover-rules")} />
      </Group>
      <SectionLabel>Team</SectionLabel>
      <Group>
        <SettingRow label="Members" value="3" onPress={() => router.push("/org/team")} />
        <SettingRow last label="Roles and permissions" onPress={() => router.push("/org/settings/roles")} />
      </Group>
      <SectionLabel>General</SectionLabel>
      <Group>
        <SettingRow label="Notifications" onPress={() => router.push("/org/settings/notifications")} />
        <SettingRow last label="Reports" onPress={() => router.push("/org/reports")} />
      </Group>
      <View style={{ marginTop: 20 }}>
        <LinkButton danger label="Sign out" onPress={() => router.replace("/")} />
      </View>
    </ClaimScreen>
  );
}

const s = StyleSheet.create({
  card: { flexDirection: "row", alignItems: "center", backgroundColor: brand.white, borderRadius: 28, padding: 14, marginHorizontal: 20, marginTop: 16 },
  name: { fontSize: 18, fontWeight: "700", color: brand.ink },
  sub: { marginTop: 2, fontSize: 14, color: brand.muted },
});
