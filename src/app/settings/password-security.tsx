import { useMemo, useState } from "react";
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

const DEVICES = 2;

// 0-4: length, mixed case, a number, a symbol
function strength(pw: string) {
  let score = 0;
  if (pw.length >= 8) score++;
  if (/[a-z]/.test(pw) && /[A-Z]/.test(pw)) score++;
  if (/\d/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  return score;
}

function Toggle({ value, onChange }: { value: boolean; onChange: () => void }) {
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      accessibilityRole="switch"
      accessibilityLabel="Two-step verification"
      accessibilityState={{ checked: value }}
      onPress={onChange}
      hitSlop={8}
      style={[styles.track, value ? styles.trackOn : styles.trackOff]}
    >
      <View style={[styles.knob, value ? styles.knobOn : styles.knobOff]} />
    </TouchableOpacity>
  );
}

export default function PasswordSecurity() {
  const insets = useSafeAreaInsets();
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [confirm, setConfirm] = useState("");
  const [twoStep, setTwoStep] = useState(true);

  const score = useMemo(() => strength(next), [next]);
  const canSubmit = current.length > 0 && next.length >= 8 && next === confirm;

  const onDevices = () => {
    // TODO: open the signed-in devices list
  };
  const onUpdate = () => {
    // TODO: send the password change to your API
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
            Password and security
          </Text>
        </View>

        <View style={[styles.field, { marginTop: 20 }]}>
          <Text style={styles.label}>Current password</Text>
          <TextInput
            value={current}
            onChangeText={setCurrent}
            secureTextEntry
            placeholder="••••••••"
            placeholderTextColor="#98A0AE"
            autoCapitalize="none"
            style={styles.input}
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>New password</Text>
          <TextInput
            value={next}
            onChangeText={setNext}
            secureTextEntry
            placeholder="••••••••"
            placeholderTextColor="#98A0AE"
            autoCapitalize="none"
            style={styles.input}
          />
          <View style={styles.meter}>
            {[0, 1, 2, 3].map((i) => (
              <View
                key={i}
                style={[styles.seg, i < score ? styles.segOn : styles.segOff]}
              />
            ))}
          </View>
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Confirm new password</Text>
          <TextInput
            value={confirm}
            onChangeText={setConfirm}
            secureTextEntry
            placeholder="••••••••"
            placeholderTextColor="#98A0AE"
            autoCapitalize="none"
            style={styles.input}
          />
        </View>

        <View style={styles.group}>
          <View style={styles.twoStep}>
            <View style={styles.twoStepText}>
              <Text style={styles.groupTitle}>Two-step verification</Text>
              <Text style={styles.groupSub}>Code by SMS when you sign in</Text>
            </View>
            <Toggle value={twoStep} onChange={() => setTwoStep((v) => !v)} />
          </View>
          <TouchableOpacity
            activeOpacity={0.7}
            accessibilityRole="button"
            onPress={onDevices}
          >
            <View style={[styles.deviceRow, styles.divider]}>
              <Text style={styles.deviceLabel}>Signed-in devices</Text>
              <Text style={styles.deviceCount}>{DEVICES}</Text>
              <Icon name="next" size={20} color={brand.muted} strokeWidth={2} />
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: insets.bottom + 2 }]}>
        <TouchableOpacity
          activeOpacity={0.85}
          accessibilityRole="button"
          accessibilityState={{ disabled: !canSubmit }}
          onPress={onUpdate}
          style={[styles.cta, !canSubmit && styles.ctaDisabled]}
        >
          <Text style={styles.ctaText}>Update password</Text>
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

  field: { marginTop: 16, paddingHorizontal: 20 },
  label: { fontSize: 15, fontWeight: "600", color: brand.ink },
  input: {
    marginTop: 8,
    height: 56,
    borderRadius: 28,
    backgroundColor: brand.white,
    paddingHorizontal: 18,
    fontSize: 17,
    color: brand.ink,
  },
  meter: { marginTop: 10, flexDirection: "row", gap: 6 },
  seg: { flex: 1, height: 4, borderRadius: 2 },
  segOn: { backgroundColor: brand.ink },
  segOff: { backgroundColor: "#D9DEE7" },

  group: {
    marginTop: 16,
    marginHorizontal: 20,
    backgroundColor: brand.white,
    borderRadius: 32,
    overflow: "hidden",
    paddingLeft: 18,
  },
  twoStep: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 16,
    paddingRight: 18,
  },
  twoStepText: { flex: 1, paddingRight: 12 },
  groupTitle: { fontSize: 19, fontWeight: "600", color: brand.ink },
  groupSub: { marginTop: 4, fontSize: 15, color: brand.muted },
  divider: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: "#E3E6EC",
  },
  deviceRow: {
    minHeight: 52,
    flexDirection: "row",
    alignItems: "center",
    paddingRight: 14,
    paddingVertical: 14,
  },
  deviceLabel: { flex: 1, fontSize: 19, fontWeight: "600", color: brand.ink },
  deviceCount: {
    marginRight: 10,
    fontSize: 16,
    fontWeight: "800",
    color: brand.muted,
  },

  track: {
    width: 52,
    height: 32,
    borderRadius: 16,
    padding: 3,
    justifyContent: "center",
  },
  trackOn: { backgroundColor: brand.ink },
  trackOff: { backgroundColor: "#D5D9E2" },
  knob: { width: 26, height: 26, borderRadius: 13 },
  knobOn: { backgroundColor: brand.yellow, alignSelf: "flex-end" },
  knobOff: { backgroundColor: brand.white, alignSelf: "flex-start" },

  footer: { paddingHorizontal: 20, paddingTop: 8 },
  cta: {
    height: 54,
    borderRadius: 27,
    backgroundColor: brand.yellow,
    alignItems: "center",
    justifyContent: "center",
  },
  ctaDisabled: { opacity: 0.55 },
  ctaText: { fontSize: 17, fontWeight: "600", color: brand.ink },
});
