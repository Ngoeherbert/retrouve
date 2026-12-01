import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Icon } from "@/components/icon";
import { Brand as brand } from "@/constants/theme";

type Doc = "terms" | "privacy" | "guidelines";

const LAST_UPDATED = "November 2026";

const DOCS: Record<Doc, { title: string; sections: { heading: string; body: string }[] }> = {
  terms: {
    title: "Terms of service",
    sections: [
      {
        heading: "Using Retrouve",
        body: "Retrouve helps people get lost things back. Post only items you lost or found, and only your own information.",
      },
      {
        heading: "Your account",
        body: "Keep your login private. You are responsible for what happens under your account.",
      },
      {
        heading: "Posts and claims",
        body: "Every claim is reviewed by the finder or the organization holding the item. Answer honestly and do not claim items that are not yours.",
      },
      {
        heading: "Handover and safety",
        body: "Hand items over in person with the handover code. Meet in a public place. Never send money to claim or return an item.",
      },
      {
        heading: "Removing content and accounts",
        body: "We remove posts that are scams, misleading or unsafe, and may suspend accounts that break these terms.",
      },
      {
        heading: "Changes",
        body: "If we change these terms in a way that matters, we tell you in the app first.",
      },
    ],
  },
  privacy: {
    title: "Privacy policy",
    sections: [
      {
        heading: "What we collect",
        body: "Your name, contact details, the items you post, your messages and your approximate location. If you verify, a photo of your ID.",
      },
      {
        heading: "How we use it",
        body: "To show nearby items, match lost and found reports, let you message each other and keep the community safe.",
      },
      {
        heading: "What others can see",
        body: "Your name or initials, your verified badge and your posts. Exact locations and private notes stay hidden.",
      },
      {
        heading: "Your choices",
        body: "You can hide your name, turn off location, download your data or delete your account in Settings.",
      },
      {
        heading: "How long we keep it",
        body: "Closed reports are kept for a short time, then removed. ID photos are deleted after review.",
      },
      {
        heading: "Contact us",
        body: "Write to support from the Help center and we will reply within two working days.",
      },
    ],
  },
  guidelines: {
    title: "Community guidelines",
    sections: [
      {
        heading: "Be honest",
        body: "Post real items with real details. Do not post fake reports or claim items that are not yours.",
      },
      {
        heading: "Keep it safe",
        body: "Meet in public places and bring a friend if you can. Never share your home address.",
      },
      {
        heading: "Respect people",
        body: "No harassment, threats or hate. Everyone here is trying to help or get help.",
      },
      {
        heading: "No money requests",
        body: "Nobody should ask you to pay to claim or return an item. Report anyone who does.",
      },
      {
        heading: "Report problems",
        body: "Use Report on any post, message or person. Our team reviews every report.",
      },
    ],
  },
};

// Open with /settings/terms-privacy/terms | privacy | guidelines. Defaults to terms.
export default function LegalDoc() {
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams<{ doc?: string }>();
  const key: Doc = params.doc && params.doc in DOCS ? (params.doc as Doc) : "terms";
  const doc = DOCS[key];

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
            {doc.title}
          </Text>
        </View>

        <Text style={styles.updated}>Last updated {LAST_UPDATED}</Text>

        <View style={styles.body}>
          {doc.sections.map((s) => (
            <View key={s.heading} style={styles.section}>
              <Text style={styles.heading}>{s.heading}</Text>
              <Text style={styles.text}>{s.body}</Text>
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

  updated: { marginTop: 16, marginHorizontal: 20, fontSize: 15, color: brand.muted },

  body: { marginTop: 22, paddingHorizontal: 20 },
  section: { marginBottom: 20 },
  heading: { fontSize: 22, fontWeight: "600", color: brand.ink },
  text: { marginTop: 6, fontSize: 18, lineHeight: 22, color: "#2E323B" },
});
