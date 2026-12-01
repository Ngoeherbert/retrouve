import { useState } from "react";
import {
  KeyboardAvoidingView,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Star, VerifiedBadge } from "@/components/rating-ui";
import { Brand as brand } from "@/constants/theme";
const LABELS = ["Poor", "Fair", "Good", "Great", "Excellent"];
const TAGS = ["Friendly", "On time", "Safe meetup", "Easy to reach"];

type Props = {
  visible: boolean;
  onClose: () => void;
  name: string;
  initials: string;
  itemNote: string;
  onSubmit: (payload: {
    rating: number;
    tags: string[];
    comment: string;
  }) => void;
};

export function RateSheet({
  visible,
  onClose,
  name,
  initials,
  itemNote,
  onSubmit,
}: Props) {
  const insets = useSafeAreaInsets();
  const [rating, setRating] = useState(4);
  const [tags, setTags] = useState<string[]>(["Friendly", "On time"]);
  const [comment, setComment] = useState("");

  const toggleTag = (t: string) =>
    setTags((prev) =>
      prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t],
    );

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      statusBarTranslucent
      onRequestClose={onClose}
    >
      <KeyboardAvoidingView
        style={styles.root}
        behavior="padding"
      >
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Close"
          style={styles.backdrop}
          onPress={onClose}
        />

        <View style={styles.sheet}>
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: Math.max(insets.bottom, 20) + 2 }}
            keyboardShouldPersistTaps="handled"
          >
            <View style={styles.handle} />

            <View style={styles.header}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>{initials}</Text>
              </View>
              <View style={styles.headerText}>
                <View style={styles.titleRow}>
                  <Text style={styles.title} numberOfLines={1}>
                    Rate {name}
                  </Text>
                  <VerifiedBadge size={24} />
                </View>
                <Text style={styles.note} numberOfLines={1}>
                  {itemNote}
                </Text>
              </View>
            </View>

            <View style={styles.stars}>
              {[1, 2, 3, 4, 5].map((n) => (
                <TouchableOpacity
                  key={n}
                  activeOpacity={0.8}
                  accessibilityRole="button"
                  accessibilityLabel={`${n} star${n > 1 ? "s" : ""}`}
                  onPress={() => setRating(n)}
                >
                  <Star size={44} filled={n <= rating} />
                </TouchableOpacity>
              ))}
            </View>
            <Text style={styles.ratingLabel}>{LABELS[rating - 1]}</Text>

            <View style={styles.tags}>
              {TAGS.map((t) => {
                const active = tags.includes(t);
                return (
                  <TouchableOpacity
                    key={t}
                    activeOpacity={0.85}
                    accessibilityRole="button"
                    accessibilityState={{ selected: active }}
                    onPress={() => toggleTag(t)}
                    style={[
                      styles.tag,
                      active ? styles.tagActive : styles.tagIdle,
                    ]}
                  >
                    <Text
                      style={[
                        styles.tagText,
                        { color: active ? brand.white : brand.ink },
                      ]}
                    >
                      {t}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            <TextInput
              value={comment}
              onChangeText={setComment}
              placeholder="Add a comment (optional)"
              placeholderTextColor="#98A0AE"
              multiline
              textAlignVertical="top"
              style={styles.comment}
            />

            <Text style={styles.footnote}>
              Only people you completed a return with can rate. Ratings cannot be
              edited after 24 hours.
            </Text>

            <View style={styles.spacer} />

            <TouchableOpacity
              activeOpacity={0.85}
              accessibilityRole="button"
              onPress={() => onSubmit({ rating, tags, comment: comment.trim() })}
              style={styles.submit}
            >
              <Text style={styles.submitText}>Submit rating</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

export default RateSheet;

const styles = StyleSheet.create({
  root: { flex: 1, justifyContent: "flex-end" },
  backdrop: {
    ...StyleSheet.absoluteFill,
    backgroundColor: "rgba(15, 20, 28, 0.68)",
  },

  sheet: {
    height: "78%",
    backgroundColor: brand.bg,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    paddingHorizontal: 20,
  },
  handle: {
    alignSelf: "center",
    width: 40,
    height: 5,
    borderRadius: 3,
    backgroundColor: "#C9CED8",
    marginTop: 12,
  },

  header: { marginTop: 20, flexDirection: "row", alignItems: "center" },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 20,
    backgroundColor: brand.yellow,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: { fontSize: 18, fontWeight: "800", color: brand.ink },
  headerText: { flex: 1, minWidth: 0, marginLeft: 14 },
  titleRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  title: { flexShrink: 1, fontSize: 22, fontWeight: "600", color: brand.ink },
  note: { marginTop: 4, fontSize: 15, color: brand.muted },

  stars: {
    marginTop: 36,
    flexDirection: "row",
    justifyContent: "center",
    gap: 4,
  },
  ratingLabel: {
    marginTop: 14,
    textAlign: "center",
    fontSize: 18,
    fontWeight: "600",
    color: brand.ink,
  },

  tags: {
    marginTop: 22,
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 8,
  },
  tag: {
    height: 38,
    paddingHorizontal: 16,
    borderRadius: 19,
    alignItems: "center",
    justifyContent: "center",
  },
  tagActive: { backgroundColor: brand.ink },
  tagIdle: { backgroundColor: brand.white },
  tagText: { fontSize: 15, fontWeight: "600" },

  comment: {
    marginTop: 18,
    height: 92,
    borderRadius: 24,
    backgroundColor: brand.white,
    paddingHorizontal: 18,
    paddingTop: 16,
    fontSize: 17,
    color: brand.ink,
  },
  footnote: {
    marginTop: 14,
    textAlign: "center",
    fontSize: 13,
    lineHeight: 20,
    color: brand.muted,
  },

  spacer: { flex: 1 },
  submit: {
    height: 54,
    borderRadius: 27,
    backgroundColor: brand.yellow,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  submitText: { fontSize: 17, fontWeight: "800", color: brand.ink },
});
