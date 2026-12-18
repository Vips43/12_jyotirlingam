"use client";

import { useGetAccomodation } from "@/hooks/jyotirling.hook";
import FetchBtn from "../FetchBtn";
import { dateFormater } from "@/utils/helperFns";

function TierSection({ title, items = [], badgeClass }) {
  if (!items.length) return null;

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <span className={`badge badge-soft badge-sm font-semibold ${badgeClass}`}>
          {title}
        </span>
        <span className="text-xs opacity-50">{items.length} options</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {items.map((hotel, idx) => (
          <div
            key={`${hotel.name}-${idx}`}
            className="card bg-base-100 border border-base-300 shadow-sm hover:border-primary/40 transition-colors"
          >
            <div className="card-body p-4 gap-2.5">
              <div className="flex items-start justify-between gap-2">
                <h6 className="card-title text-base leading-snug">
                  {hotel.name}
                </h6>
                <span className="badge badge-outline badge-sm shrink-0 font-medium">
                  {hotel.priceRange}
                </span>
              </div>

              {hotel.distanceFromTemple && (
                <p className="text-xs opacity-70">
                  Distance from temple: {hotel.distanceFromTemple}
                </p>
              )}

              {hotel.highlights?.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {hotel.highlights.map((tag, i) => (
                    <span
                      key={i}
                      className="badge badge-ghost badge-xs px-2 py-2.5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              {hotel.bookingTip && (
                <div className="mt-auto pt-2 border-t border-base-300 text-xs opacity-80">
                  <span className="font-semibold">Tip:</span> {hotel.bookingTip}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Accommodation({ acc, id }) {
  const {
    luxury = [],
    midRange = [],
    budget = [],
    dharmashalaNote,
    modelUsed,
    updatedAt,
  } = acc || {};

  const { mutate, isPending, isError,error, } = useGetAccomodation();
  const hasData =
    luxury.length > 0 ||
    midRange.length > 0 ||
    budget.length > 0 ||
    Boolean(dharmashalaNote);

  return (
    <section className="card bg-base-200 border border-base-300 shadow-sm">
      <div className="card-body p-4 sm:p-6 gap-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h4 className="card-title text-xl font-bold">Accommodation</h4>
            {updatedAt && (
              <p className="text-xs opacity-60 mt-0.5">
                {dateFormater(updatedAt).dateAndTime}
                {modelUsed ? ` • ${modelUsed}` : ""}
              </p>
            )}
          </div>

          <FetchBtn
            isError={isError}
            isPending={isPending}
            data={hasData}
            onClick={() => mutate(id)}
          />
        </div>

        {isError? <div className="rounded-box bg-red-400/40 border border-dashed border-red-300 p-6 text-red-400 text-center text-sm opacity-70">{error.message}</div> : hasData ? (
          <div className="space-y-5">
            <TierSection
              title="Luxury"
              items={luxury}
              badgeClass="badge-primary"
            />
            <TierSection
              title="Mid-Range"
              items={midRange}
              badgeClass="badge-secondary"
            />
            <TierSection
              title="Budget"
              items={budget}
              badgeClass="badge-accent"
            />

            {dharmashalaNote && (
              <div className="alert alert-soft alert-info text-sm">
                <span>
                  <strong className="font-semibold">
                    Dharmashala / Bhakt Niwas:
                  </strong>{" "}
                  {dharmashalaNote}
                </span>
              </div>
            )}
          </div>
        ) : (
          <div className="rounded-box bg-base-100 border border-dashed border-base-300 p-6 text-center text-sm opacity-70">
            No accommodation details saved yet. Click <strong>Fetch</strong> to
            load stays.
          </div>
        )}
      </div>
    </section>
  );
}

export default Accommodation;