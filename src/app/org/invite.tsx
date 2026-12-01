import { useState } from "react";
import { router } from "expo-router";
import { View } from "react-native";

import { Button } from "@/components/button";
import { Field } from "@/components/field";
import { ClaimScreen, Label, Note, RadioCard } from "@/components/claim-ui";

export default function Invite() {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<"Staff" | "Admin">("Staff");
  const valid = /\S+@\S+\.\S+/.test(email);
  return (
    <ClaimScreen title="Invite member" footer={<Button label="Send invite" disabled={!valid} onPress={() => router.back()} />}>
      <View style={{ paddingHorizontal: 20 }}>
        <Field label="Email" value={email} onChangeText={setEmail} keyboardType="email-address" placeholder="carine@ub.edu" />
        <View style={{ marginTop: 18, gap: 10 }}>
          <Label>Role</Label>
          <RadioCard selected={role === "Staff"} title="Staff" sub="Log items, handle claims and messages" onPress={() => setRole("Staff")} />
          <RadioCard selected={role === "Admin"} title="Admin" sub="Everything, plus team and settings" onPress={() => setRole("Admin")} />
        </View>
      </View>
      <Note>They get an email link to join Lost Property Desk.</Note>
    </ClaimScreen>
  );
}
