import Toggle from "../components/Toggle";
import {Input} from "@/components/ui/input";
import {Label} from "@/components/ui/label";
import SettingsCard from "../components/SettingCard";
import {ShoppingCart} from "lucide-react";
import {type Settings} from "../api/links";
import OrderingForm from "../forms/OrderingForm";



export default function OrderingSettings({settingsData}:{settingsData: Settings}) {
    return (
    <div className="space-y-4">
      <OrderingForm settingsData={settingsData} />
    </div>
    );
}