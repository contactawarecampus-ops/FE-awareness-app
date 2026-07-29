import { ResultView } from "@/components/learn/result-view";

export default function ResultPage() {
  return (
    <div className="flex flex-col gap-4">
      <header className="text-center">
        <h1 className="font-display text-[28px] text-ink sm:text-[32px]">
          Final assessment
        </h1>
        <p className="mt-1 text-[15px] text-subtle">
          Toggle below to preview both outcome states.
        </p>
      </header>
      <ResultView />
    </div>
  );
}
