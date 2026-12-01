import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Icon } from "@/components/icon";
import { VerifiedBadge } from "@/components/rating-ui";
import { Brand as brand } from "@/constants/theme";

const USER = {
  name: "Amina Mbah",
  initials: "AM",
  location: "Buea, South-West",
  reported: 6,
  returned: 4,
  helped: 2,
};

type RowProps = {
  label: string;
  index: number;
  onPress?: () => void;
  pill?: string;
  value?: string;
};

function Row({ label, index, onPress, pill, value }: RowProps) {
  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={onPress}
      accessibilityRole="button"
    >
      <View style={[styles.rowBody, index > 0 && styles.rowDivider]}>
        <Text style={styles.rowLabel} numberOfLines={1}>
          {label}
        </Text>
        {pill ? (
          <View style={styles.pill}>
            <Text style={styles.pillText}>{pill}</Text>
          </View>
        ) : null}
        {value ? <Text style={styles.rowValue}>{value}</Text> : null}
        <Icon name="next" size={20} color={brand.muted} strokeWidth={2} />
      </View>
    </TouchableOpacity>
  );
}

export default function Profile() {
  const insets = useSafeAreaInsets();

  const onEdit = () => router.push("/settings/edit-profile");
  const onPublic = () => router.push("/user/me");
  const onActivity = () => router.push("/activity");
  const onAlerts = () => router.push("/saved-searches");
  const onRatings = () => router.push("/ratings");
  const onSettings = () => router.push("/settings");
  const onHelp = () => router.push("/settings/help-center");

  const stats = [
    { value: USER.reported, label: "Reported" },
    { value: USER.returned, label: "Returned" },
    { value: USER.helped, label: "Helped" },
  ];

  return (
    <View style={styles.screen}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingTop: insets.top + 12,
          paddingBottom: insets.bottom + 120,
        }}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Profile</Text>
        </View>

        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{USER.initials}</Text>
          </View>
          <View style={styles.profileBody}>
            <View style={styles.nameRow}>
              <Text style={styles.name} numberOfLines={1}>
                {USER.name}
              </Text>
              <VerifiedBadge size={22} />
            </View>
            <Text style={styles.location} numberOfLines={1}>
              {USER.location}
            </Text>
            <TouchableOpacity activeOpacity={0.7} onPress={onPublic}>
              <Text style={styles.publicLink}>View public profile</Text>
            </TouchableOpacity>
          </View>
          <TouchableOpacity
            activeOpacity={0.85}
            accessibilityRole="button"
            onPress={onEdit}
            style={styles.edit}
          >
            <Text style={styles.editText}>Edit</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.stats}>
          {stats.map((s) => (
            <View key={s.label} style={styles.stat}>
              <Text style={styles.statValue}>{s.value}</Text>
              <Text style={styles.statLabel}>{s.label}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.section}>Your things</Text>
        <View style={styles.group}>
          <Row
            index={0}
            label="My activity"
            pill="2 open"
            onPress={onActivity}
          />
          <Row
            index={1}
            label="Saved searches and alerts"
            value="3"
            onPress={onAlerts}
          />
          <Row
            index={2}
            label="Ratings and reviews"
            value="4.9"
            onPress={onRatings}
          />
        </View>

        <Text style={styles.section}>App</Text>
        <View style={styles.group}>
          <Row index={0} label="Settings" onPress={onSettings} />
          <Row index={1} label="Help and support" onPress={onHelp} />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: brand.bg },

  header: {
    paddingHorizontal: 20,
    minHeight: 48,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  title: {
    fontSize: 36,
    fontWeight: "800",
    color: brand.ink,
    letterSpacing: -0.8,
  },

  profileCard: {
    marginTop: 16,
    marginHorizontal: 20,
    backgroundColor: brand.white,
    borderRadius: 32,
    paddingVertical: 17,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: brand.yellow,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: { fontSize: 22, fontWeight: "800", color: brand.ink },
  profileBody: { flex: 1, minWidth: 0, marginLeft: 14 },
  nameRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  name: { flexShrink: 1, fontSize: 20, fontWeight: "600", color: brand.ink },
  location: { marginTop: 3, fontSize: 15, color: brand.muted },
  publicLink: {
    marginTop: 5,
    fontSize: 15,
    fontWeight: "800",
    color: brand.ink,
  },
  edit: {
    height: 34,
    paddingHorizontal: 14,
    borderRadius: 17,
    backgroundColor: brand.ink,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 8,
  },
  editText: { fontSize: 14, fontWeight: "600", color: brand.white },

  stats: {
    flexDirection: "row",
    gap: 10,
    marginTop: 12,
    paddingHorizontal: 20,
  },
  stat: {
    flex: 1,
    height: 84,
    borderRadius: 28,
    backgroundColor: brand.white,
    paddingHorizontal: 14,
    justifyContent: "center",
  },
  statValue: { fontSize: 26, fontWeight: "700", color: brand.ink },
  statLabel: { marginTop: 4, fontSize: 15, color: brand.muted },

  section: {
    marginTop: 20,
    marginBottom: 10,
    marginLeft: 26,
    fontSize: 15,
    fontWeight: "600",
    color: brand.muted,
  },
  group: {
    marginHorizontal: 20,
    backgroundColor: brand.white,
    borderRadius: 28,
    overflow: "hidden",
    paddingLeft: 18,
  },
  rowBody: {
    minHeight: 52,
    flexDirection: "row",
    alignItems: "center",
    paddingRight: 14,
    paddingVertical: 14,
  },
  rowDivider: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: "#E3E6EC",
  },
  rowLabel: { flex: 1, fontSize: 18, fontWeight: "600", color: brand.ink },
  pill: {
    backgroundColor: brand.yellow,
    borderRadius: 14,
    paddingHorizontal: 10,
    paddingVertical: 5,
    marginRight: 10,
  },
  pillText: { fontSize: 13, fontWeight: "600", color: brand.ink },
  rowValue: {
    marginRight: 10,
    fontSize: 16,
    fontWeight: "800",
    color: brand.muted,
  },
});
