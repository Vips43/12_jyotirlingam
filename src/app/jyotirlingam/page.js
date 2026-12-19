"use client";

import Cards from "@/components/jyotirling/Cards";
import { useGetJyotirlingas } from "@/hooks/jyotirling.hook";
import Image from "next/image";

function page() {
  const { data, isPending } = useGetJyotirlingas();
  return (
    <div>
      <h2 className="h3 m-5 ">12 Jyotirlingas with sequence</h2>
      <Cards data={data} isPending={isPending} />
      <div>
        <ul className="space-y-2 hidden">
          {data?.map((d) => (
            <li key={d._id} className="bg-neutral-800 hover:bg-neutral-900 p-2">
              <div>
                <div className="flex gap-2 ">
                  <Image
                    src={d?.heroImg[0]}
                    alt={d.name}
                    width={150}
                    height={100}
                  />
                  <span>{d.name}</span>
                  <span>{d.hindiName}</span>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default page;
