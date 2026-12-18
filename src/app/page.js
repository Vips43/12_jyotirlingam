"use client";
import Cards from "@/components/jyotirling/Cards";
import { useGetJyotirlingas } from "@/hooks/jyotirling.hook";

function Home() {
  const { data, isPending } = useGetJyotirlingas();

  return (
    <div className="container mx-auto p-4">
      <section>
        {/* Responsive grid: 1 col mobile, 2 cols tablet, 3 cols desktop */}
        <Cards data={data} isPending={isPending} />
      </section>
    </div>
  );
}

export default Home;
