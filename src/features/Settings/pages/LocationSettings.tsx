import { type Settings  } from "../api/links";
import LocationForm from "../forms/LocationForm";

export default function Location ({settingsData}:{settingsData: Settings}) {

    return (
      <div className="space-y-4">
        <LocationForm settingsData={settingsData} />
      </div>
    );
}