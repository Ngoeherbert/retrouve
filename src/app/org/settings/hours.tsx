import { useState } from "react";
import { router } from "expo-router";

import { Button } from "@/components/button";
import { ClaimScreen, Intro } from "@/components/claim-ui";
import { Group, ToggleRow } from "@/components/org-ui";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function Hours() {
  const [open, setOpen] = useState<Record<string, boolean>>({ Mon: true, Tue: true, Wed: true, Thu: true, Fri: true, Sat: false, Sun: false });
  const [holidays, setHolidays] = useState(true);
  return (
    <ClaimScreen title="Opening hours" footer={<Button label="Save hours" onPress={() => router.back()} />}>
      <Intro title="When can people collect?" subtitle="Finders see these hours when arranging pickup." />
      <Group>
        {DAYS.map((d, i) => (
          <ToggleRow key={d} last={i === DAYS.length - 1} title={d} sub={open[d] ? "08:00 to 16:00" : "Closed"} value={open[d]} onChange={(v) => setOpen((o) => ({ ...o, [d]: v }))} />
        ))}
      </Group>
      <Group>
        <ToggleRow last title="Close on public holidays" value={holidays} onChange={setHolidays} />
      </Group>
    </ClaimScreen>
  );
}
