import type { Settings } from "../api/links";
import SettingsCard from "../components/SettingCard";
import { QrCode } from "lucide-react";
import Toggle from "../components/Toggle";
import {Input} from "@/components/ui/input";
import {Label} from "@/components/ui/label";
import TableQrForm from "../forms/TableQrForm";

export default function TableQrSettings({settingsData}:{settingsData: Settings}) {
    return (
    <data className="space-y-4">
      <TableQrForm settingsData={settingsData} />
    </data>
    );}