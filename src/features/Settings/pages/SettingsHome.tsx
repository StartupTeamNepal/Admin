"use client";

import { useState } from "react";
import { Save } from "lucide-react";
import { getSettings, updateSettings } from "../api/links";
import { useCallback, useEffect } from "react";
import {
  type Settings as SettingsType,
} from "../api/links";
import Location from "./LocationSettings";
import RegionalSettings from "./RegionalSettings";
import OrderingSettings from "./OrderingSettings";
import BrandingSettings from "./BrandingSettings";
import TableQrSettings from "./TableQrSettings";
import DomainSettings from "./DomainSettings";
import ReceiptSettings from "./ReceiptSettings";
import { useForm, type SubmitHandler, FormProvider } from "react-hook-form";
import {toast} from "sonner"


const errorMessage = (error: any, fallback: string) =>
  error?.response?.data?.message || fallback;


export default function SettingsPage() {
  const [settingsData, setSettingsData] = useState<SettingsType>();
  const methods = useForm<SettingsType>({ values: settingsData });

  const onSubmit: SubmitHandler<SettingsType> =async (data) => {
    console.log("Form submitted with data:", data);
    try {
      const response = await updateSettings(data);
      if(response.success) {
        toast.success("Settings updated successfully");
        setSettingsData(response.data);
      } else {
        toast.error("Error updating settings: " + response.message);
      }
      console.log("Settings updated successfully:", response);
    } catch (error) {
      console.error("Error updating settings:", error);
      toast.error(
        errorMessage(
          error,
          "Failed to update settings, please try again.",
        ),
      );
    }
  };

  const fetchSettings = useCallback(async () => {
    try {
      const response = await getSettings();
      if(response.success) setSettingsData(response.data);
      else toast.error("Error fetching settings: " + response.message);
    } catch (error) {
      console.error("Error fetching settings:", error);
      toast.error(
        errorMessage(
          error,
          "Failed to load inventory items, please try again.",
        ),
      );
    }
  }, []);

  useEffect(() => {
    fetchSettings();
  }, [fetchSettings]);

  const handleSave = async () => {
    console.log("Save restaurant settings");
  };
  if (!settingsData) {
    return <div>Loading...</div>;
  }

  return (
    <div className="min-h-screen  p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-7">
        {/* Header */}
        <header className="flex flex-col justify-between gap-5 border-b border-neutral-200 pb-6 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-black">
              Restaurant Settings
            </h1>

            <p className="mt-1 text-sm text-neutral-500">
              Manage your restaurant preferences and configurations.
            </p>
          </div>
        </header>

        {/* Settings overview */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            [
              "Location",
              settingsData.location.isLocationRestrictionEnabled
                ? "Enabled"
                : "Disabled",
            ],
            [
              "Ordering",
              settingsData.ordering.acceptOrders ? "Enabled" : "Disabled",
            ],
            [
              "Currency",
              settingsData.regional.currencyCode +
                " · " +
                settingsData.regional.currencySymbol,
            ],
            [
              "QR Ordering",
              settingsData.tableQr.enableQrOrdering ? "Enabled" : "Disabled",
            ],
          ].map(([label, value]) => (
            <div
              key={label}
              className="rounded-xl border border-neutral-200 bg-white p-4"
            >
              <p className="text-xs text-neutral-500">{label}</p>
              <p className="mt-2 text-sm font-semibold text-neutral-900">
                {value}
              </p>
            </div>
          ))}
        </div>

        {/* Settings sections */}
        <FormProvider {...methods}>
          <form
            id="settings-form"
            onSubmit={methods.handleSubmit(onSubmit)}
            className="space-y-6"
          >
            <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-2">
              {/* Left column */}
              <div className="min-w-0 space-y-5">
                <Location settingsData={settingsData} />
                <OrderingSettings settingsData={settingsData} />
                <BrandingSettings settingsData={settingsData} />
              </div>

              {/* Right column */}
              <div className="min-w-0 space-y-5">
                <RegionalSettings settingsData={settingsData} />
                <ReceiptSettings settingsData={settingsData} />
                <TableQrSettings settingsData={settingsData} />
                <DomainSettings settingsData={settingsData} />
              </div>
            </div>

            <div className="flex flex-col justify-between gap-3 border-t border-neutral-200 py-5 sm:flex-row sm:items-center">
              <p className="text-xs text-neutral-400">
                Changes will be applied to your restaurant configuration.
              </p>
              <button
                form="settings-form"
                type="submit"
                className="flex items-center justify-center gap-2 rounded-lg bg-black px-6 py-3 text-sm font-medium text-white hover:bg-neutral-800"
              >
                <Save size={16} />
                Save Settings
              </button>
            </div>
          </form>
        </FormProvider>
      </div>
    </div>
  );
}
