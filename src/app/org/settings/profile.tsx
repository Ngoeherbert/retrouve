import { useState } from "react";
import { router } from "expo-router";
import { View } from "react-native";

import { Button } from "@/components/button";
import { Field } from "@/components/field";
import { Avatar, ClaimScreen, Input, Label, LinkButton } from "@/components/claim-ui";
import { Brand as brand } from "@/constants/theme";
import { ORG } from "@/lib/org-mock";

export default function OrgProfile() {
  const [name, setName] = useState(ORG.name);
  const [address, setAddress] = useState("Admin block, Molyko");
  const [email, setEmail] = useState("lostfound@ub.edu");
  const [about, setAbout] = useState("");
  return (
    <ClaimScreen title="Profile and branding" footer={<Button label="Save changes" onPress={() => router.back()} />}>
      <View style={{ alignItems: "center", marginTop: 20 }}>
        <Avatar initials={ORG.initials} tint={brand.yellow} size={96} />
        <LinkButton label="Change logo" />
      </View>
      <View style={{ paddingHorizontal: 20 }}>
        <Field label="Organization name" value={name} onChangeText={setName} autoCapitalize="words" />
        <Field label="Address" value={address} onChangeText={setAddress} autoCapitalize="sentences" />
        <Field label="Contact email" value={email} onChangeText={setEmail} keyboardType="email-address" />
        <View style={{ marginTop: 18 }}>
          <Label>Public description</Label>
          <Input tall value={about} onChangeText={setAbout} placeholder="Tell finders how your desk works" />
        </View>
      </View>
    </ClaimScreen>
  );
}
