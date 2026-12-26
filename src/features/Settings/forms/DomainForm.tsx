import { useFormContext } from "react-hook-form";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import SelectField from "../components/SelectField";

import Toggle from "../components/Toggle";
import { Link2, MapPin, Globe } from "lucide-react";

import { type Settings } from "../api/links";

export default function DomainForm({
  settingsData,
}: {
  settingsData: Settings;
}) {
  const {
    register,
    control,
    formState: { errors },
  } = useFormContext<Settings>();

  const verified = (defaultValue: boolean) => (defaultValue ? "Verified" : "Not verified");
  const formatDate = (date: string | null) =>
    date ? new Date(date).toLocaleString() : "Never";
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <Globe className="mr-2 inline-block h-4 w-4" />
          Custom Domain
        </CardTitle>
        <CardDescription>
          Connect your own domain and check its status
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 gap-x-6 sm:grid-cols-2">
          <div className="space-y-2">
            <div className="flex flex-col gap-2">
              <Label>Custom Domain</Label>
              <Input
                type="text"
                placeholder="example.com"
                {...register("domain.customDomain")}
                defaultValue={settingsData.domain.customDomain || ""}
              />
            </div>
            <div className="mt-3 flex flex-col gap-2">
              <Label>Connection Type</Label>
              <select
                className="border-input bg-background h-9 w-full rounded-md border px-3 text-sm"
                {...register("domain.connectionType")}
                defaultValue={settingsData.domain.connectionType}
              >
                <option defaultValue="DnsRecords">DNS Records</option>
                <option defaultValue="Nameservers">Nameservers</option>
              </select>
            </div>
            <div className="mt-2">
              <Toggle
                label="Force HTTPS Redirect"
                {...register("domain.forceHttpsRedirect")}
                defaultChecked={settingsData.domain.forceHttpsRedirect}
              />
            </div>
            <div className="mt-3 flex flex-col gap-2">
              <Label>Verification Token</Label>
              <Input
                readOnly
                defaultValue={
                  settingsData.domain.verificationToken || "Not generated"
                }
              />
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex flex-col gap-2">
              <Label>Domain Status</Label>
              <Input readOnly defaultValue={settingsData.domain.status} />
            </div>

            <div className="mt-3 flex flex-col gap-2">
              <Label>SSL Status</Label>
              <Input readOnly defaultValue={settingsData.domain.sslStatus} />
            </div>
            <div className="mt-3 flex flex-col gap-2">
              <Label>TXT Record</Label>
              <Input
                readOnly
                defaultValue={verified(settingsData.domain.isTxtVerified)}
              />
            </div>
            <div className="mt-3 flex flex-col gap-2">
              {settingsData.domain.connectionType === "DnsRecords" ? (
                <>
                  <Label>DNS Routing</Label>
                  <Input
                    readOnly
                    defaultValue={verified(
                      settingsData.domain.isDnsRoutingVerified,
                    )}
                  />
                </>
              ) : (
                <>
                  <Label>Nameservers</Label>
                  <Input
                    readOnly
                    defaultValue={verified(
                      settingsData.domain.isNameserverVerified,
                    )}
                  />
                </>
              )}
            </div>
            <div className="mt-3 flex flex-col gap-2">
              <Label>Verified At</Label>
              <Input
                readOnly
                defaultValue={formatDate(settingsData.domain.verifiedAt)}
              />
            </div>
            <div className="mt-3 flex flex-col gap-2">
              <Label>Last Checked At</Label>
              <Input
                readOnly
                defaultValue={formatDate(settingsData.domain.lastCheckedAt)}
              />
            </div>
          </div>
        </div>
        {settingsData.domain.lastError && (
          <p className="text-destructive text-sm">
            {settingsData.domain.lastError}
          </p>
        )}
      </CardContent>
    </Card>
  );
}
