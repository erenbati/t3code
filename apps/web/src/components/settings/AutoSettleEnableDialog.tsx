import {
  MAX_SIDEBAR_AUTO_SETTLE_AFTER_DAYS,
  MIN_SIDEBAR_AUTO_SETTLE_AFTER_DAYS,
} from "@t3tools/contracts/settings";
import { T, useGT } from "gt-react";
import { useId, useState } from "react";

import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogPopup,
  AlertDialogTitle,
} from "../ui/alert-dialog";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { parseAutoSettleDays } from "./SettingsPanels.logic";

export function AutoSettleEnableDialog({
  initialDays,
  onClose,
  onConfirm,
}: {
  readonly initialDays: number;
  readonly onClose: () => void;
  readonly onConfirm: (days: number) => void;
}) {
  const gt = useGT();
  const inputId = useId();
  const [draft, setDraft] = useState(String(initialDays));
  const days = parseAutoSettleDays(draft);

  return (
    <AlertDialog open onOpenChange={(open) => !open && onClose()}>
      <AlertDialogPopup>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            if (days !== null) onConfirm(days);
          }}
        >
          <AlertDialogHeader>
            <AlertDialogTitle>{gt`Auto-settle inactive threads`}</AlertDialogTitle>
            <AlertDialogDescription>
              <T>
                Applying this setting can immediately settle existing threads that have been
                inactive for the selected number of days.
              </T>
            </AlertDialogDescription>
            <label htmlFor={inputId} className="text-sm font-medium">
              {gt`Days of inactivity before auto-settle`}
            </label>
            <Input
              id={inputId}
              type="number"
              min={MIN_SIDEBAR_AUTO_SETTLE_AFTER_DAYS}
              max={MAX_SIDEBAR_AUTO_SETTLE_AFTER_DAYS}
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
            />
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogClose render={<Button variant="outline" type="button" />}>
              <T>Cancel</T>
            </AlertDialogClose>
            <Button type="submit" disabled={days === null}>
              <T>Apply</T>
            </Button>
          </AlertDialogFooter>
        </form>
      </AlertDialogPopup>
    </AlertDialog>
  );
}
