"use client";

import { useGetTirthAndFestival } from "@/hooks/jyotirling.hook";
import FetchBtn from "../FetchBtn";
import { dateFormater } from "@/utils/helperFns";

function TirthAndFestival({ data, id }) {
  const tirthAndFestival = data?.tirthAndFestival || {};
  const {
    festivals = [],
    nearby_tirths = [],
    modelUsed,
    updatedAt,
  } = tirthAndFestival || {};

  const { mutate, isPending, isError } = useGetTirthAndFestival();
  const hasData = festivals?.length > 0 || nearby_tirths?.length > 0;
  console.log(tirthAndFestival);
  return (
    <section className="card bg-base-200 border border-base-300 shadow-sm">
      <div className="card-body p-4 sm:p-6 gap-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h4 className="card-title text-xl font-bold">
              Mainly celebrated Tirth &amp; Festivals
            </h4>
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

        {hasData ? (
          <div className="space-y-6">
            {festivals.length > 0 && (
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="badge badge-soft badge-primary badge-sm font-semibold">
                    Major Festivals
                  </span>
                  <span className="text-xs opacity-50">
                    {festivals.length} festivals
                  </span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                  {festivals.map((fest, idx) => (
                    <div
                      key={`${fest.name}-${idx}`}
                      className="card bg-base-100 border border-base-300 shadow-sm"
                    >
                      <div className="card-body p-4 gap-2">
                        <div className="flex items-start justify-between gap-2">
                          <h5 className="card-title text-base leading-snug">
                            {fest.name}
                          </h5>
                          {fest.celebratedOn && (
                            <span className="badge badge-outline badge-xs shrink-0 py-2">
                              {fest.celebratedOn}
                            </span>
                          )}
                        </div>
                        {fest.significance && (
                          <p className="text-xs opacity-80 leading-relaxed">
                            {fest.significance}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {nearby_tirths.length > 0 && (
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="badge badge-soft badge-accent badge-sm font-semibold">
                    Nearby Tirths
                  </span>
                  <span className="text-xs opacity-50">
                    {nearby_tirths.length} places
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {nearby_tirths.map((tirth, idx) => (
                    <div
                      key={`${tirth.name}-${idx}`}
                      className="card bg-base-100 border border-base-300 shadow-sm"
                    >
                      <div className="card-body p-4 gap-2">
                        <div className="flex items-start justify-between gap-2">
                          <h5 className="card-title text-base leading-snug">
                            {tirth.name}
                          </h5>
                          {tirth.distance && (
                            <span className="badge badge-outline badge-xs shrink-0 py-2">
                              {tirth.distance}
                            </span>
                          )}
                        </div>
                        {tirth.description && (
                          <p className="text-xs opacity-80 leading-relaxed">
                            {tirth.description}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="rounded-box bg-base-100 border border-dashed border-base-300 p-6 text-center text-sm opacity-70">
            No tirth or festival details saved yet. Click <strong>Fetch</strong>{" "}
            to load them.
          </div>
        )}
      </div>
    </section>
  );
}

export default TirthAndFestival;
