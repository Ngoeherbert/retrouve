import { useState } from "react";
import { router } from "expo-router";
import { View } from "react-native";

import { Button } from "@/components/button";
import { Field } from "@/components/field";
import { ClaimScreen, Intro } from "@/components/claim-ui";
import { Group, ToggleRow } from "@/components/org-ui";

export default function HandoverRules() {
  const [photoId, setPhotoId] = useState(true);
  const [signature, setSignature] = useState(true);
  const [proof, setProof] = useState(true);
  const [hold, setHold] = useState("30");
  return (
    <ClaimScreen title="Handover rules" footer={<Button label="Save rules" onPress={() => router.back()} />}>
      <Intro title="Before an item leaves" subtitle="What staff must do before an item is returned." />
      <Group>
        <ToggleRow title="Require photo ID" value={photoId} onChange={setPhotoId} />
        <ToggleRow title="Require collector signature" value={signature} onChange={setSignature} />
        <ToggleRow last title="Ask proof questions" sub="Answers are compared with your private note" value={proof} onChange={setProof} />
      </Group>
      <View style={{ paddingHorizontal: 20 }}>
        <Field label="Hold items for (days)" value={hold} onChangeText={(t) => setHold(t.replace(/\D/g, ""))} keyboardType="number-pad" />
      </View>
    </ClaimScreen>
  );
}
