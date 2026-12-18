"use client";

import { useGetTempleInfo } from "@/hooks/jyotirling.hook";
import FetchBtn from "../FetchBtn";

function TempleInfo({ linga }) {
  const {
    _id,
    name,
    hindiName,
    meaning,
    shortSummary,
    history,
    architecture,
    darshanInfo,
  } = linga || {};

  const {
    timings = [],
    aartiTimings = [],
    dressCode,
    vipDarshanAvailable,
    officialWebsite,
  } = darshanInfo || {};

  const { mutate, isPending, isError } = useGetTempleInfo();

  const hasData = Boolean(
    hindiName ||
    meaning ||
    shortSummary ||
    history ||
    architecture ||
    timings.length > 0 ||
    aartiTimings.length > 0 ||
    dressCode?.male ||
    dressCode?.female ||
    vipDarshanAvailable ||
    officialWebsite,
  );

  return (
    <section className="card bg-base-200 border border-base-300 shadow-sm">
      <div className="card-body p-4 sm:p-6 gap-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h4 className="card-title text-xl font-bold">Temple Information</h4>
            {(hindiName || name) && (
              <p className="text-sm opacity-75 mt-0.5">
                {hindiName && <span className="font-medium">{hindiName}</span>}
                {hindiName && meaning ? " • " : ""}
                {meaning && <span>{meaning}</span>}
              </p>
            )}
          </div>

          <FetchBtn
            isError={isError}
            isPending={isPending}
            data={hasData}
            onClick={() => mutate(_id)}
          />
        </div>

        {hasData ? (
          <div className="space-y-5">
            {shortSummary && (
              <p className="text-sm leading-relaxed opacity-90">
                {shortSummary}
              </p>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {history && (
                <div className="card bg-base-100 border border-base-300 shadow-sm">
                  <div className="card-body p-4 gap-2">
                    <span className="badge badge-soft badge-primary badge-sm font-semibold">
                      History
                    </span>
                    <p className="text-sm opacity-80 leading-relaxed whitespace-pre-line">
                      {history}
                    </p>
                  </div>
                </div>
              )}

              {architecture && (
                <div className="card bg-base-100 border border-base-300 shadow-sm">
                  <div className="card-body p-4 gap-2">
                    <span className="badge badge-soft badge-secondary badge-sm font-semibold">
                      Architecture
                    </span>
                    <p className="text-sm opacity-80 leading-relaxed whitespace-pre-line">
                      {architecture}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {darshanInfo && (
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="badge badge-soft badge-accent badge-sm font-semibold">
                    Darshan &amp; Aarti Info
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {timings.length > 0 && (
                    <div className="card bg-base-100 border border-base-300 shadow-sm">
                      <div className="card-body p-4 gap-2">
                        <h5 className="font-semibold text-sm">
                          Darshan Timings
                        </h5>
                        <ul className="space-y-1 text-xs opacity-80">
                          {timings.map((time, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <span className="text-primary">•</span>
                              <span>{time}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}

                  {aartiTimings.length > 0 && (
                    <div className="card bg-base-100 border border-base-300 shadow-sm">
                      <div className="card-body p-4 gap-2">
                        <h5 className="font-semibold text-sm">Aarti Timings</h5>
                        <div className="divide-y divide-base-300 text-xs">
                          {aartiTimings.map((aarti, idx) => (
                            <div
                              key={`${aarti.name}-${idx}`}
                              className="flex items-center justify-between gap-2 py-1.5 first:pt-0 last:pb-0"
                            >
                              <span className="font-medium">{aarti.name}</span>
                              <span className="badge badge-outline badge-xs shrink-0 py-2">
                                {aarti.timing}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {(dressCode?.male ||
                  dressCode?.female ||
                  vipDarshanAvailable ||
                  officialWebsite) && (
                  <div className="card bg-base-100 border border-base-300 shadow-sm">
                    <div className="card-body p-4 gap-3 text-xs">
                      {(dressCode?.male || dressCode?.female) && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {dressCode?.male && (
                            <p>
                              <strong className="opacity-90">
                                Dress Code (Men):
                              </strong>{" "}
                              <span className="opacity-75">
                                {dressCode.male}
                              </span>
                            </p>
                          )}
                          {dressCode?.female && (
                            <p>
                              <strong className="opacity-90">
                                Dress Code (Women):
                              </strong>{" "}
                              <span className="opacity-75">
                                {dressCode.female}
                              </span>
                            </p>
                          )}
                        </div>
                      )}

                      {vipDarshanAvailable && (
                        <p className="border-t border-base-300 pt-2">
                          <strong className="opacity-90">
                            VIP / Sugam Darshan:
                          </strong>{" "}
                          <span className="opacity-75">
                            {vipDarshanAvailable}
                          </span>
                        </p>
                      )}

                      {officialWebsite && (
                        <p className="border-t border-base-300 pt-2">
                          <strong className="opacity-90">
                            Official Website:
                          </strong>{" "}
                          <a
                            href={officialWebsite}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="link link-primary break-all"
                          >
                            {officialWebsite}
                          </a>
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        ) : (
          <div className="rounded-box bg-base-100 border border-dashed border-base-300 p-6 text-center text-sm opacity-70">
            No temple information saved yet. Click <strong>Fetch</strong> to
            load details.
          </div>
        )}
      </div>
    </section>
  );
}

export default TempleInfo;
