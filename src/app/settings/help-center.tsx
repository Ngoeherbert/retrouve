import { useMemo, useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Icon } from "@/components/icon";
import { Brand as brand } from "@/constants/theme";

const POPULAR = [
  { id: "claim", question: "How do I claim an item?" },
  { id: "location", question: "Is my location shared?" },
  { id: "verified", question: "How do I get verified?" },
  { id: "blur", question: "What gets blurred automatically?" },
];

export default function HelpCenter() {
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q
      ? POPULAR.filter((p) => p.question.toLowerCase().includes(q))
      : POPULAR;
  }, [query]);

  const onArticle = (id: string) => {
    // TODO: open the help article for this question
    void id;
  };
  const onSupport = () => {
    // TODO: open a chat with support
  };

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingTop: insets.top + 12,
          paddingBottom: 24,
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
            Help center
          </Text>
        </View>

        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Search help"
          placeholderTextColor="#98A0AE"
          returnKeyType="search"
          style={styles.search}
        />

        <Text style={styles.section}>Popular</Text>
        <View style={styles.group}>
          {results.map((p, index) => (
            <TouchableOpacity
              key={p.id}
              activeOpacity={0.7}
              accessibilityRole="button"
              onPress={() => onArticle(p.id)}
            >
              <View style={[styles.row, index > 0 && styles.rowDivider]}>
                <Text style={styles.question} numberOfLines={1}>
                  {p.question}
                </Text>
                <Icon
                  name="next"
                  size={20}
                  color={brand.muted}
                  strokeWidth={2}
                />
              </View>
            </TouchableOpacity>
          ))}
          {results.length === 0 ? (
            <View style={styles.noResults}>
              <Text style={styles.noResultsText}>
                No answers found. Try another word or chat with us.
              </Text>
            </View>
          ) : null}
        </View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: insets.bottom + 2 }]}>
        <Text style={styles.stuck}>Still stuck?</Text>
        <TouchableOpacity
          activeOpacity={0.85}
          accessibilityRole="button"
          onPress={onSupport}
          style={styles.cta}
        >
          <Text style={styles.ctaText}>Chat with support</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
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

  search: {
    marginTop: 16,
    marginHorizontal: 20,
    height: 54,
    borderRadius: 27,
    backgroundColor: brand.white,
    paddingHorizontal: 18,
    fontSize: 18,
    color: brand.ink,
  },

  section: {
    marginTop: 20,
    marginBottom: 8,
    marginLeft: 26,
    fontSize: 15,
    fontWeight: "600",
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
  question: { flex: 1, fontSize: 18, fontWeight: "600", color: brand.ink },
  noResults: { paddingVertical: 18, paddingRight: 18 },
  noResultsText: { fontSize: 16, color: brand.muted },

  footer: { paddingHorizontal: 20, paddingTop: 8 },
  stuck: {
    textAlign: "center",
    fontSize: 16,
    color: brand.muted,
    marginBottom: 14,
  },
  cta: {
    height: 54,
    borderRadius: 27,
    backgroundColor: brand.yellow,
    alignItems: "center",
    justifyContent: "center",
  },
  ctaText: { fontSize: 17, fontWeight: "600", color: brand.ink },
});
