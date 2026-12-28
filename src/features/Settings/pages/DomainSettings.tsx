import SettingsCard from "../components/SettingCard"
import {Link2} from "lucide-react";
import Toggle from "../components/Toggle";
import {Input} from "@/components/ui/input";
import {Label} from "@/components/ui/label";
import SelectField from "../components/SelectField";
import {type Settings} from "../api/links";
import DomainForm from "../forms/DomainForm";

export default function DomainSettings({settingsData}:{settingsData: Settings}) {
    return (
    <div className="space-y-4">
      <DomainForm settingsData={settingsData} />
    </div>
     
    );};