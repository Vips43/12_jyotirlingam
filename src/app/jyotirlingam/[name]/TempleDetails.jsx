"use client";

import Accommodation from "@/components/jyotirling/Accommodation";
import Locations from "@/components/jyotirling/Locations";
import SeasonalInfo from "@/components/jyotirling/SeasonalInfo";
import TempleInfo from "@/components/jyotirling/TempleInfo";
import TirthAndFestival from "@/components/jyotirling/TirthAndFestival";
import TravelGuide from "@/components/jyotirling/TravelGuide";
import TempleSkeleton from "@/components/TempleSkeleton";
import { useGetJyotirlingas } from "@/hooks/jyotirling.hook";
import Image from "next/image";

export default function TempleDetails({ slug }) {
  const { data, isPending, isError, error } = useGetJyotirlingas();

  if (isError) {
    return <p className="text-error p-4">Error: {error.message}</p>;
  }

  // Keep undefined when not found (do NOT use `|| {}`, because `{}` is truthy)
  const linga = data?.find((d) => d.slug === slug);

  return (
    <div className="container mx-auto p-4 ">
      {isError ? (
        <div className="rounded-box bg-red-400/40 border border-dashed border-red-300 p-6 text-red-400 text-center text-sm opacity-70">
          {error.message}
        </div>
      ) : isPending ? (
        <TempleSkeleton />
      ) : !linga ? (
        <p className="p-4">Temple not found.</p>
      ) : (
        <div className="space-y-2">
          <Image
            src={linga?.heroImg?.[0]}
            alt={linga?.name}
            width={300}
            height={200}
            priority
            quality={[100, 75]}
            sizes="100vw"
            className="w-full h-[50dvh] object-contain"
          />
          <h2 className="h3 my-5 ">{linga.name}</h2>

          <TempleInfo linga={linga || {}} id={linga._id} />
          <Locations location={linga?.location || {}} id={linga._id} />
          <SeasonalInfo season={linga?.season || {}} id={linga._id} />
          <TravelGuide travelPlan={linga?.travelPlan || {}} id={linga._id} />
          <Accommodation acc={linga?.accommodation || {}} id={linga._id} />
          <TirthAndFestival
            acc={linga?.tirthAndFestival || {}}
            id={linga._id}
          />
        </div>
      )}
      
    </div>
  );
}
