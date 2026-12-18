"use client";

import { useGetLocations } from "@/hooks/jyotirling.hook";
import FetchBtn from "../FetchBtn";

export default function Locations({ location, id }) {
  const { city, district, state, coordinates } = location || {};

  const { mutate, isPending, isError } = useGetLocations();

  const hasCoords = coordinates?.lat != null && coordinates?.lng != null;

  const mapUrl = hasCoords
    ? `https://www.openstreetmap.org/export/embed.html?bbox=${coordinates.lng - 0.02}%2C${coordinates.lat - 0.02}%2C${coordinates.lng + 0.02}%2C${coordinates.lat + 0.02}&layer=mapnik&marker=${coordinates.lat}%2C${coordinates.lng}`
    : null;

  return (
    <div className="card bg-base-200 border border-base-300">
      <div className="card-body p-4 gap-3">
        <div className="flex items-center justify-between">
          <h3 className="card-title text-base">Location</h3>
          <FetchBtn
            data={city}
            onClick={() => mutate(id)}
            isPending={isPending}
            isError={isError}
          />
        </div>
        {isPending ? (
          <div className="skeleton h-32 w-full"></div>
        ) : !city ? (
          <p className="text-sm opacity-60">No location data yet.</p>
        ) : (
          <>
            <div className="text-sm flex flex-wrap gap-x-4 gap-y-1">
              <h4 className="w-full h4">Temple is located in </h4>
              <span className="bg-neutral-700 p-2">
                <b>City:</b> <span className="text-amber-600">{city}</span>
              </span>
              <span className="bg-neutral-700 p-2">
                <b>District:</b>{" "}
                <span className="text-green-600">{district}</span>
              </span>
              <span className="bg-neutral-700 p-2">
                <b>State:</b> <span className="text-fuchsia-600">{state}</span>
              </span>
            </div>

            {hasCoords && (
              <iframe
                title="Temple Location Map"
                src={mapUrl}
                className="w-full h-58 border-0 rounded-lg"
                loading="lazy"
              />
            )}
          </>
        )}
      </div>
    </div>
  );
}
