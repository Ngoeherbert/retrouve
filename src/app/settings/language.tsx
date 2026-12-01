import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Icon } from "@/components/icon";
import { Brand as brand } from "@/constants/theme";

type Lang = "en" | "fr";

const LANGUAGES: { key: Lang; label: string }[] = [
  { key: "en", label: "English" },
  { key: "fr", label: "Français" },
];

export default function Language() {
  const insets = useSafeAreaInsets();
  const [lang, setLang] = useState<Lang>("en");

  const choose = (next: Lang) => {
    setLang(next);
    // TODO: persist the language and update the app locale
  };

  return (
    <View style={styles.screen}>
      <View style={{ paddingTop: insets.top + 12 }}>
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
            Language
          </Text>
        </View>

        <View style={styles.options}>
          {LANGUAGES.map((l) => {
            const selected = l.key === lang;
            return (
              <TouchableOpacity
                key={l.key}
                activeOpacity={0.85}
                accessibilityRole="radio"
                accessibilityState={{ selected }}
                onPress={() => choose(l.key)}
                style={[styles.option, selected && styles.optionSelected]}
              >
                <View style={styles.radio}>
                  {selected ? <View style={styles.radioDot} /> : null}
                </View>
                <Text style={styles.optionText}>{l.label}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <Text style={styles.note}>
          Item titles you post stay in the language you write them.
        </Text>
      </View>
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

  options: { marginTop: 10, paddingHorizontal: 20, gap: 10 },
  option: {
    height: 56,
    borderRadius: 28,
    backgroundColor: brand.white,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 18,
    borderWidth: 2,
    borderColor: "transparent",
  },
  optionSelected: { borderColor: brand.ink },
  radio: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: brand.ink,
    alignItems: "center",
    justifyContent: "center",
  },
  radioDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: brand.ink,
  },
  optionText: {
    marginLeft: 16,
    fontSize: 18,
    fontWeight: "600",
    color: brand.ink,
  },

  note: {
    marginTop: 14,
    marginHorizontal: 26,
    fontSize: 15,
    color: brand.muted,
  },
});
