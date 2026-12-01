import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { router } from "expo-router";

import { Chip } from "@/components/chip";
import { Avatar, Badge } from "@/components/claim-ui";
import { Group, OrgTabScreen, LINE } from "@/components/org-ui";
import { Brand as brand } from "@/constants/theme";
import { THREADS, TINTS } from "@/lib/org-mock";

const FILTERS = ["All", "Claims", "Unassigned"] as const;
type Filter = (typeof FILTERS)[number];

export default function OrgMessages() {
  const [filter, setFilter] = useState<Filter>("All");
  const list = THREADS.filter((t) => (filter === "All" ? true : filter === "Claims" ? t.about.startsWith("Claim") : !!t.unassigned));
  return (
    <OrgTabScreen title="Messages">
      <View style={s.chips}>
        {FILTERS.map((f) => (
          <Chip key={f} label={f} selected={filter === f} onPress={() => setFilter(f)} />
        ))}
      </View>
      <Group>
        {list.map((t, i) => (
          <Pressable
            key={t.id}
            accessibilityRole="button"
            onPress={() => router.push({ pathname: "/org/messages/[id]", params: { id: t.id } })}
            style={[s.row, i < list.length - 1 && { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: LINE }]}
          >
            <Avatar initials={t.initials} tint={TINTS[t.tint]} size={52} />
            <View style={{ flex: 1, marginLeft: 14, minWidth: 0 }}>
              <View style={s.nameRow}>
                <Text style={s.name} numberOfLines={1}>{t.name}</Text>
                {t.unassigned ? <Badge label="Unassigned" tone="yellow" /> : null}
              </View>
              <Text style={s.about} numberOfLines={1}>{t.about}</Text>
              <Text style={s.last} numberOfLines={1}>{t.last}</Text>
            </View>
            <View style={s.right}>
              <Text style={s.time}>{t.time}</Text>
              {t.unread ? <View style={s.dot} /> : null}
            </View>
          </Pressable>
        ))}
      </Group>
    </OrgTabScreen>
  );
}

const s = StyleSheet.create({
  chips: { flexDirection: "row", gap: 8, paddingHorizontal: 20, marginBottom: 14 },
  row: { flexDirection: "row", alignItems: "center", paddingVertical: 14 },
  nameRow: { flexDirection: "row", alignItems: "center" },
  name: { fontSize: 16, fontWeight: "700", color: brand.ink, flexShrink: 1 },
  about: { marginTop: 1, fontSize: 12, fontWeight: "600", color: brand.muted },
  last: { marginTop: 2, fontSize: 14, color: brand.muted },
  right: { alignItems: "flex-end", gap: 8, marginLeft: 8 },
  time: { fontSize: 12, color: brand.muted },
  dot: { width: 10, height: 10, borderRadius: 5, backgroundColor: brand.ink },
});
