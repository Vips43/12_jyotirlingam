import connectDB from "@/lib/connectDB";
import Jyotirling from "@/models/jyotirlingam.model";
import { NextResponse } from "next/server";

const JYOTIRLINGAS = [
  { order: 1, name: "Somnath Temple", slug: "somnath-temple" },
  { order: 2, name: "Mallikarjuna Temple", slug: "mallikarjuna-temple" },
  { order: 3, name: "Mahakaleshwar Temple", slug: "mahakaleshwar-temple" },
  { order: 4, name: "Omkareshwar Temple", slug: "omkareshwar-temple" },
  { order: 5, name: "Kedarnath Temple", slug: "kedarnath-temple" },
  { order: 6, name: "Bhimashankar Temple", slug: "bhimashankar-temple" },
  {
    order: 7,
    name: "Kashi Vishwanath Temple",
    slug: "kashi-vishwanath-temple",
  },
  { order: 8, name: "Trimbakeshwar Temple", slug: "trimbakeshwar-temple" },
  { order: 9, name: "Baidyanath Temple", slug: "baidyanath-temple" },
  { order: 10, name: "Nageshwar Temple", slug: "nageshwar-temple" },
  { order: 11, name: "Ramanathaswamy Temple", slug: "ramanathaswamy-temple" },
  { order: 12, name: "Grishneshwar Temple", slug: "grishneshwar-temple" },
];
export const GET = async () => {
  await connectDB();
  const created = await Jyotirling.insertMany(JYOTIRLINGAS);

  return NextResponse.json({
    success: true,
    data: created,
  });
};
