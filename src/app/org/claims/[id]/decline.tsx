import { useState } from "react";
import { router } from "expo-router";

import { Group, ToggleRow } from "@/components/org-ui";
import { PillButton, RadioCard, Sheet } from "@/components/claim-ui";

const REASONS = ["Answers do not match our note", "Photo ID did not match", "Item already collected"];

export default function OrgDeclineClaim() {
  const [reason, setReason] = useState(REASONS[0]);
  const [message, setMessage] = useState(true);
  return (
    <Sheet
      title="Decline claim"
      subtitle="Pick a reason. We send it to the claimant."
      footer={
        <>
          <PillButton tone="danger" label="Decline claim" onPress={() => router.dismissTo("/org/claims")} />
          <PillButton label="Cancel" onPress={() => router.back()} />
        </>
      }
    >
      {REASONS.map((r) => (
        <RadioCard key={r} selected={reason === r} title={r} onPress={() => setReason(r)} />
      ))}
      <Group>
        <ToggleRow last title="Send a message to the claimant" value={message} onChange={setMessage} />
      </Group>
    </Sheet>
  );
}
