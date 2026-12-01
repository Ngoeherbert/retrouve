import { useState } from "react";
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

const DANGER = "#C4392D";
const DANGER_BG = "#FBE3DF";
const CONFIRM_WORD = "DELETE";

const CONSEQUENCES = [
  "Your reports are removed",
  "Your messages are deleted",
  "Your ratings are removed",
];

export default function DeleteAccount() {
  const insets = useSafeAreaInsets();
  const [text, setText] = useState("");

  const confirmed = text.trim() === CONFIRM_WORD;

  const onDelete = () => {
    if (!confirmed) return;
    // TODO: call your API to delete the account, then sign the user out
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
            Delete account
          </Text>
        </View>

        <View style={styles.intro}>
          <Text style={styles.title}>Delete your account?</Text>
          <Text style={styles.subtitle}>
            This cannot be undone. Here is what happens:
          </Text>
        </View>

        <View style={styles.group}>
          {CONSEQUENCES.map((c, index) => (
            <View key={c} style={[styles.row, index > 0 && styles.rowDivider]}>
              <Text style={styles.rowText}>{c}</Text>
            </View>
          ))}
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Type {CONFIRM_WORD} to confirm</Text>
          <TextInput
            value={text}
            onChangeText={setText}
            placeholder={CONFIRM_WORD}
            placeholderTextColor="#98A0AE"
            autoCapitalize="characters"
            autoCorrect={false}
            style={styles.input}
          />
        </View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: insets.bottom + 2 }]}>
        <TouchableOpacity
          activeOpacity={0.85}
          accessibilityRole="button"
          accessibilityState={{ disabled: !confirmed }}
          onPress={onDelete}
          style={[styles.deleteBtn, !confirmed && styles.deleteDisabled]}
        >
          <Text style={styles.deleteText}>Delete my account</Text>
        </TouchableOpacity>
        <TouchableOpacity
          activeOpacity={0.85}
          accessibilityRole="button"
          onPress={() =>
            router.canGoBack() ? router.back() : router.replace("/(tabs)")
          }
          style={styles.keepBtn}
        >
          <Text style={styles.keepText}>Keep my account</Text>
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

  intro: { marginTop: 24, paddingHorizontal: 20 },
  title: {
    fontSize: 34,
    fontWeight: "800",
    color: brand.ink,
    letterSpacing: -0.7,
  },
  subtitle: { marginTop: 6, fontSize: 17, color: brand.muted },

  group: {
    marginTop: 16,
    marginHorizontal: 20,
    backgroundColor: brand.white,
    borderRadius: 32,
    overflow: "hidden",
    paddingLeft: 18,
  },
  row: {
    minHeight: 49,
    justifyContent: "center",
    paddingRight: 18,
    paddingVertical: 13,
  },
  rowDivider: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: "#E3E6EC",
  },
  rowText: { fontSize: 18, fontWeight: "600", color: brand.ink },

  field: { marginTop: 18, paddingHorizontal: 20 },
  label: { fontSize: 15, fontWeight: "600", color: brand.ink },
  input: {
    marginTop: 8,
    height: 56,
    borderRadius: 28,
    backgroundColor: brand.white,
    paddingHorizontal: 18,
    fontSize: 18,
    color: brand.ink,
  },

  footer: { paddingHorizontal: 20, paddingTop: 8, gap: 12 },
  deleteBtn: {
    height: 54,
    borderRadius: 27,
    backgroundColor: DANGER_BG,
    alignItems: "center",
    justifyContent: "center",
  },
  deleteDisabled: { opacity: 0.6 },
  deleteText: { fontSize: 17, fontWeight: "800", color: DANGER },
  keepBtn: {
    height: 54,
    borderRadius: 27,
    backgroundColor: brand.white,
    alignItems: "center",
    justifyContent: "center",
  },
  keepText: { fontSize: 17, fontWeight: "800", color: brand.ink },
});
