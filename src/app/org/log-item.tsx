import { useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { router } from "expo-router";

import { Button } from "@/components/button";
import { Chip } from "@/components/chip";
import { Field } from "@/components/field";
import { ClaimScreen, Label, Note, PhotoUpload } from "@/components/claim-ui";
import { Group, ToggleRow } from "@/components/org-ui";
import { CATEGORIES } from "@/lib/org-mock";

export default function LogItem() {
  const [title, setTitle] = useState("");
  const [shelf, setShelf] = useState("");
  const [cat, setCat] = useState(CATEGORIES[0]);
  const [note, setNote] = useState("");
  const [publish, setPublish] = useState(true);
  const ready = title.trim().length > 0 && shelf.trim().length > 0;
  return (
    <ClaimScreen
      title="Log a found item"
      footer={<Button label="Save and publish" disabled={!ready} onPress={() => router.back()} />}
    >
      <View style={s.pad}>
        <View style={{ marginTop: 20 }}>
          <PhotoUpload label="Add photos" />
        </View>
        <Field label="What is it?" value={title} onChangeText={setTitle} placeholder="Black leather wallet" autoCapitalize="sentences" />
        <Field label="Stored at" value={shelf} onChangeText={setShelf} placeholder="Shelf B2" autoCapitalize="sentences" />
        <View style={{ marginTop: 18 }}>
          <Label>Category</Label>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.chips}>
            {CATEGORIES.map((c) => (
              <Chip key={c} label={c} selected={cat === c} onPress={() => setCat(c)} />
            ))}
          </ScrollView>
        </View>
        <Field label="Private note" value={note} onChangeText={setNote} placeholder="Two cards, tear near the zip" autoCapitalize="sentences" />
      </View>
      <Note>Only you see this. It is used to check claims.</Note>
      <View style={{ marginTop: 14 }}>
        <Group>
          <ToggleRow last title="Publish on Retrouve" value={publish} onChange={setPublish} />
        </Group>
      </View>
    </ClaimScreen>
  );
}

const s = StyleSheet.create({ pad: { paddingHorizontal: 20 }, chips: { gap: 8 } });
