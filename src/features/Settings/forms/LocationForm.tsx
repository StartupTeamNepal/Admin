import { useState } from "react";
import { useForm, useFormContext } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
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

import Toggle from "../components/Toggle";
import { MapPin, Settings } from "lucide-react";

import { type Settings as SettingsType } from "../api/links";


export default function LocationForm({
  settingsData,
}: {
  settingsData: SettingsType;
}) {

  const {
    register,
    control,
    formState: { errors },
  } = useFormContext<SettingsType>();
  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>
          <MapPin className="mr-2 inline-block h-4 w-4" />
          Location
        </CardTitle>
        <CardDescription>
          Set location restriction and delivery radius
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Toggle
            label="Enable Location Restriction"
            defaultChecked={settingsData.location.isLocationRestrictionEnabled}
            {...register("location.isLocationRestrictionEnabled")}
          />
        </div>
        <div className="mt-3 border-t border-neutral-100 pt-4 space-y-2">
          <Label
            htmlFor="allowedOrderDistanceMeters"
            className="text-xs font-medium text-neutral-500"
          >
            Delivery Radius (in meters)
          </Label>
          <Input
            id="allowedOrderDistanceMeters"
            type="number"
            placeholder="Enter delivery radius in kilometers"
            {...register("location.allowedOrderDistanceMeters", {
              required: true,
              min: 0,
              max: 100000,
            })}
            defaultValue={settingsData.location.allowedOrderDistanceMeters}
          />
          {errors.location?.allowedOrderDistanceMeters && (
            <p className="text-xs text-red-500">
              {errors.location.allowedOrderDistanceMeters.type === "required" &&
                "Delivery radius is required."}
              {errors.location.allowedOrderDistanceMeters.type === "min" &&
                "Delivery radius must be at least 0."}
              {errors.location.allowedOrderDistanceMeters.type === "max" &&
                "Delivery radius must be at most 100000."}
            </p>
          )}
          <p className="mt-4 text-sm text-neutral-400">
            {settingsData.location.isLocationRestrictionEnabled
              ? "Restriction is currently enabled"
              : "Restriction is currently disabled."}
          </p>
        </div>
        <div className="flex  justify-between gap-4 ">
          <div className="mt-3 border-t border-neutral-100 pt-4 space-y-2">
            <Label
              htmlFor="latitude"
              className="text-xs font-medium text-neutral-500"
            >
              Latitude
            </Label>
            <Input
              id="latitude"
              type="number"
              placeholder="Enter latitude"
              {...register("location.latitude", {
                required: true,
                min: -90,
                max: 90,
              })}
              defaultValue={settingsData.location.latitude || 20.5937}
            />
            {errors.location?.latitude && (
              <p className="text-xs text-red-500">
                {errors.location.latitude.type === "required" &&
                  "Latitude is required."}
                {errors.location.latitude.type === "min" &&
                  "Latitude must be at least -90."}
                {errors.location.latitude.type === "max" &&
                  "Latitude must be at most 90."}
              </p>
            )}
          </div>
          <div className="mt-3 border-t border-neutral-100 pt-4 space-y-2">
            <Label
              htmlFor="longitude"
              className="text-xs font-medium text-neutral-500"
            >
              Longitude
            </Label>
            <Input
              id="longitude"
              type="number"
              placeholder="Enter longitude"
              {...register("location.longitude", {
                required: true,
                min: -180,
                max: 180,
              })}
              defaultValue={settingsData.location.longitude || 78.9629}
            />
            {errors.location?.longitude && (
              <p className="text-xs text-red-500">
                {errors.location.longitude.type === "required" &&
                  "Longitude is required."}
                {errors.location.longitude.type === "min" &&
                  "Longitude must be at least -180."}
                {errors.location.longitude.type === "max" &&
                  "Longitude must be at most 180."}
              </p>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

