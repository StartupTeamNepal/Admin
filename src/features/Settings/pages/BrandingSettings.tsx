import {type Settings} from "../api/links";
import SettingsCard from "../components/SettingCard";
import {Palette} from "lucide-react";
import {Input} from "@/components/ui/input";
import { Label } from "radix-ui";
import BrandingForm from "../forms/BrandingForm";


export default function BrandingSettings({settingsData}:{settingsData: Settings}) {
    return (
     <div className="space-y-4">
      <BrandingForm settingsData={settingsData} />
    </div>
    );}