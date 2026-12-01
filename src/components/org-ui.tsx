import { ReactNode } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Badge } from "@/components/claim-ui";
import { Icon } from "@/components/icon";
import { Toggle } from "@/components/toggle";
import { Brand as brand } from "@/constants/theme";
import { TINTS } from "@/lib/org-mock";

export const LINE = "#E6E8EE";
/** Space kept free at the bottom of tab screens for the floating tab bar. */
export const TAB_SPACE = 112;

export function OrgTabScreen({
  title,
  subtitle,
  right,
  children,
}: {
  title: string;
  subtitle?: string;
  right?: ReactNode;
  children: ReactNode;
}) {
  const insets = useSafeAreaInsets();
  return (
    <View style={s.screen}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ paddingTop: insets.top + 16, paddingBottom: insets.bottom + TAB_SPACE }}
      >
        <View style={s.head}>
          <View style={{ flex: 1, minWidth: 0 }}>
            <Text style={s.title} numberOfLines={1}>{title}</Text>
            {subtitle ? <Text style={s.subtitle}>{subtitle}</Text> : null}
          </View>
          {right}
        </View>
        {children}
      </ScrollView>
    </View>
  );
}

export function StatCard({ value, label, yellow }: { value: string; label: string; yellow?: boolean }) {
  return (
    <View style={[s.stat, { backgroundColor: yellow ? brand.yellow : brand.white }]}>
      <Text style={s.statValue}>{value}</Text>
      <Text style={[s.statLabel, yellow && { color: "#3B3F4A" }]}>{label}</Text>
    </View>
  );
}

export function WeekBars({ values, highlight }: { values: number[]; highlight: number }) {
  const max = Math.max(...values, 1);
  return (
    <View style={s.bars}>
      {values.map((v, i) => (
        <View
          key={i}
          accessibilityLabel={`${v} returned`}
          style={[s.bar, { height: 14 + (v / max) * 66, backgroundColor: i === highlight ? brand.yellow : brand.ink }]}
        />
      ))}
    </View>
  );
}

export function Thumb({ tint, size = 60 }: { tint: number; size?: number }) {
  return (
    <View style={{ width: size, height: size, borderRadius: size * 0.3, backgroundColor: TINTS[tint % TINTS.length], alignItems: "center", justifyContent: "center" }}>
      <Icon name="wallet" size={size * 0.42} color={brand.muted} />
    </View>
  );
}

export function ListCard({
  title,
  meta,
  tint,
  badge,
  tone,
  onPress,
}: {
  title: string;
  meta: string;
  tint: number;
  badge?: string;
  tone?: "ink" | "yellow" | "grey";
  onPress?: () => void;
}) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={({ pressed }) => [s.card, pressed && { opacity: 0.9 }]}>
      <Thumb tint={tint} />
      <View style={{ flex: 1, marginLeft: 14, minWidth: 0 }}>
        <Text style={s.cardTitle} numberOfLines={1}>{title}</Text>
        <Text style={s.cardMeta} numberOfLines={1}>{meta}</Text>
      </View>
      {badge ? <Badge label={badge} tone={tone ?? "ink"} /> : null}
    </Pressable>
  );
}

export function Group({ children }: { children: ReactNode }) {
  return <View style={s.group}>{children}</View>;
}

export function SettingRow({
  label,
  value,
  onPress,
  danger,
  last,
}: {
  label: string;
  value?: string;
  onPress?: () => void;
  danger?: boolean;
  last?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      disabled={!onPress}
      onPress={onPress}
      style={[s.row, !last && s.rowLine]}
    >
      <Text style={[s.rowLabel, danger && { color: "#C0392B" }]}>{label}</Text>
      {value ? <Text style={s.rowValue}>{value}</Text> : null}
      {onPress && !danger ? <Icon name="next" size={20} color="#8E94A3" /> : null}
    </Pressable>
  );
}

export function ToggleRow({
  title,
  sub,
  value,
  onChange,
  last,
}: {
  title: string;
  sub?: string;
  value: boolean;
  onChange: (v: boolean) => void;
  last?: boolean;
}) {
  return (
    <View style={[s.row, !last && s.rowLine, { minHeight: 64 }]}>
      <View style={{ flex: 1 }}>
        <Text style={s.rowLabel}>{title}</Text>
        {sub ? <Text style={s.rowSub}>{sub}</Text> : null}
      </View>
      <Toggle value={value} onChange={onChange} label={title} />
    </View>
  );
}

export function Checkbox({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityLabel={label}
      accessibilityState={{ checked }}
      onPress={() => onChange(!checked)}
      hitSlop={8}
      style={[s.check, { backgroundColor: checked ? brand.ink : brand.white }]}
    >
      {checked ? <Icon name="check" size={16} color={brand.yellow} strokeWidth={2.5} /> : null}
    </Pressable>
  );
}

export function Bubble({ mine, text }: { mine?: boolean; text: string }) {
  return (
    <View style={[s.bubble, mine ? s.mine : s.theirs]}>
      <Text style={[s.bubbleText, { color: mine ? brand.white : brand.ink }]}>{text}</Text>
    </View>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: brand.bg },
  head: { flexDirection: "row", alignItems: "center", paddingHorizontal: 20, marginBottom: 16, gap: 12 },
  title: { fontSize: 30, fontWeight: "800", color: brand.ink, letterSpacing: -0.5 },
  subtitle: { marginTop: 2, fontSize: 14, color: brand.muted },
  stat: { flex: 1, borderRadius: 26, padding: 18 },
  statValue: { fontSize: 32, fontWeight: "800", color: brand.ink, letterSpacing: -0.5 },
  statLabel: { marginTop: 2, fontSize: 14, color: brand.muted },
  bars: { flexDirection: "row", alignItems: "flex-end", gap: 10, height: 84, marginTop: 14 },
  bar: { flex: 1, borderRadius: 8 },
  card: { flexDirection: "row", alignItems: "center", backgroundColor: brand.white, borderRadius: 28, padding: 14, marginHorizontal: 20, marginBottom: 10 },
  cardTitle: { fontSize: 17, fontWeight: "600", color: brand.ink },
  cardMeta: { marginTop: 3, fontSize: 14, color: brand.muted },
  group: { backgroundColor: brand.white, borderRadius: 28, paddingHorizontal: 18, marginHorizontal: 20 },
  row: { minHeight: 54, flexDirection: "row", alignItems: "center", gap: 10, paddingVertical: 12 },
  rowLine: { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: LINE },
  rowLabel: { flex: 1, fontSize: 16, fontWeight: "600", color: brand.ink },
  rowValue: { fontSize: 14, color: brand.muted },
  rowSub: { marginTop: 2, fontSize: 13, color: brand.muted },
  check: { width: 26, height: 26, borderRadius: 8, borderWidth: 2, borderColor: brand.ink, alignItems: "center", justifyContent: "center" },
  bubble: { maxWidth: 270, paddingHorizontal: 16, paddingVertical: 12, borderRadius: 22 },
  mine: { alignSelf: "flex-end", backgroundColor: brand.ink, borderBottomRightRadius: 6 },
  theirs: { alignSelf: "flex-start", backgroundColor: brand.white, borderBottomLeftRadius: 6 },
  bubbleText: { fontSize: 16, lineHeight: 21 },
});
