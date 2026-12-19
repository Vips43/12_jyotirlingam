"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import TempleSkeleton from "@/components/TempleSkeleton";
import { useGetJyotirlingas } from "@/hooks/jyotirling.hook";

const Locations = dynamic(() => import("@/components/jyotirling/Locations"), {
  loading: () => <div className="skeleton h-32 w-full rounded-box" />,
});
const SeasonalInfo = dynamic(
  () => import("@/components/jyotirling/SeasonalInfo"),
  {
    loading: () => <div className="skeleton h-32 w-full rounded-box" />,
  },
);
const TempleInfo = dynamic(() => import("@/components/jyotirling/TempleInfo"), {
  loading: () => <div className="skeleton h-48 w-full rounded-box" />,
});
const Accommodation = dynamic(
  () => import("@/components/jyotirling/Accommodation"),
  {
    loading: () => <div className="skeleton h-48 w-full rounded-box" />,
  },
);
const TirthAndFestival = dynamic(
  () => import("@/components/jyotirling/TirthAndFestival"),
  {
    loading: () => <div className="skeleton h-48 w-full rounded-box" />,
  },
);

export default function TempleDetails({ slug }) {
  const { data, isPending, isError, error } = useGetJyotirlingas();

  if (isError) {
    return <p className="text-error p-4">Error: {error.message}</p>;
  }

  const linga = data?.find((d) => d.slug === slug);

  return (
    <div className="container mx-auto p-4 space-y-6">
      {isPending ? (
        <TempleSkeleton />
      ) : !linga ? (
        <p className="p-4">Temple not found.</p>
      ) : (
        <div className="space-y-6">
          {linga?.heroImg?.[0] && (
            <div className="relative w-full h-[50dvh] rounded-box overflow-hidden bg-base-200">
              <Image
                src={linga.heroImg[0]}
                alt={linga.name}
                fill
                priority
                quality={75}
                sizes="(max-width: 768px) 100vw, 70vw"
                className="object-contain"
              />
            </div>
          )}

          <h2 className="h2">{linga.name}</h2>

          <Locations location={linga?.location || {}} id={linga._id} />
          <TirthAndFestival data={linga || {}} id={linga._id} />
          <SeasonalInfo season={linga?.season} id={linga._id} />
          <TempleInfo linga={linga} />
          <Accommodation acc={linga?.accommodation} id={linga._id} />
        </div>
      )}
    </div>
  );
}
