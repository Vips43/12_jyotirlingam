"use client";

import { useGetTravelPlan } from "@/hooks/jyotirling.hook";
import FetchBtn from "../FetchBtn";
import { dateFormater } from "@/utils/helperFns";

function TravelGuide({ travelPlan, id }) {
  const { mutate, data, isPending, isError, error } = useGetTravelPlan();

  // Immediately show freshly mutated data if available, otherwise fall back to DB prop
  const activePlan = data?.travelPlan || data?.travel || travelPlan || {};
  const {
    nearest_airport,
    nearest_railway,
    road_connectivity,
    local_transport,
    modelUsed,
    createdAt,
  } = activePlan;

  const hasData = Boolean(nearest_airport?.name || nearest_railway?.name);

  const modes = [
    {
      label: "By Air",
      badge: "badge-primary",
      item: nearest_airport,
    },
    {
      label: "By Train",
      badge: "badge-secondary",
      item: nearest_railway,
    },
    {
      label: "By Road",
      badge: "badge-accent",
      item: road_connectivity,
    },
    {
      label: "Local Transit",
      badge: "badge-info",
      item: local_transport,
    },
  ];

  return (
    <div className="card bg-base-200 border border-base-300">
      <div className="card-body p-5 gap-4">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <h4 className="h4 mb-0">How to Reach</h4>
            {modelUsed && (
              <p>
                <span
                  className="badge badge-ghost badge-xs tooltip cursor-pointer"
                  data-tip={`Model Used: ${modelUsed}`}
                >
                  Updated On: {dateFormater(createdAt).dateAndTime}
                </span>
              </p>
            )}
          </div>

          <FetchBtn
            isError={isError}
            isPending={isPending}
            data={nearest_airport?.name}
            onClick={() => mutate(id)}
          />
        </div>

        {/* Empty State vs 2x2 Connectivity Grid */}
        {isError ? (
          <div className="rounded-box bg-red-400/40 border border-dashed border-red-300 p-6 text-red-400 text-center text-sm opacity-70">
            {error.message}
          </div>
        ) : !hasData ? (
          <div className="p-6 rounded-xl bg-base-100/60 border border-dashed border-base-300 text-center text-sm opacity-70">
            No travel connectivity data saved yet. Click <b>Fetch</b> to load
            airport, railway, and local routes.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {modes.map(
              ({ label, badge, item }) =>
                item?.name && (
                  <div
                    key={label}
                    className="p-4 rounded-xl bg-base-100 border border-base-300 flex flex-col gap-2"
                  >
                    <div className="flex items-center justify-between gap-2 w-full">
                      <span
                        className={`badge ${badge} badge-soft badge-sm font-semibold shrink-0`}
                      >
                        {label}
                      </span>

                      {item.distance && (
                        <div
                          tabIndex={0}
                          role="button"
                          className="tooltip tooltip-top md:tooltip-left before:max-w-48 sm:before:max-w-52 before:whitespace-normal before:text-left before:wrap-break-word min-w-0 max-w-[65%] focus:outline-none"
                          data-tip={item.distance}
                        >
                          <span className="badge badge-outline badge-xs block truncate w-full text-left">
                            {item.distance}
                          </span>
                        </div>
                      )}
                    </div>

                    <h5 className="font-semibold text-base leading-snug">
                      {item.name}
                    </h5>

                    {item.route && (
                      <p className="text-xs opacity-80">
                        <strong>Route:</strong> {item.route}
                      </p>
                    )}

                    {item.info && (
                      <p className="text-xs bg-base-200/70 p-2 rounded-lg opacity-85">
                        💡 {item.info}
                      </p>
                    )}
                  </div>
                ),
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default TravelGuide;
