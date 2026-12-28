import type { Settings } from "../api/links";
 import TableQrForm from "../forms/TableQrForm";

export default function TableQrSettings({settingsData}:{settingsData: Settings}) {
    return (
    <data className="space-y-4">
      <TableQrForm settingsData={settingsData} />
    </data>
    );}