import { useState } from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { RateSheet } from "@/components/rate-sheet";
import { Stars, VerifiedBadge } from "@/components/rating-ui";
import { Brand as brand } from "@/constants/theme";

const USER = {
  name: "Daniel T.",
  firstName: "Daniel",
  initials: "DT",
  meta: "Buea, member since 2025",
  verified: "Phone and ID verified",
  average: 4.9,
  count: 12,
  // share of ratings per star, 5 -> 1
  distribution: [0.88, 0.12, 0, 0, 0],
};

const REVIEWS = [
  { id: "r1", name: "Amina M.", initials: "AM", tint: "#E6DAEE", rating: 5, time: "2d", text: "Returned my wallet the same day. Very kind." },
  { id: "r2", name: "Paul K.", initials: "PK", tint: "#D6E5D9", rating: 5, time: "1w", text: "Quick replies and a safe meetup." },
];

export default function PublicProfile() {
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  void id; // TODO: load the profile for this id

  const [rateOpen, setRateOpen] = useState(false);

  const onSeeAll = () => {
    // TODO: open all reviews
  };
  const onMessage = () => {
    // TODO: open (or create) the chat with this user
    router.push({ pathname: "/messages/[id]", params: { id } as never });
  };

  return (
    <View style={styles.screen}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingTop: insets.top + 12, paddingBottom: insets.bottom + 130 }}
      >
        <View style={styles.hero}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{USER.initials}</Text>
          </View>
          <View style={styles.nameRow}>
            <Text style={styles.name}>{USER.name}</Text>
            <VerifiedBadge size={26} />
          </View>
          <Text style={styles.meta}>{USER.meta}</Text>
          <Text style={styles.verified}>{USER.verified}</Text>
        </View>

        <View style={styles.ratingCard}>
          <View style={styles.ratingLeft}>
            <Text style={styles.average}>{USER.average.toFixed(1)}</Text>
            <Stars value={USER.average} size={18} gap={2} />
            <Text style={styles.count}>{USER.count} ratings</Text>
          </View>
          <View style={styles.bars}>
            {USER.distribution.map((share, i) => (
              <View key={i} style={styles.barRow}>
                <Text style={styles.barLabel}>{5 - i}</Text>
                <View style={styles.track}>
                  {share > 0 ? <View style={[styles.fill, { width: `${share * 100}%` }]} /> : null}
                </View>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.reviewsHeader}>
          <Text style={styles.reviewsTitle}>Reviews</Text>
          <TouchableOpacity activeOpacity={0.7} onPress={onSeeAll}>
            <Text style={styles.seeAll}>See all</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.reviews}>
          {REVIEWS.map((r) => (
            <View key={r.id} style={styles.review}>
              <View style={styles.reviewTop}>
                <View style={[styles.reviewAvatar, { backgroundColor: r.tint }]}>
                  <Text style={styles.reviewAvatarText}>{r.initials}</Text>
                </View>
                <View style={styles.reviewWho}>
                  <Text style={styles.reviewName}>{r.name}</Text>
                  <Stars value={r.rating} size={14} gap={1} />
                </View>
                <Text style={styles.reviewTime}>{r.time}</Text>
              </View>
              <Text style={styles.reviewText}>{r.text}</Text>
            </View>
          ))}
        </View>
      </ScrollView>

      <View style={[styles.bar, { paddingBottom: Math.max(insets.bottom - 8, 16) }]}>
        <TouchableOpacity
          activeOpacity={0.85}
          accessibilityRole="button"
          onPress={onMessage}
          style={[styles.barBtn, styles.messageBtn]}
        >
          <Text style={styles.barText}>Message</Text>
        </TouchableOpacity>
        <TouchableOpacity
          activeOpacity={0.85}
          accessibilityRole="button"
          onPress={() => setRateOpen(true)}
          style={[styles.barBtn, styles.rateBtn]}
        >
          <Text style={styles.barText}>Rate {USER.firstName}</Text>
        </TouchableOpacity>
      </View>

      <RateSheet
        visible={rateOpen}
        onClose={() => setRateOpen(false)}
        name={USER.name}
        initials={USER.initials}
        itemNote="For: Black leather wallet, returned today"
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
    justifyContent: "space-between",
  },
  hero: { alignItems: "center", marginTop: 20 },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: brand.yellow,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: { fontSize: 34, fontWeight: "800", color: brand.ink },
  nameRow: { marginTop: 16, flexDirection: "row", alignItems: "center", gap: 8 },
  name: { fontSize: 28, fontWeight: "800", color: brand.ink, letterSpacing: -0.5 },
  meta: { marginTop: 6, fontSize: 16, color: brand.muted },
  verified: { marginTop: 6, fontSize: 14, fontWeight: "600", color: brand.ink },

  ratingCard: {
    marginTop: 18,
    marginHorizontal: 20,
    height: 132,
    borderRadius: 32,
    backgroundColor: brand.white,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  ratingLeft: { width: 112, alignItems: "center" },
  average: { fontSize: 52, fontWeight: "800", color: brand.ink, letterSpacing: -1, lineHeight: 58 },
  count: { marginTop: 4, fontSize: 14, color: brand.muted },
  bars: { flex: 1, marginLeft: 22, gap: 9 },
  barRow: { flexDirection: "row", alignItems: "center" },
  barLabel: { width: 20, fontSize: 14, color: brand.ink },
  track: {
    flex: 1,
    height: 7,
    borderRadius: 4,
    backgroundColor: "#E6E8EE",
    overflow: "hidden",
  },
  fill: { height: 7, borderRadius: 4, backgroundColor: brand.ink },

  reviewsHeader: {
    marginTop: 20,
    paddingHorizontal: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  reviewsTitle: { fontSize: 22, fontWeight: "600", color: brand.ink },
  seeAll: { fontSize: 16, fontWeight: "600", color: brand.muted },

  reviews: { marginTop: 12, paddingHorizontal: 20, gap: 10 },
  review: { backgroundColor: brand.white, borderRadius: 28, padding: 14 },
  reviewTop: { flexDirection: "row", alignItems: "center" },
  reviewAvatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: "center",
    justifyContent: "center",
  },
  reviewAvatarText: { fontSize: 15, fontWeight: "800", color: brand.ink },
  reviewWho: { flex: 1, marginLeft: 12, gap: 3 },
  reviewName: { fontSize: 17, fontWeight: "600", color: brand.ink },
  reviewTime: { fontSize: 14, color: brand.muted },
  reviewText: { marginTop: 12, fontSize: 17, fontWeight: "600", color: brand.ink },

  bar: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: "row",
    gap: 12,
    paddingHorizontal: 20,
    paddingTop: 12,
    backgroundColor: "rgba(255, 255, 255, 0.94)",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  barBtn: {
    flex: 1,
    height: 54,
    borderRadius: 27,
    alignItems: "center",
    justifyContent: "center",
  },
  messageBtn: { backgroundColor: brand.white, borderWidth: 1.5, borderColor: brand.ink },
  rateBtn: { backgroundColor: brand.yellow },
  barText: { fontSize: 17, fontWeight: "600", color: brand.ink },
});