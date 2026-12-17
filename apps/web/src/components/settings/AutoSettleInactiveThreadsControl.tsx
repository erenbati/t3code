import { useGT } from "gt-react";

import { Switch } from "../ui/switch";
import { AutoSettleEnableDialog } from "./AutoSettleEnableDialog";

export function AutoSettleInactiveThreadsControl({
  value,
  mixed,
  enableOpen,
  defaultDays,
  onEnableOpenChange,
  onChange,
}: {
  readonly value: number | null;
  readonly mixed: boolean;
  readonly enableOpen: boolean;
  readonly defaultDays: number;
  readonly onEnableOpenChange: (open: boolean) => void;
  readonly onChange: (days: number | null) => void;
}) {
  const gt = useGT();

  return (
    <>
      <Switch
        mixed={mixed}
        checked={!mixed && value !== null}
        onCheckedChange={(checked) => {
          if (checked) onEnableOpenChange(true);
          else onChange(null);
        }}
        aria-label={gt`Auto-settle inactive threads`}
      />
      {enableOpen ? (
        <AutoSettleEnableDialog
          initialDays={defaultDays}
          onClose={() => onEnableOpenChange(false)}
          onConfirm={(days) => {
            onEnableOpenChange(false);
            onChange(days);
          }}
        />
      ) : null}
    </>
  );
}
