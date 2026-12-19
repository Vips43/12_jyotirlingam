"use client";
import { useGetJyotirlingas } from "@/hooks/jyotirling.hook";
import { useState } from "react";
import TempleDetails from "./jyotirlingam/[name]/TempleDetails";

function Home() {
  const { data, isPending, isError, error } = useGetJyotirlingas();
  const [selected, setSelected] = useState(null);

  return (
    <div className="container mx-auto grid grid-cols-7 grid-rows-[auto_1fr] gap-4 p-4 h-[calc(100dvh-4rem)] overflow-hidden">
      <section className="col-span-full my-2">
        <h3 className="h3">12 Jyotirlingas</h3>
        <p>
          The most sacred shrines of Lord Shiva in India, representing
          manifestations of his infinite "pillar of light".
        </p>
      </section>

      <section className="col-span-1 md:col-span-2 bg-neutral-800 p-0 md:p-2 rounded-box min-h-0 overflow-y-auto">
        <ul className="flex flex-col gap-2">
          {isPending ? (
            ""
          ) : isError ? (
            <p>{error.message}</p>
          ) : (
            data?.map((j, i) => (
              <li key={j._id}>
                <button
                  className="btn btn-link btn-primary justify-start text-left"
                  onClick={() => setSelected(j.slug)}
                >
                  <b>{i + 1}</b> <span className="hidden md:inline-block">. {j.name}</span>
                </button>
              </li>
            ))
          )}
        </ul>
      </section>

      <section className="col-span-6 md:col-span-5 min-h-0 overflow-y-auto p-0 md:pr-2">
        {!selected ? "" : <TempleDetails slug={selected} />}
      </section>
    </div>
  );
}

export default Home;