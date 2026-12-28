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
