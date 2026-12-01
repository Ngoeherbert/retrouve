// Claimant proof form. "Send claim" -> claim sent.
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Button } from "@/components/button";
import { Icon } from "@/components/icon";
import { Brand as brand } from "@/constants/theme";

const STEP = 2;
const TOTAL_STEPS = 3;

const CLAIMED_ITEM = { title: "Black leather wallet", kind: "Found" };

export default function ClaimProof() {
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const claimId = id ?? "m1";

  const [inside, setInside] = useState("");
  const [marks, setMarks] = useState("");
  const [lostAt, setLostAt] = useState("");

  const onAddPhoto = () => {
    // TODO: open the image picker (expo-image-picker)
  };

  const onSend = () =>
    router.replace({ pathname: "/claim/[id]/sent", params: { id: claimId } });

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          flexGrow: 1,
          paddingTop: insets.top + 12,
          paddingBottom: Math.max(insets.bottom, 20) + 4,
        }}
      >
        <View style={styles.header}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Go back"
            onPress={() =>
              router.canGoBack() ? router.back() : router.replace("/(tabs)")
            }
            hitSlop={8}
            className="w-12 h-12 rounded-full bg-white items-center justify-center"
            style={({ pressed }) => pressed && styles.pressed}
          >
            <Icon name="back" size={22} color={brand.ink} strokeWidth={2} />
          </Pressable>
          <Text style={styles.step}>
            Step {STEP} of {TOTAL_STEPS}
          </Text>
        </View>

        <Text style={styles.title}>Prove it is yours</Text>

        <View style={styles.content}>
          <Text style={styles.subtitle}>
            Answers go only to the finder. A good answer gets your item back
            faster.
          </Text>

          <View style={styles.itemCard}>
            <View style={styles.thumb}>
              <Icon name="wallet" size={22} color={brand.muted} />
            </View>
            <Text style={styles.itemTitle} numberOfLines={1}>
              {CLAIMED_ITEM.title}
            </Text>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{CLAIMED_ITEM.kind}</Text>
            </View>
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>What is inside?</Text>
            <TextInput
              value={inside}
              onChangeText={setInside}
              placeholder="One bank card, student ID"
              placeholderTextColor={brand.muted}
              style={styles.input}
              returnKeyType="next"
            />
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>Any marks or details?</Text>
            <TextInput
              value={marks}
              onChangeText={setMarks}
              placeholder="Small tear near the zip"
              placeholderTextColor={brand.muted}
              style={styles.input}
              returnKeyType="next"
            />
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>When did you lose it?</Text>
            <TextInput
              value={lostAt}
              onChangeText={setLostAt}
              placeholder="Today, around 9 am"
              placeholderTextColor={brand.muted}
              style={styles.input}
              returnKeyType="done"
            />
          </View>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Add a photo or receipt"
            onPress={onAddPhoto}
            className="h-[112px] rounded-[20px] border-[1.5px] border-dashed border-[#B9BCC9] items-center justify-center"
            style={({ pressed }) => pressed && styles.pressed}
          >
            <Icon name="camera" size={22} color={brand.ink} />
            <Text className="mt-2 text-sm font-bold" style={{ color: brand.ink }}>
              Add a photo or receipt
            </Text>
          </Pressable>
        </View>
      </ScrollView>

      <View
        style={[styles.footer, { paddingBottom: Math.max(insets.bottom - 4, 16) }]}
      >
        <Button label="Send claim" tone="yellow" onPress={onSend} />
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: brand.bg },
  pressed: { opacity: 0.85 },
  header: {
    paddingHorizontal: 20,
    height: 48,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  step: { fontSize: 15, fontWeight: "600", color: brand.muted },
  title: {
    marginTop: 22,
    marginBottom: 16,
    paddingHorizontal: 20,
    fontSize: 30,
    fontWeight: "800",
    color: brand.ink,
    letterSpacing: -0.5,
  },
  content: { paddingHorizontal: 20, gap: 14, flex: 1 },
  subtitle: { fontSize: 16, lineHeight: 22, color: brand.muted, marginTop: -4 },
  itemCard: {
    height: 64,
    borderRadius: 20,
    backgroundColor: brand.white,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
  },
  thumb: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: "#D5DFEC",
    alignItems: "center",
    justifyContent: "center",
  },
  itemTitle: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
    fontWeight: "600",
    color: brand.ink,
  },
  badge: {
    backgroundColor: brand.ink,
    borderRadius: 14,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  badgeText: { fontSize: 12, fontWeight: "600", color: brand.white },
  field: { gap: 8 },
  label: { fontSize: 14, fontWeight: "800", color: brand.ink },
  input: {
    height: 56,
    borderRadius: 20,
    backgroundColor: brand.white,
    paddingHorizontal: 18,
    fontSize: 17,
    color: brand.ink,
  },
  footer: { paddingHorizontal: 20, paddingTop: 12 },
});
