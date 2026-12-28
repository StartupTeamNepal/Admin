import { useFormContext, useWatch } from "react-hook-form";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Palette, } from "lucide-react";

import { type Settings } from "../api/links";
import { Label } from "radix-ui";

export default function BrandingForm({
  settingsData,
}: {
  settingsData: Settings;
}) {
  const {
    register,
    control,
    formState: { errors },
  } = useFormContext<Settings>();

  const [primaryColor, secondaryColor, accentColor] = useWatch({
    control,
    name: [
      "branding.primaryColor",
      "branding.secondaryColor",
      "branding.accentColor",
    ],
  });
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <Palette className="mr-2 inline-block h-4 w-4" />
          Branding
        </CardTitle>
        <CardDescription>
          Personalise your restaurant's appearance.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div key={settingsData.branding.primaryColor} className="space-y-2">
            <label htmlFor="primaryColor" className="text-xs font-medium text-neutral-500">
              Primary Color
            </label>
            <div className="flex items-center gap-2 rounded-lg border border-neutral-200 p-2">
              <input
                id="primaryColor"
                type="color"
                defaultValue={settingsData.branding.primaryColor}
                {...register("branding.primaryColor")}
                className="h-7 w-8 cursor-pointer"
              />
              <span className="text-sm">{primaryColor}</span>
            </div>
          </div>

          <div key={settingsData.branding.secondaryColor} className="space-y-2">
            <label htmlFor="secondaryColor" className="text-xs font-medium text-neutral-500">
              Secondary Color
            </label>
            <div className="flex items-center gap-2 rounded-lg border border-neutral-200 p-2">
              <input
                id="secondaryColor"
                type="color"
                {...register("branding.secondaryColor")}
                defaultValue={settingsData.branding.secondaryColor}
                className="h-7 w-8 cursor-pointer"
              />
              <span className="text-sm">{secondaryColor}</span>
            </div>
          </div>

          <div key={settingsData.branding.accentColor} className="space-y-2">
            <label htmlFor="accentColor" className="text-xs font-medium text-neutral-500">
              Accent Color
            </label>
            <div className="flex items-center gap-2 rounded-lg border border-neutral-200 p-2">
              <input
                id="accentColor"
                type="color"
                defaultValue={settingsData.branding.accentColor}
                {...register("branding.accentColor")}
                className="h-7 w-8 cursor-pointer"
              />
              <span className="text-sm">{accentColor}</span>
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="themeMode" className="text-xs font-medium text-neutral-500">
              Theme Mode
            </label>
            <div className="flex items-center gap-2 rounded-lg border border-neutral-200 p-2">
              <select
                defaultValue={settingsData.branding.defaultThemeMode || "Light"}
                {...register("branding.defaultThemeMode")}
                className="bg-transparent text-sm"
              >
                <option value="Light">Light</option>
                <option value="Dark">Dark</option>
                <option value="System">System</option>
              </select>
            </div>
          </div>
        </div>

        <div className="mt-4 space-y-3">
          <div className="flex flex-col gap-2">
            <label htmlFor="tagline" className="text-xs font-medium text-neutral-500">
              Tagline
            </label>
            <Input
              id="tagline"
              placeholder="Tagline"
              {...register("branding.tagline")}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="coverImage" className="text-xs font-medium text-neutral-500">
              Cover Image URL
            </label>
            <Input
              id="coverImage"
              placeholder="Cover Image URL"
              {...register("branding.coverImageUrl")}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="website" className="text-xs font-medium text-neutral-500">
              Website URL
            </label>
            <Input
              id="website"
              placeholder="Website URL"
              {...register("branding.websiteUrl")}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="whatsapp" className="text-xs font-medium text-neutral-500">
              WhatsApp Number
            </label>
            <Input
              id="whatsapp"
              placeholder="WhatsApp Number"
              {...register("branding.whatsAppNumber")}
              className="w-full rounded-lg border border-neutral-200 p-3 text-sm outline-none focus:border-black"
            />
          </div>
        </div>

        <div className="mt-4 border-t border-neutral-100 pt-4 ">
          <p className="mb-3 text-xs font-medium text-neutral-500">
            Social Media
          </p>

          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-2">
              <label className="text-xs font-medium text-neutral-500" htmlFor="facebook">
                Facebook
              </label>
              <Input
                id="facebook"
                placeholder="Facebook"
                {...register("branding.facebookUrl")}
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="instagram" className="text-xs font-medium text-neutral-500">
                Instagram
              </label>
              <Input
                id="instagram"
                placeholder="Instagram"
                {...register("branding.instagramUrl")}
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="tiktok" className="text-xs font-medium text-neutral-500">
                TikTok
              </label>
              <Input
                id="tiktok"
                placeholder="TikTok"
                {...register("branding.tikTokUrl")}
              />
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
