"use client";

import { useGetSeasonalInfo } from "@/hooks/jyotirling.hook";
import FetchBtn from "../FetchBtn";
import { dateFormater } from "@/utils/helperFns";

function SeasonalInfo({ season, id }) {
  const {
    best_time,
    peak_crowd,
    weather_notes,
    updatedAt,
    createdAt,
    modelUsed,
  } = season || {};
  const { mutate, isPending, isError } = useGetSeasonalInfo();

  const lastUpdated = updatedAt || createdAt;

  return (
    <div className="card bg-base-200 border border-base-300">
      <div className="card-body p-5 gap-4">
        {/* Top Bar: Title + Timestamp Badge + Action Button */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 ">
            <h4 className="h4 mb-0">Seasonal Guide</h4>
            {lastUpdated && (
              <span
                className="badge badge-ghost badge-sm tooltip cursor-pointer"
                data-tip={`Model Used: ${modelUsed}`}
              >
                Updated: {dateFormater(lastUpdated).dateAndTime}
              </span>
            )}
          </div>

          <FetchBtn
            isError={isError}
            isPending={isPending}
            data={best_time}
            onClick={() => mutate(id)}
          />
        </div>

        {/* Empty State vs 3-Column Visual Grid */}
        {!best_time ? (
          <div className="p-6 rounded-xl bg-base-100/60 border border-dashed border-base-300 text-center text-sm opacity-70">
            No seasonal data loaded yet. Click <b>Fetch</b> to get current
            weather & crowd insights.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {/* Tile 1: Best Time (Success / Emerald Accent) */}
            <StatsCard
              color={"badge-success"}
              text={"Best Time to Visit"}
              status={best_time}
            />

            {/* Tile 2: Peak Crowd (Warning / Amber Accent) */}
            <StatsCard
              color={"badge-warning"}
              text={"Peak Crowd & Rush"}
              status={peak_crowd}
            />

            {/* Tile 3: Weather & Packing (Info / Sky Accent) */}
            <StatsCard
              color={"badge-info"}
              text={"Weather & Packing"}
              status={weather_notes}
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default SeasonalInfo;

function StatsCard({ status, color, text }) {
  return (
    <div className="p-4 rounded-xl bg-base-100 border-l-4 border-warning flex flex-col gap-1.5">
      <span
        className={`badge ${color} badge-soft badge-xs uppercase font-bold`}
      >
        {text}
      </span>
      <p className="text-sm font-medium leading-relaxed mt-1">{status}</p>
    </div>
  );
}
