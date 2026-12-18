import { Suspense } from "react";
import TempleDetails from "./TempleDetails";
import TempleSkeleton from "@/components/TempleSkeleton";

// Async Server Component that unwraps dynamic `params` inside Suspense
async function TemplePageContent({ params }) {
  const { name } = await params;
  return <TempleDetails slug={name} />;
}

export default function Page({ params }) {
  return (
    <Suspense fallback={<TempleSkeleton />}>
      <TemplePageContent params={params} />
    </Suspense>
  );
}
