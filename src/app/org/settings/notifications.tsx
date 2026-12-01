import { useState } from "react";

import { ClaimScreen, SectionLabel } from "@/components/claim-ui";
import { Group, ToggleRow } from "@/components/org-ui";

export default function OrgNotifications() {
  const [a, setA] = useState(true);
  const [b, setB] = useState(true);
  const [c, setC] = useState(true);
  const [d, setD] = useState(false);
  const [push, setPush] = useState(true);
  const [email, setEmail] = useState(true);
  return (
    <ClaimScreen title="Notifications">
      <SectionLabel>Alerts</SectionLabel>
      <Group>
        <ToggleRow title="New claims" value={a} onChange={setA} />
        <ToggleRow title="New messages" value={b} onChange={setB} />
        <ToggleRow title="Items nearing 30 days" value={c} onChange={setC} />
        <ToggleRow last title="Weekly summary" value={d} onChange={setD} />
      </Group>
      <SectionLabel>How</SectionLabel>
      <Group>
        <ToggleRow title="Push" value={push} onChange={setPush} />
        <ToggleRow last title="Email" value={email} onChange={setEmail} />
      </Group>
    </ClaimScreen>
  );
}
