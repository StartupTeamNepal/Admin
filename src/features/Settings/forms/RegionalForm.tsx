import { useFormContext } from "react-hook-form";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import SelectField from "../components/SelectField";

import Toggle from "../components/Toggle";
import { Globe, MapPin } from "lucide-react";

import { type Settings } from "../api/links";

export default function RegionalForm({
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
          <Globe className="mr-2 inline-block h-4 w-4" />
          Regional
        </CardTitle>
        <CardDescription>
          Data currency, timezone and date preferences
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <SelectField
            label="Currency Code"
            {...register("regional.currencyCode")}
            options={["NPR", "USD", "EUR", "GBP"]}
          />
          <div className="flex flex-col gap-2">
            <Label htmlFor="currencySymbol">Currency Symbol</Label>
            <Input
              type="text"
              className="w-full rounded-lg border border-neutral-200 bg-white px-3 py-2.5 text-sm text-neutral-900 outline-none transition focus:border-black"
              {...register("regional.currencySymbol")}
              defaultValue={settingsData.regional.currencySymbol }
            />
          </div>
          <SelectField
            label="Currency Position"
            {...register("regional.currencySymbolPosition")}
            options={["left", "right"]}
          />
          <SelectField
            label="Timezone"
            {...register("regional.timeZone")}
            options={["Asia/Kathmandu", "America/New_York", "Europe/London"]}
          />
          <SelectField
            label="Date Format"
            {...register("regional.dateFormat")}
            options={["DD/MM/YYYY", "MM/DD/YYYY", "YYYY-MM-DD"]}
          />

          <SelectField
            label="Time Format"
            {...register("regional.timeFormat")}
            options={["24-hour", "12-hour"]}
          />
        </div>
      </CardContent>
    </Card>
  );
}
