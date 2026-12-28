import {type Settings} from "../api/links";
import DomainForm from "../forms/DomainForm";

export default function DomainSettings({settingsData}:{settingsData: Settings}) {
    return (
    <div className="space-y-4">
      <DomainForm settingsData={settingsData} />
    </div>
     
    );};