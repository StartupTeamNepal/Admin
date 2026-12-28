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
import Toggle from "../components/ui/Toggle";
import { ShoppingCart } from "lucide-react";

import { type Settings } from "../api/links";

export default function OrderingForm({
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
          <ShoppingCart className="mr-2 inline-block h-4 w-4" />
          Ordering
        </CardTitle>
        <CardDescription>
          Control order behaviour and limitations
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
          <div>
            <Toggle
              label="Require Customer Login"
              {...register("ordering.requireCustomerLoginForOrder")}
              defaultChecked={
                settingsData.ordering.requireCustomerLoginForOrder
              }
            />
            <Toggle
              label="Accept Orders"
              {...register("ordering.acceptOrders")}
              defaultChecked={settingsData.ordering.acceptOrders}
            />
            <Toggle
              label="Auto Accept Orders"
              {...register("ordering.autoAcceptOrders")}
              defaultChecked={settingsData.ordering.autoAcceptOrders}
            />
            <Toggle
              label="Allow Order Notes"
              {...register("ordering.allowOrderNotes")}
              defaultChecked={settingsData.ordering.allowOrderNotes}
            />
          </div>
          <div className="space-y-2">
            <div className="flex flex-col gap-2">
              <Label>Minimum Order Amount</Label>
              <Input
                type="number"
                placeholder="Minimum Order Amount"
                {...register("ordering.minimumOrderAmount")}
                defaultValue={settingsData.ordering.minimumOrderAmount || ""}
              />
            </div>

            <div className="flex flex-col gap-2">
              <Label>Maximum Items Per Order</Label>
              <Input
                type="number"
                placeholder="Maximum Items Per Order"
                {...register("ordering.maxItemsPerOrder")}
                defaultValue={settingsData.ordering.maxItemsPerOrder || ""}
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label>Estimated Preparation Time (in minutes)</Label>
              <Input
                type="number"
                placeholder="Estimated Preparation Time (in minutes)"
                {...register("ordering.estimatedPrepTimeMinutes")}
                defaultValue={
                  settingsData.ordering.estimatedPrepTimeMinutes || 20
                }
              />
            </div>
            <Toggle
              label="Allow Cancellation"
              defaultChecked={settingsData.ordering.allowOrderCancellation}
              {...register("ordering.allowOrderCancellation")}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
