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

const INITIALS = "AM";

export default function EditProfile() {
  const insets = useSafeAreaInsets();
  const [name, setName] = useState("Amina Mbah");
  const [phone, setPhone] = useState("+237 6 70 12 34 56");
  const [city, setCity] = useState("Buea, South-West");
  const [bio, setBio] = useState("");

  const onChangePhoto = () => {
    // TODO: open the image picker for the profile photo
  };
  const onSave = () => {
    // TODO: save the profile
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
            Edit profile
          </Text>
        </View>

        <View style={styles.avatarWrap}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{INITIALS}</Text>
          </View>
          <TouchableOpacity
            activeOpacity={0.85}
            accessibilityRole="button"
            accessibilityLabel="Change photo"
            onPress={onChangePhoto}
            style={styles.camera}
          >
            <Icon name="camera" size={16} color={brand.white} strokeWidth={2} />
          </TouchableOpacity>
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Full name</Text>
          <TextInput
            value={name}
            onChangeText={setName}
            style={styles.input}
            autoCapitalize="words"
            returnKeyType="next"
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Phone</Text>
          <TextInput
            value={phone}
            onChangeText={setPhone}
            style={styles.input}
            keyboardType="phone-pad"
            returnKeyType="next"
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>City</Text>
          <TextInput
            value={city}
            onChangeText={setCity}
            style={styles.input}
            returnKeyType="next"
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Bio</Text>
          <TextInput
            value={bio}
            onChangeText={setBio}
            placeholder="A short line others will see on your posts"
            placeholderTextColor="#98A0AE"
            multiline
            textAlignVertical="top"
            style={[styles.input, styles.bio]}
          />
        </View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: insets.bottom + 2 }]}>
        <TouchableOpacity
          activeOpacity={0.85}
          accessibilityRole="button"
          onPress={onSave}
          style={styles.cta}
        >
          <Text style={styles.ctaText}>Save changes</Text>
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

  avatarWrap: { marginTop: 22, alignSelf: "center", width: 96, height: 96 },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: brand.yellow,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: { fontSize: 34, fontWeight: "800", color: brand.ink },
  camera: {
    position: "absolute",
    right: -2,
    bottom: -2,
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: brand.ink,
    borderWidth: 2,
    borderColor: brand.white,
    alignItems: "center",
    justifyContent: "center",
  },

  field: { marginTop: 16, paddingHorizontal: 20 },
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
  bio: { height: 84, borderRadius: 28, paddingTop: 16, fontSize: 18 },

  footer: { paddingHorizontal: 20, paddingTop: 8 },
  cta: {
    height: 54,
    borderRadius: 27,
    backgroundColor: brand.yellow,
    alignItems: "center",
    justifyContent: "center",
  },
  ctaText: { fontSize: 17, fontWeight: "600", color: brand.ink },
});
