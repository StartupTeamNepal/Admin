import {type Settings} from "../api/links";
import OrderingForm from "../forms/OrderingForm";



export default function OrderingSettings({settingsData}:{settingsData: Settings}) {
    return (
    <div className="space-y-4">
      <OrderingForm settingsData={settingsData} />
    </div>
    );
}