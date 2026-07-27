import { LoadingState } from "@/components/shared/loading-state";

export default function Loading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <LoadingState variant="card" count={6} />
    </div>
  );
}
