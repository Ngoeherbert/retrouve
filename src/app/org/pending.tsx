import { router } from "expo-router";
import { View } from "react-native";

import { Button } from "@/components/button";
import { CheckCircle, ClaimScreen, DetailRows, Intro, PillButton } from "@/components/claim-ui";

export default function Pending() {
  return (
    <ClaimScreen
      hideHeader
      topOffset={72}
      footer={
        <>
          <Button label="Contact support" onPress={() => router.push("/settings/help-center")} />
          <PillButton label="Edit application" onPress={() => router.replace("/org/register")} />
        </>
      }
    >
      <CheckCircle />
      <Intro center title="Application received" subtitle="We are checking your documents. This usually takes 2 working days." />
      <View style={{ marginTop: 24 }}>
        <DetailRows rows={[{ label: "Organization", value: "Molyko Market" }, { label: "Documents", value: "Under review" }, { label: "Submitted", value: "Today" }]} />
      </View>
    </ClaimScreen>
  );
}
