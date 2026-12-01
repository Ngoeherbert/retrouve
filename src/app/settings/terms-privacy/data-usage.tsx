import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Icon } from "@/components/icon";
import { Brand as brand } from "@/constants/theme";

const ITEMS = [
  {
    title: "Location",
    used: "Showing nearby items. Lost posts show only an approximate area.",
    never: "Selling or sharing your position.",
  },
  {
    title: "Photos",
    used: "Matching items. Faces, names and ID numbers are blurred before posting.",
    never: "Showing private details to others.",
  },
  {
    title: "ID photo",
    used: "Verifying you for the badge. Deleted after review.",
    never: "Any other purpose.",
  },
  {
    title: "Messages",
    used: "Delivering chats and spotting scams.",
    never: "Advertising.",
  },
  {
    title: "Matching",
    used: "Comparing photos, places and details to suggest matches.",
    never: "Making decisions without you. You always choose.",
  },
];

export default function DataUsage() {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.screen}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingTop: insets.top + 12, paddingBottom: insets.bottom + 40 }}
      >
        <View style={styles.header}>
          <TouchableOpacity
            activeOpacity={0.85}
            accessibilityRole="button"
            accessibilityLabel="Go back"
            onPress={() => (router.canGoBack() ? router.back() : router.replace("/(tabs)"))}
            style={styles.back}
          >
            <Icon name="back" size={22} color={brand.ink} strokeWidth={2} />
          </TouchableOpacity>
          <Text style={styles.headerTitle} pointerEvents="none">
            How we use your data
          </Text>
        </View>

        <Text style={styles.subtitle}>What we use, why, and what we never do.</Text>

        <View style={styles.list}>
          {ITEMS.map((item) => (
            <View key={item.title} style={styles.card}>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.line}>
                <Text style={styles.lead}>Used for: </Text>
                {item.used}
              </Text>
              <Text style={[styles.line, styles.muted]}>
                <Text style={styles.lead}>Never used for: </Text>
                {item.never}
              </Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: brand.bg },

  header: { paddingHorizontal: 20, height: 48, flexDirection: "row", alignItems: "center" },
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
    fontWeight: "600",
    color: brand.ink,
  },

  subtitle: { marginTop: 16, marginHorizontal: 20, fontSize: 18, color: brand.muted },

  list: { marginTop: 16, paddingHorizontal: 20, gap: 12 },
  card: {
    backgroundColor: brand.white,
    borderRadius: 28,
    paddingHorizontal: 18,
    paddingTop: 16,
    paddingBottom: 16,
  },
  cardTitle: { fontSize: 21, fontWeight: "600", color: brand.ink },
  line: { marginTop: 6, fontSize: 18, lineHeight: 20, color: brand.ink },
  lead: { fontWeight: "600", color: brand.ink },
  muted: { color: brand.muted },
});
