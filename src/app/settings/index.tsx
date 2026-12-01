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
import { Brand as brand } from "@/constants/theme";

const DANGER = "#C4392D";
const VERSION = "Retrouve 1.0";

type Item = { label: string; value?: string; onPress?: () => void };

const SECTIONS: { title: string; items: Item[] }[] = [
  {
    title: "Account",
    items: [
      { label: "Edit profile", onPress: () => router.push("/settings/edit-profile") },
      { label: "Password and security", onPress: () => router.push("/settings/password-security") },
      { label: "ID and phone verification", value: "Verified", onPress: () => router.push("/settings/verification") },
    ],
  },
  {
    title: "Preferences",
    items: [
      { label: "Notifications", value: "On", onPress: () => router.push("/settings/notifications") },
      { label: "Theme", value: "System", onPress: () => router.push("/settings/theme") },
      { label: "Language", value: "English", onPress: () => router.push("/settings/language") },
    ],
  },
  {
    title: "About",
    items: [
      { label: "Help center", onPress: () => router.push("/settings/help-center") },
      { label: "Terms and privacy", onPress: () => router.push("/settings/terms-privacy") },
    ],
  },
];

export default function Settings() {
  const insets = useSafeAreaInsets();

  const onSignOut = () => {
    // TODO: sign the user out
    router.replace("/(auth)/sign-in");
  };

  return (
    <View style={styles.screen}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingTop: insets.top + 12,
          paddingBottom: insets.bottom + 40,
        }}
      >
        <View style={styles.header}>
          <TouchableOpacity
            activeOpacity={0.85}
            accessibilityRole="button"
            accessibilityLabel="Go back"
            onPress={() =>
              router.canGoBack() ? router.back() : router.replace("/(tabs)")
            }
            style={styles.back}
          >
            <Icon name="back" size={22} color={brand.ink} strokeWidth={2} />
          </TouchableOpacity>
          <Text style={styles.headerTitle} pointerEvents="none">
            Settings
          </Text>
        </View>

        {SECTIONS.map((section) => (
          <View key={section.title}>
            <Text style={styles.section}>{section.title}</Text>
            <View style={styles.group}>
              {section.items.map((item, index) => (
                <TouchableOpacity
                  key={item.label}
                  activeOpacity={0.7}
                  accessibilityRole="button"
                  onPress={item.onPress}
                >
                  <View style={[styles.row, index > 0 && styles.rowDivider]}>
                    <Text style={styles.label} numberOfLines={1}>
                      {item.label}
                    </Text>
                    {item.value ? (
                      <Text style={styles.value}>{item.value}</Text>
                    ) : null}
                    <Icon
                      name="next"
                      size={20}
                      color={brand.muted}
                      strokeWidth={2}
                    />
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        ))}

        <TouchableOpacity
          activeOpacity={0.7}
          accessibilityRole="button"
          onPress={onSignOut}
          style={styles.signOut}
        >
          <Text style={styles.signOutText}>Sign out</Text>
        </TouchableOpacity>
        <Text style={styles.version}>{VERSION}</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: brand.bg },

  header: {
    paddingHorizontal: 20,
    height: 48,
    flexDirection: "row",
    alignItems: "center",
  },
  back: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: brand.white,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  headerTitle: {
    position: "absolute",
    left: 0,
    right: 0,
    textAlign: "center",
    fontSize: 20,
    fontWeight: "800",
    color: brand.ink,
  },

  section: {
    marginTop: 20,
    marginBottom: 8,
    marginLeft: 26,
    fontSize: 15,
    fontWeight: "800",
    color: brand.muted,
  },
  group: {
    marginHorizontal: 20,
    backgroundColor: brand.white,
    borderRadius: 32,
    overflow: "hidden",
    paddingLeft: 18,
  },
  row: {
    minHeight: 51,
    flexDirection: "row",
    alignItems: "center",
    paddingRight: 14,
    paddingVertical: 14,
  },
  rowDivider: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: "#E3E6EC",
  },
  label: { flex: 1, fontSize: 18, fontWeight: "600", color: brand.ink },
  value: {
    marginRight: 10,
    fontSize: 16,
    fontWeight: "600",
    color: brand.muted,
  },

  signOut: { marginTop: 26, alignItems: "center", paddingVertical: 6 },
  signOutText: { fontSize: 19, fontWeight: "600", color: DANGER },
  version: {
    marginTop: 8,
    textAlign: "center",
    fontSize: 14,
    color: brand.muted,
  },
});
