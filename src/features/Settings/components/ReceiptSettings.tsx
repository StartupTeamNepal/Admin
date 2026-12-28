import { type Settings } from "../api/links";
import ReceiptForm from "../forms/ReceiptForm";

export default function ReceiptSettings({
  settingsData,
}: {
  settingsData: Settings;
}) {
  return (
    <div className="space-y-4">
      <ReceiptForm settingsData={settingsData} />
    </div>
  );
}
