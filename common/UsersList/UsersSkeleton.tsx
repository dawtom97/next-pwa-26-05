export default function UsersSkeleton() {
  return (
    <div className="grid gap-4">
      {Array.from({ length: 4 }).map((_, index) => (
        <div
          key={index}
          className="flex items-center gap-4 rounded-xl border p-4 animate-pulse"
        >
          <div className="h-14 w-14 rounded-full bg-gray-300" />

          <div className="flex-1">
            <div className="mb-2 h-4 w-40 rounded bg-gray-300" />
            <div className="mb-2 h-3 w-56 rounded bg-gray-200" />
            <div className="h-3 w-20 rounded bg-gray-200" />
          </div>
        </div>
      ))}
    </div>
  );
}