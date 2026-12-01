import { useState } from "react";
import { router } from "expo-router";
import { ScrollView, View } from "react-native";

import { Button } from "@/components/button";
import { Chip } from "@/components/chip";
import { Field } from "@/components/field";
import { ClaimScreen, Intro, Label, PhotoUpload } from "@/components/claim-ui";

const TYPES = ["Market", "University", "Station", "Hotel", "Other"];

export default function RegisterOrg() {
  const [name, setName] = useState("");
  const [type, setType] = useState(TYPES[0]);
  const [address, setAddress] = useState("");
  const [email, setEmail] = useState("");
  const ready = name.trim() && address.trim() && /\S+@\S+\.\S+/.test(email);
  return (
    <ClaimScreen title="Register organization" footer={<Button label="Submit for review" disabled={!ready} onPress={() => router.replace("/org/pending")} />}>
      <Intro title="Tell us about your desk" />
      <View style={{ paddingHorizontal: 20 }}>
        <Field label="Organization name" value={name} onChangeText={setName} autoCapitalize="words" />
        <View style={{ marginTop: 18 }}>
          <Label>Type</Label>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
            {TYPES.map((t) => <Chip key={t} label={t} selected={type === t} onPress={() => setType(t)} />)}
          </ScrollView>
        </View>
        <Field label="Address" value={address} onChangeText={setAddress} autoCapitalize="sentences" />
        <Field label="Contact email" value={email} onChangeText={setEmail} keyboardType="email-address" />
        <View style={{ marginTop: 18 }}>
          <PhotoUpload label="Upload registration certificate" />
        </View>
      </View>
    </ClaimScreen>
  );
}
