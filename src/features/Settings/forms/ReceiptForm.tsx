import { useFormContext } from "react-hook-form";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import SelectField from "../components/ui/SelectField";


import Toggle from "../components/ui/Toggle";
import { ReceiptIcon } from "lucide-react";

import { type Settings } from "../api/links";
import { Textarea } from "@/components/ui/textarea";

export default function ReceiptForm({
  settingsData,
}: {
  settingsData: Settings;
}) {
  const {
    register,
    control,
    formState: { errors },
  } = useFormContext<Settings>();
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <ReceiptIcon className="mr-2 inline-block h-4 w-4" />
          Receipt
        </CardTitle>
        <CardDescription>Customize your receipt settings.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="space-y-4">
            <div className="flex flex-col gap-2">
              <Label className="text-xs font-medium text-neutral-500">
                Receipt Header
              </Label>
              <Input
                defaultValue={
                  settingsData.receipt.receiptHeader ||
                  "Thank you for your order!"
                }
                {...register("receipt.receiptHeader")}
                className="w-full rounded-lg border border-neutral-200 p-3 text-sm outline-none focus:border-black"
              />
            </div>

            <div className="flex flex-col gap-2">
              <Label className="text-xs font-medium text-neutral-500">
                Receipt Footer
              </Label>
              <Textarea
                defaultValue={
                  settingsData.receipt.receiptFooter ||
                  "Thank you for your order!"
                }
                {...register("receipt.receiptFooter")}
                className="min-h-20 w-full resize-none rounded-lg border border-neutral-200 p-3 text-sm outline-none focus:border-black"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <Label className="text-xs font-medium text-neutral-500">
              Bill Number Prefix
            </Label>
            <Input
              type="text"
              placeholder="Bill Number Prefix"
              className="w-full rounded-lg border border-neutral-200 p-3 text-sm outline-none focus:border-black"
              defaultValue={settingsData.receipt.billNumberPrefix || ""}
              {...register("receipt.billNumberPrefix")}
            />
          </div>
        </div>

        <div className="divide-y divide-neutral-100">
          <Toggle
            label="Show Logo"
            defaultChecked={settingsData.receipt.showLogoOnReceipt}
            {...register("receipt.showLogoOnReceipt")}
          />
          <Toggle
            label="Show Tax Breakdown"
            defaultChecked={settingsData.receipt.showTaxBreakdownOnReceipt}
            {...register("receipt.showTaxBreakdownOnReceipt")}
          />
          <Toggle
            label="Show Restaurant Address"
            defaultChecked={settingsData.receipt.showRestaurantAddressOnReceipt}
            {...register("receipt.showRestaurantAddressOnReceipt")}
          />
          <Toggle
            label="Show Order Notes"
            defaultChecked={settingsData.receipt.showOrderNotesOnReceipt}
            {...register("receipt.showOrderNotesOnReceipt")}
          />
          <div className="grid grid-cols-2 gap-3 pt-3">
            <Label htmlFor="nextBillNumber" className="text-sm font-medium text-neutral-500">
              Next Bill Number
              </Label>
            <Input
              id="nextBillNumber"
              type="text"
              placeholder="Next Bill Number"
              defaultValue={settingsData.receipt.nextBillNumber || "1"}
              {...register("receipt.nextBillNumber")}
            />
            <Label htmlFor="receiptPrintCopies" className="text-sm font-medium text-neutral-500">
              Print Copies
            </Label>
            <Input
              id="receiptPrintCopies"
              type="text"
              placeholder="Print Copies"
              defaultValue={settingsData.receipt.receiptPrintCopies || "1"}
              {...register("receipt.receiptPrintCopies")}
            />
          </div>
          <div className="pt-3">
            <SelectField
              label="Paper Size"
              options={["80mm", "58mm", "A4"]}
              {...register("receipt.paperSize")}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
