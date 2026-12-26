import { type Settings } from "../api/links";
import SettingsCard from "../components/SettingCard"
import { ReceiptText } from "lucide-react";
import Toggle from "../components/Toggle";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import SelectField from "../components/SelectField";
import ReceiptForm from "../forms/ReceiptForm";

export default function ReceiptSettings({
  settingsData,
}: {
  settingsData: Settings;
}) {
  return (
    <div className="space-y-4">
      <ReceiptForm settingsData={settingsData} />
    </div>
  );
}
