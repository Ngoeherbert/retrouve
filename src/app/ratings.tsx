import { useState } from "react";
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
import { RateSheet } from "@/components/rate-sheet";
import { Stars } from "@/components/rating-ui";
import { Brand as brand } from "@/constants/theme";

const SUMMARY = { average: 4.9, count: 12 };

const PENDING = {
  name: "Daniel T.",
  initials: "DT",
  note: "Wallet, today",
  itemNote: "For: Black leather wallet, returned today",
};

const REVIEWS = [
  {
    id: "r1",
    name: "Daniel T.",
    initials: "DT",
    tint: brand.yellow,
    rating: 5,
    text: "Honest and easy to reach.",
  },
  {
    id: "r2",
    name: "Paul K.",
    initials: "PK",
    tint: "#D6E5D9",
    rating: 5,
    text: "Quick reply and a safe meetup.",
  },
];

export default function Ratings() {
  const insets = useSafeAreaInsets();
  const [rateOpen, setRateOpen] = useState(false);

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
            Ratings and reviews
          </Text>
        </View>

        <View style={styles.summary}>
          <Text style={styles.average}>{SUMMARY.average.toFixed(1)}</Text>
          <Stars value={SUMMARY.average} size={18} gap={2} />
          <Text style={styles.count}>{SUMMARY.count} ratings</Text>
        </View>

        <Text style={styles.section}>Waiting for your rating</Text>
        <TouchableOpacity
          activeOpacity={0.85}
          accessibilityRole="button"
          onPress={() => setRateOpen(true)}
          style={styles.pending}
        >
          <Text style={styles.pendingTitle}>Rate {PENDING.name}</Text>
          <Text style={styles.pendingNote}>{PENDING.note}</Text>
          <Icon name="next" size={20} color={brand.muted} strokeWidth={2} />
        </TouchableOpacity>

        <Text style={styles.section}>What people said</Text>
        <View style={styles.reviews}>
          {REVIEWS.map((r) => (
            <View key={r.id} style={styles.review}>
              <View style={styles.reviewTop}>
                <View style={[styles.avatar, { backgroundColor: r.tint }]}>
                  <Text style={styles.avatarText}>{r.initials}</Text>
                </View>
                <View style={styles.reviewWho}>
                  <Text style={styles.reviewName}>{r.name}</Text>
                  <Stars value={r.rating} size={14} gap={1} />
                </View>
              </View>
              <Text style={styles.reviewText}>{r.text}</Text>
            </View>
          ))}
        </View>
      </ScrollView>

      <RateSheet
        visible={rateOpen}
        onClose={() => setRateOpen(false)}
        name={PENDING.name}
        initials={PENDING.initials}
        itemNote={PENDING.itemNote}
        onSubmit={() => {
          // TODO: send the rating to your API
          setRateOpen(false);
        }}
      />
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
    fontWeight: "600",
    color: brand.ink,
  },

  summary: {
    marginTop: 16,
    marginHorizontal: 20,
    height: 122,
    borderRadius: 32,
    backgroundColor: brand.white,
    alignItems: "center",
    justifyContent: "center",
  },
  average: {
    fontSize: 52,
    fontWeight: "800",
    color: brand.ink,
    letterSpacing: -1,
    lineHeight: 58,
  },
  count: { marginTop: 4, fontSize: 16, color: brand.muted },

  section: {
    marginTop: 20,
    marginBottom: 10,
    marginLeft: 26,
    fontSize: 15,
    fontWeight: "600",
    color: brand.muted,
  },

  pending: {
    marginHorizontal: 20,
    height: 54,
    borderRadius: 27,
    backgroundColor: brand.white,
    flexDirection: "row",
    alignItems: "center",
    paddingLeft: 18,
    paddingRight: 14,
  },
  pendingTitle: { flex: 1, fontSize: 18, fontWeight: "600", color: brand.ink },
  pendingNote: {
    marginRight: 10,
    fontSize: 16,
    fontWeight: "600",
    color: brand.muted,
  },

  reviews: { paddingHorizontal: 20, gap: 10 },
  review: { backgroundColor: brand.white, borderRadius: 28, padding: 14 },
  reviewTop: { flexDirection: "row", alignItems: "center" },
  avatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: { fontSize: 15, fontWeight: "800", color: brand.ink },
  reviewWho: { marginLeft: 12, gap: 3 },
  reviewName: { fontSize: 17, fontWeight: "600", color: brand.ink },
  reviewText: { marginTop: 12, fontSize: 17, fontWeight: "600", color: brand.ink },
});
