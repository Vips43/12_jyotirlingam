"use client";

import Image from "next/image";
import Link from "next/link";
import React from "react";

function Cards({ data, isPending }) {
  return (
    <div className="px-5">
      <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,15rem),1fr))] gap-2">
        {isPending ? (
          <div className="col-span-full flex justify-center py-10">
            <span className="loading loading-spinner loading-lg"></span>
          </div>
        ) : (
          data?.map((d) => (
            <div
              key={d._id}
              className="card bg-base-200 shadow-md overflow-hidden rounded-none"
            >
              {d?.heroImg?.length > 0 && (
                <figure className="relative h-48 w-full">
                  <Image
                    src={d.heroImg[0]}
                    alt={d.name || "Jyotirlinga Temple"}
                    fill
                    loading="eager"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover"
                  />
                </figure>
              )}

              <div className="card-body justify-between px-2">
                <h2 className="card-title">{d.name}</h2>
                {d.hindiName && (
                  <p className="text-sm opacity-75">{d.hindiName}</p>
                )}

                <div className="card-actions justify-end align-items-end">
                  <Link
                    href={`/jyotirlingam/${d.slug}`}
                    className="btn btn-outline btn-xs"
                  >
                    Explore Temple
                  </Link>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Cards;
