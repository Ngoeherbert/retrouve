import { useState } from "react";
import { router } from "expo-router";

import { Button } from "@/components/button";
import { ClaimScreen, SectionLabel } from "@/components/claim-ui";
import { Group, ToggleRow } from "@/components/org-ui";

const STAFF = ["Log items", "Handle claims", "Message claimants", "Manage team", "Change settings"];

export default function Roles() {
  const [on, setOn] = useState<Record<string, boolean>>({ "Log items": true, "Handle claims": true, "Message claimants": true, "Manage team": false, "Change settings": false });
  return (
    <ClaimScreen title="Roles and permissions" footer={<Button label="Save roles" onPress={() => router.back()} />}>
      <SectionLabel>Staff can</SectionLabel>
      <Group>
        {STAFF.map((p, i) => (
          <ToggleRow key={p} last={i === STAFF.length - 1} title={p} value={on[p]} onChange={(v) => setOn((o) => ({ ...o, [p]: v }))} />
        ))}
      </Group>
      <SectionLabel>Admin can</SectionLabel>
      <Group>
        <ToggleRow title="Everything above" value onChange={() => {}} />
        <ToggleRow last title="Manage team and settings" value onChange={() => {}} />
      </Group>
    </ClaimScreen>
  );
}
