import {type Settings} from "../api/links";
import BrandingForm from "../forms/BrandingForm";


export default function BrandingSettings({settingsData}:{settingsData: Settings}) {
    return (
     <div className="space-y-4">
      <BrandingForm settingsData={settingsData} />
    </div>
    );}