// src/components/TempleSkeleton.jsx
export default function TempleSkeleton() {
  return (
    <div className="container mx-auto p-4 flex flex-col gap-4">
      <div className="skeleton h-[50dvh] w-full shrink-0"></div>
      <div className="flex flex-col gap-4">
        <div className="skeleton h-4 w-1/2"></div>
        <div className="skeleton h-4 w-1/3"></div>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <div className="skeleton h-20 w-full"></div>
        <div className="skeleton h-20 w-full"></div>
        <div className="skeleton h-20 w-full"></div>
        <div className="skeleton h-20 w-full"></div>
      </div>
    </div>
  );
}
