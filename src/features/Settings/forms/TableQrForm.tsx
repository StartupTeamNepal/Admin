import { useFormContext } from "react-hook-form";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import Toggle from "../components/ui/Toggle";
import { QrCode } from "lucide-react";

import { type Settings } from "../api/links";

export default function TableQrForm({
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
          <QrCode className="mr-2 inline-block h-4 w-4" />
          Table QR
        </CardTitle>
        <CardDescription>
            Manage QR based ordering and table interactions
        </CardDescription>
      </CardHeader>
        <CardContent className="space-y-4">
        <div className="grid grid-cols-1 gap-x-6 sm:grid-cols-2">
                 <div>
                   <Toggle
                     label="Enable QR Ordering"
                     {...register("tableQr.enableQrOrdering")}
                     defaultChecked={settingsData.tableQr.enableQrOrdering}
                   />
                   <Toggle
                     label="Order Without Table"
                     {...register("tableQr.allowOrderingWithoutTable")}
                     defaultChecked={settingsData.tableQr.allowOrderingWithoutTable}
                   />
                   <Toggle
                     label="Call Waiter"
                     {...register("tableQr.enableCallWaiter")}
                     defaultChecked={settingsData.tableQr.enableCallWaiter}
                   />
                   <Toggle
                     label="Request Bill"
                     {...register("tableQr.enableRequestBill")}
                     defaultChecked={settingsData.tableQr.enableRequestBill}
                   />
                 </div>
                 <div>
                   <Toggle
                     label="Require Table PIN"
                     {...register("tableQr.requireTablePin")}
                     defaultChecked={settingsData.tableQr.requireTablePin}
                   />
                   <div className="py-3 flex flex-col gap-2">
                     <Label className="text-sm font-medium text-neutral-500">
                       QR Session Timeout (minutes)
                     </Label>
                     <Input
                       type="number"
                       defaultValue={settingsData.tableQr.qrSessionTimeoutMinutes || "120"}
                     />
                   </div>
                   <Toggle
                     label="Auto Clear Table on Payment"
                     {...register("tableQr.autoClearTableOnPayment")}
                     defaultChecked={settingsData.tableQr.autoClearTableOnPayment}
                   />
                 </div>
               </div>
        </CardContent>
    </Card>
  );
}
