import { StyleSheet, TouchableOpacity, View } from "react-native";

import { Brand as brand } from "@/constants/theme";

type Props = {
  value: boolean;
  onChange: (next: boolean) => void;
  label: string;
};

// Dark track with a yellow knob when on, grey track with a white knob when off.
export function Toggle({ value, onChange, label }: Props) {
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      accessibilityRole="switch"
      accessibilityLabel={label}
      accessibilityState={{ checked: value }}
      onPress={() => onChange(!value)}
      hitSlop={8}
      style={[styles.track, value ? styles.trackOn : styles.trackOff]}
    >
      <View style={[styles.knob, value ? styles.knobOn : styles.knobOff]} />
    </TouchableOpacity>
  );
}

export default Toggle;

const styles = StyleSheet.create({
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
});
