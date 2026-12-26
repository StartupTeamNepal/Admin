import { useState } from "react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import SettingsCard from "../components/SettingCard";
import { Globe, MapPin } from "lucide-react";
import Toggle from "../components/Toggle";
import { type Settings } from "../api/links";
import RegionalForm from "../forms/RegionalForm";



export default function RegionalSettings({
  settingsData,
}: {
  settingsData: Settings;
}) {
  return (
   <div>
     <RegionalForm settingsData={settingsData} />
   </div>
  );
}
