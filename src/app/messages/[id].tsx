import { useEffect, useRef, useState } from "react";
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

import { Icon } from "@/components/icon";
import { Brand as brand } from "@/constants/theme";

type Message =
  | { id: string; kind: "in" | "out"; text: string }
  | { id: string; kind: "event"; text: string };

const CONTACT = {
  name: "Daniel T.",
  initials: "DT",
  status: "Verified, replies fast",
};

const ITEM = { id: "m1", title: "Black leather wallet", kind: "Found" };

const INITIAL: Message[] = [
  {
    id: "1",
    kind: "in",
    text: "Hi, I think this is my wallet. I lost it near the fruit stalls.",
  },
  { id: "2", kind: "out", text: "Hi! Can you describe the cards inside?" },
  { id: "3", kind: "in", text: "One GT bank card and my student ID." },
  { id: "4", kind: "event", text: "Claim sent" },
  { id: "5", kind: "out", text: "That matches. Let me check with the desk." },
];

export default function Chat() {
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  void id; // TODO: load the thread for this id

  const [messages, setMessages] = useState<Message[]>(INITIAL);
  const [draft, setDraft] = useState("");
  const scrollRef = useRef<React.ComponentRef<typeof ScrollView>>(null);

  useEffect(() => {
    scrollRef.current?.scrollToEnd({ animated: true });
  }, [messages.length]);

  const send = () => {
    const text = draft.trim();
    if (!text) return;
    setMessages((prev) => [
      ...prev,
      { id: String(Date.now()), kind: "out", text },
    ]);
    setDraft("");
  };

  const onAttach = () => {
    // TODO: attach a photo
  };

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={{ paddingTop: insets.top + 12 }}>
        <View style={styles.header}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Go back"
            onPress={() =>
              router.canGoBack() ? router.back() : router.replace("/(tabs)")
            }
            hitSlop={8}
            style={({ pressed }) => [styles.back, pressed && styles.pressed]}
          >
            <Icon name="back" size={22} color={brand.ink} strokeWidth={2} />
          </Pressable>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{CONTACT.initials}</Text>
          </View>
          <View style={styles.contact}>
            <Text style={styles.contactName} numberOfLines={1}>
              {CONTACT.name}
            </Text>
            <Text style={styles.contactStatus} numberOfLines={1}>
              {CONTACT.status}
            </Text>
          </View>
        </View>

        <Pressable
          accessibilityRole="button"
          onPress={() =>
            router.push({ pathname: "/item/[id]", params: { id: ITEM.id } })
          }
          className="mt-3.5 mx-5 h-16 rounded-[20px] bg-white flex-row items-center pl-2.5 pr-5"
          style={({ pressed }) => pressed && styles.pressed}
        >
          <View style={styles.thumb}>
            <Icon name="wallet" size={22} color={brand.muted} />
          </View>
          <View style={styles.itemBody}>
            <Text style={styles.itemTitle} numberOfLines={1}>
              {ITEM.title}
            </Text>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{ITEM.kind}</Text>
            </View>
          </View>
          <Text style={styles.view}>View</Text>
        </Pressable>
      </View>

      <ScrollView
        ref={scrollRef}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{
          paddingHorizontal: 20,
          paddingTop: 14,
          paddingBottom: 24,
        }}
      >
        <Text style={styles.safety}>
          Meet in a public place. Never send money.
        </Text>

        {messages.map((m) => {
          if (m.kind === "event") {
            return (
              <View key={m.id} style={styles.eventWrap}>
                <View style={styles.eventPill}>
                  <Text style={styles.eventText}>{m.text}</Text>
                </View>
              </View>
            );
          }
          const out = m.kind === "out";
          return (
            <View
              key={m.id}
              style={[styles.bubbleRow, out ? styles.rowOut : styles.rowIn]}
            >
              <View
                style={[
                  styles.bubble,
                  out ? styles.bubbleOut : styles.bubbleIn,
                ]}
              >
                <Text
                  style={[
                    styles.bubbleText,
                    { color: out ? brand.white : brand.ink },
                  ]}
                >
                  {m.text}
                </Text>
              </View>
            </View>
          );
        })}
      </ScrollView>

      <View
        style={[
          styles.composerWrap,
          { paddingBottom: Math.max(insets.bottom, 16) + 2 },
        ]}
      >
        <View style={styles.composer}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Attach"
            onPress={onAttach}
            hitSlop={8}
            style={styles.plus}
          >
            <Icon name="add" size={22} color={brand.muted} strokeWidth={2} />
          </Pressable>
          <TextInput
            value={draft}
            onChangeText={setDraft}
            placeholder="Message"
            placeholderTextColor="#98A0AE"
            style={styles.input}
            returnKeyType="send"
            onSubmitEditing={send}
          />
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Send"
            onPress={send}
            hitSlop={6}
            style={({ pressed }) => [pressed && styles.pressed]}
          >
            <View style={styles.sendCircle}>
              <Icon name="next" size={22} color={brand.ink} strokeWidth={2} />
            </View>
          </Pressable>
        </View>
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
  },
  back: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: brand.white,
    alignItems: "center",
    justifyContent: "center",
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: brand.yellow,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 16,
  },
  avatarText: { fontSize: 16, fontWeight: "600", color: brand.ink },
  contact: { flex: 1, marginLeft: 12, minWidth: 0 },
  contactName: { fontSize: 18, fontWeight: "600", color: brand.ink },
  contactStatus: { marginTop: 2, fontSize: 14, color: brand.muted },

  thumb: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: "#D5DFEC",
    alignItems: "center",
    justifyContent: "center",
  },
  itemBody: { flex: 1, marginLeft: 12, minWidth: 0 },
  itemTitle: { fontSize: 16, fontWeight: "600", color: brand.ink },
  badge: {
    alignSelf: "flex-start",
    marginTop: 4,
    backgroundColor: brand.ink,
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  badgeText: { fontSize: 12, fontWeight: "600", color: brand.white },
  view: { fontSize: 15, fontWeight: "600", color: brand.ink },

  safety: {
    textAlign: "center",
    fontSize: 13,
    color: brand.muted,
    marginBottom: 14,
  },

  bubbleRow: { marginBottom: 10, flexDirection: "row" },
  rowIn: { justifyContent: "flex-start" },
  rowOut: { justifyContent: "flex-end" },
  bubble: {
    maxWidth: "76%",
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderRadius: 28,
  },
  bubbleIn: { backgroundColor: brand.white, borderBottomLeftRadius: 6 },
  bubbleOut: { backgroundColor: brand.ink, borderBottomRightRadius: 6 },
  bubbleText: { fontSize: 17, lineHeight: 22 },

  eventWrap: { alignItems: "center", marginVertical: 2, marginBottom: 10 },
  eventPill: {
    backgroundColor: brand.yellow,
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 5,
  },
  eventText: { fontSize: 13, fontWeight: "600", color: brand.ink },

  composerWrap: { paddingHorizontal: 20, paddingTop: 8 },
  composer: {
    height: 60,
    borderRadius: 30,
    backgroundColor: "rgba(255, 255, 255, 0.95)",
    flexDirection: "row",
    alignItems: "center",
    paddingLeft: 18,
    paddingRight: 8,
    shadowColor: "#6E7A99",
    shadowOpacity: 0.18,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
  },
  plus: { width: 30, alignItems: "center", justifyContent: "center" },
  input: { flex: 1, marginLeft: 12, fontSize: 17, color: brand.ink },
  sendCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: brand.yellow,
    alignItems: "center",
    justifyContent: "center",
  },
});
