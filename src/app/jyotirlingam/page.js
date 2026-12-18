"use client";

import Cards from "@/components/jyotirling/Cards";
import { useGetJyotirlingas } from "@/hooks/jyotirling.hook";

function page() {
  const { data, isPending } = useGetJyotirlingas();
  return (
    <div>
      <h2>12 Jyotirlingas with sequence</h2>
      <Cards data={data} isPending={isPending} />
    </div>
  );
}

export default page;
