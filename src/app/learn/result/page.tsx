import { Suspense } from "react";
import { ResultView } from "@/components/learn/result-view";

export default function ResultPage() {
  return (
    <div className="flex flex-col gap-4">
      <header className="text-center">
        <h1 className="font-display text-[28px] text-ink sm:text-[32px]">
          Final assessment
        </h1>
        <p className="mt-1 text-[15px] text-subtle">
          Your score stays between you and AwareCampus.
        </p>
      </header>
      <Suspense
        fallback={
          <div className="py-16 text-center text-[15px] text-subtle">
            Loading result…
          </div>
        }
      >
        <ResultView />
      </Suspense>
    </div>
  );
}
