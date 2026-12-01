import { useRef, useState, type ComponentRef } from "react";
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Chip } from "@/components/chip";
import { Avatar, Badge } from "@/components/claim-ui";
import { Icon } from "@/components/icon";
import { Bubble, Thumb } from "@/components/org-ui";
import { Brand as brand } from "@/constants/theme";
import { THREADS, TINTS } from "@/lib/org-mock";

type Msg = { id: number; mine: boolean; text: string };

export default function OrgChat() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const thread = THREADS.find((t) => t.id === id) ?? THREADS[0];
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null);
  const [text, setText] = useState("");
  const [msgs, setMsgs] = useState<Msg[]>([
    { id: 1, mine: false, text: "Hi, I lost my student ID near the library." },
    { id: 2, mine: true, text: "Hi, what is on the back of the card?" },
    { id: 3, mine: false, text: thread.last },
  ]);
  const send = (t: string) => {
    if (!t.trim()) return;
    setMsgs((m) => [...m, { id: m.length + 1, mine: true, text: t.trim() }]);
    setText("");
  };
  return (
    <KeyboardAvoidingView style={s.screen} behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <View style={{ paddingTop: insets.top + 12, paddingHorizontal: 20 }}>
        <View style={s.header}>
          <Pressable accessibilityRole="button" accessibilityLabel="Go back" onPress={() => router.back()} style={s.back}>
            <Icon name="back" size={22} color={brand.ink} strokeWidth={2} />
          </Pressable>
          <Avatar initials={thread.initials} tint={TINTS[thread.tint]} size={44} />
          <View style={{ flex: 1, marginLeft: 12 }}>
            <Text style={s.name}>{thread.name}</Text>
            <Text style={s.about}>{thread.about}</Text>
          </View>
        </View>
        <View style={s.item}>
          <Thumb tint={1} size={40} />
          <Text style={s.itemTitle}>Student ID card</Text>
          <Pressable accessibilityRole="button" onPress={() => router.push({ pathname: "/org/claims/[id]", params: { id: thread.id } })}>
            <Text style={s.link}>Review claim</Text>
          </Pressable>
        </View>
        <View style={s.assigned}>
          <Text style={s.assignedText}>Handled by <Text style={{ color: brand.ink, fontWeight: "700" }}>Esther M.</Text></Text>
          {thread.unassigned ? <Badge label="Unassigned" tone="yellow" /> : <Text style={s.link}>Reassign</Text>}
        </View>
      </View>
      <ScrollView ref={scroll} contentContainerStyle={s.list} onContentSizeChange={() => scroll.current?.scrollToEnd({ animated: true })}>
        {msgs.map((m) => <Bubble key={m.id} mine={m.mine} text={m.text} />)}
      </ScrollView>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.quick} style={{ flexGrow: 0 }}>
        <Chip label="Pickup hours" onPress={() => send("We are open Monday to Friday, 8 to 4.")} />
        <Chip label="More proof" onPress={() => send("Can you send one more detail about the item?")} />
        <Chip label="Approve claim" selected onPress={() => router.push({ pathname: "/org/claims/[id]", params: { id: thread.id } })} />
      </ScrollView>
      <View style={[s.inputBar, { paddingBottom: insets.bottom + 10 }]}>
        <View style={s.input}>
          <TextInput value={text} onChangeText={setText} placeholder="Reply as Esther" placeholderTextColor={brand.muted} style={s.field} onSubmitEditing={() => send(text)} returnKeyType="send" />
          <Pressable accessibilityRole="button" accessibilityLabel="Send" onPress={() => send(text)} style={s.send}>
            <Icon name="next" size={22} color={brand.ink} strokeWidth={2} />
          </Pressable>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: brand.bg },
  header: { flexDirection: "row", alignItems: "center", gap: 12 },
  back: { width: 48, height: 48, borderRadius: 24, backgroundColor: brand.white, alignItems: "center", justifyContent: "center" },
  name: { fontSize: 17, fontWeight: "700", color: brand.ink },
  about: { fontSize: 12, color: brand.muted },
  item: { flexDirection: "row", alignItems: "center", gap: 12, backgroundColor: brand.white, borderRadius: 22, padding: 10, marginTop: 14 },
  itemTitle: { flex: 1, fontSize: 15, fontWeight: "700", color: brand.ink },
  link: { fontSize: 14, fontWeight: "700", color: brand.ink },
  assigned: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingHorizontal: 6, paddingTop: 10 },
  assignedText: { fontSize: 13, color: brand.muted },
  list: { padding: 20, gap: 10 },
  quick: { paddingHorizontal: 20, gap: 8, paddingBottom: 10 },
  inputBar: { paddingHorizontal: 20 },
  input: { flexDirection: "row", alignItems: "center", height: 60, borderRadius: 30, backgroundColor: brand.white, paddingLeft: 20, paddingRight: 8 },
  field: { flex: 1, fontSize: 16, color: brand.ink },
  send: { width: 44, height: 44, borderRadius: 22, backgroundColor: brand.yellow, alignItems: "center", justifyContent: "center" },
});
