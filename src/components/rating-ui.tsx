import { StyleSheet, View } from "react-native";
import Svg, { Circle, Path, Polygon } from "react-native-svg";

import { Brand as brand } from "@/constants/theme";

const STAR_POINTS =
  "12,2.2 14.9,8.6 21.8,9.3 16.6,13.9 18.2,20.8 12,17.2 5.8,20.8 7.4,13.9 2.2,9.3 9.1,8.6";

export function Star({
  size = 16,
  filled = true,
}: {
  size?: number;
  filled?: boolean;
}) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Polygon
        points={STAR_POINTS}
        fill={filled ? brand.yellow : "none"}
        stroke={filled ? brand.yellow : "#E5E7EB"}
        strokeWidth={filled ? 0 : 1}
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function Stars({
  value,
  size = 16,
  gap = 2,
}: {
  value: number;
  size?: number;
  gap?: number;
}) {
  return (
    <View style={[styles.stars, { gap }]}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} size={size} filled={n <= Math.round(value)} />
      ))}
    </View>
  );
}

export function VerifiedBadge({ size = 24 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Circle
        cx="12"
        cy="12"
        r="10.6"
        fill={brand.yellow}
        stroke={brand.ink}
        strokeWidth={2}
      />
      <Path
        d="M7.6 12.4l3 3 5.8-6.2"
        fill="none"
        stroke={brand.ink}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

const styles = StyleSheet.create({
  stars: { flexDirection: "row", alignItems: "center" },
});
