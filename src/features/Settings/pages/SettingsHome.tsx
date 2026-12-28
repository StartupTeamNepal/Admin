"use client";

import { useCallback, useEffect, useState } from "react";
import { Save } from "lucide-react";
import { useForm, type SubmitHandler, FormProvider } from "react-hook-form";
import { toast } from "sonner";
import {
  getSettings,
  updateSettings,
  type Settings as SettingsType,
} from "../api/links";
import Location from "../components/LocationSettings";
import RegionalSettings from "../components/RegionalSettings";
import OrderingSettings from "../components/OrderingSettings";
import BrandingSettings from "../components/BrandingSettings";
import TableQrSettings from "../components/TableQrSettings";
import DomainSettings from "../components/DomainSettings";
import ReceiptSettings from "../components/ReceiptSettings";

const SECTIONS = [
  { key: "location", label: "Location", Component: Location },
  { key: "ordering", label: "Ordering", Component: OrderingSettings },
  { key: "branding", label: "Branding", Component: BrandingSettings },
  { key: "regional", label: "Regional", Component: RegionalSettings },
  { key: "receipt", label: "Receipts", Component: ReceiptSettings },
  { key: "tableQr", label: "Table QR", Component: TableQrSettings },
  { key: "domain", label: "Domain", Component: DomainSettings },
];

const errorMessage = (error: any, fallback: string) =>
  error?.response?.data?.message || fallback;

export default function SettingsPage() {
  const [settingsData, setSettingsData] = useState<SettingsType>();
  const [active, setActive] = useState("location");
  const methods = useForm<SettingsType>({ values: settingsData });
  const { isDirty, isSubmitting } = methods.formState;

  const onSubmit: SubmitHandler<SettingsType> = async (data) => {
    try {
      const response = await updateSettings(data);
      if (!response.success) {
        toast.error("Couldn't save settings: " + response.message);
        return;
      }
      setSettingsData(response.data);
      methods.reset(response.data);
      toast.success("Settings saved");
    } catch (error) {
      console.error("Error updating settings:", error);
      toast.error(errorMessage(error, "Couldn't save settings. Please try again."));
    }
  };

  // Open the tab that holds the first validation error
  const onInvalid = (errors: object) => {
    const section = SECTIONS.find((s) => s.key in errors);
    if (section) setActive(section.key);
    toast.error("Check the highlighted fields");
  };

  const fetchSettings = useCallback(async () => {
    try {
      const response = await getSettings();
      if (response.success) setSettingsData(response.data);
      else toast.error("Couldn't load settings: " + response.message);
    } catch (error) {
      console.error("Error fetching settings:", error);
      toast.error(errorMessage(error, "Couldn't load settings. Please refresh."));
    }
  }, []);

  useEffect(() => {
    fetchSettings();
  }, [fetchSettings]);

  if (!settingsData) {
    return (
      <div className="w-full animate-pulse space-y-6 p-4 sm:p-8" aria-label="Loading settings">
        <div className="h-8 w-56 rounded bg-neutral-200" />
        <div className="h-96 rounded-xl bg-neutral-100" />
      </div>
    );
  }

  const status: Record<string, boolean> = {
    location: settingsData.location.isLocationRestrictionEnabled,
    ordering: settingsData.ordering.acceptOrders,
    tableQr: settingsData.tableQr.enableQrOrdering,
  };

  return (
    <div className="flex min-h-screen w-full flex-col px-3 pt-3 sm:px-5 sm:pt-4">
      <header className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <h1 className="text-2xl font-semibold tracking-tight text-neutral-900">
          Restaurant settings
        </h1>
        <p className="text-sm text-neutral-500">
          Currency: {settingsData.regional.currencyCode} (
          {settingsData.regional.currencySymbol})
        </p>
      </header>

      <FormProvider {...methods}>
        <form
          onSubmit={methods.handleSubmit(onSubmit, onInvalid)}
          className="flex flex-1 flex-col"
        >
          <div className="flex flex-1 flex-col gap-4">
            <nav
              aria-label="Settings sections"
              className="sticky top-0 z-10 flex w-full gap-1 overflow-x-auto overflow-y-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden border-b border-neutral-200 bg-white"
            >
              {SECTIONS.map(({ key, label }) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActive(key)}
                  aria-current={active === key ? "page" : undefined}
                  className={`flex shrink-0 items-center gap-2 whitespace-nowrap border-b-2 px-4 py-3 text-sm ${
                    active === key
                      ? "border-neutral-900 font-medium text-neutral-900"
                      : "border-transparent text-neutral-500 hover:text-neutral-900"
                  }`}
                >
                  {label}
                  {key in status && (
                    <span
                      title={status[key] ? "Enabled" : "Disabled"}
                      className={`h-2 w-2 rounded-full ${
                        status[key] ? "bg-emerald-500" : "bg-neutral-300"
                      }`}
                    >
                      <span className="sr-only">
                        {status[key] ? "Enabled" : "Disabled"}
                      </span>
                    </span>
                  )}
                </button>
              ))}
            </nav>

            {/* All sections stay mounted so unsaved edits survive tab changes */}
            <div className="w-full min-w-0">
              {SECTIONS.map(({ key, Component }) => (
                <div key={key} hidden={active !== key} className="[&>*]:w-full [&>*]:max-w-none">
                  <Component settingsData={settingsData} />
                </div>
              ))}
            </div>
          </div>

          <div className="sticky bottom-0 z-10 mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-neutral-200 bg-white/90 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur">
            <p className="text-sm text-neutral-500" aria-live="polite">
              {isDirty ? "You have unsaved changes" : "All changes saved"}
            </p>
            <div className="ml-auto flex gap-2">
              <button
                type="button"
                onClick={() => methods.reset()}
                disabled={!isDirty || isSubmitting}
                className="rounded-lg px-4 py-2 text-sm font-medium text-neutral-600 hover:bg-neutral-100 disabled:opacity-40"
              >
                Discard
              </button>
              <button
                type="submit"
                disabled={!isDirty || isSubmitting}
                className="flex items-center gap-2 rounded-lg bg-neutral-900 px-5 py-2 text-sm font-medium text-white hover:bg-neutral-700 disabled:opacity-40"
              >
                <Save size={16} />
                {isSubmitting ? "Saving…" : "Save changes"}
              </button>
            </div>
          </div>
        </form>
      </FormProvider>
    </div>
  );
}