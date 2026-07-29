"use client";

import Link from "next/link";
import { Award, RotateCcw } from "lucide-react";
import { ProgressRing } from "@/components/brand/badges";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

function PassedPanel() {
  return (
    <div className="flex flex-col items-center gap-6 py-6 text-center">
      <ProgressRing value={85} size={88} stroke={6} label="85%" />
      <div className="flex flex-col gap-2">
        <h2 className="font-display text-[32px] text-ink">You passed.</h2>
        <p className="max-w-sm text-[15px] leading-relaxed text-body">
          You scored 85% on the final assessment — above the 70% pass mark.
          Your certificate is ready.
        </p>
      </div>
      <div className="flex w-full max-w-xs flex-col gap-3">
        <Button size="lg" className="h-12 rounded-xl text-[15px]" render={<Link href="/certificate" />} nativeButton={false}>
            <Award data-icon="inline-start" />
            View certificate
          </Button>
        <Button variant="outline" size="lg" className="h-12 rounded-xl" render={<Link href="/learn" />} nativeButton={false}>Back to dashboard</Button>
      </div>
    </div>
  );
}

function NotYetPanel() {
  return (
    <div className="flex flex-col items-center gap-6 py-6 text-center">
      <ProgressRing
        value={68}
        size={88}
        stroke={6}
        label="68%"
        className="[&_circle:last-child]:stroke-apricot"
      />
      <div className="flex flex-col gap-2">
        <h2 className="font-display text-[32px] text-ink">Not quite yet.</h2>
        <p className="max-w-sm text-[15px] leading-relaxed text-body">
          You scored 68% — the pass mark is 70%. Review the modules and try
          again when you&apos;re ready. No limit on retakes.
        </p>
      </div>
      <div className="rounded-2xl border border-apricot/40 bg-apricot-soft px-5 py-4 text-left">
        <p className="text-[13.5px] leading-relaxed text-apricot-fg">
          Wrong answers aren&apos;t failures — they show where a concept needs
          another look. Your college never sees individual scores.
        </p>
      </div>
      <div className="flex w-full max-w-xs flex-col gap-3">
        <Button size="lg" className="h-12 rounded-xl text-[15px]" render={<Link href="/learn/assessment" />} nativeButton={false}>
            <RotateCcw data-icon="inline-start" />
            Retake assessment
          </Button>
        <Button variant="outline" size="lg" className="h-12 rounded-xl" render={<Link href="/learn" />} nativeButton={false}>Review modules</Button>
      </div>
    </div>
  );
}

export function ResultView() {
  return (
    <Tabs defaultValue="passed" className="mx-auto max-w-lg">
      <TabsList className="mx-auto mb-2 h-11 w-full max-w-xs rounded-xl bg-muted p-1">
        <TabsTrigger value="passed" className="flex-1 rounded-lg py-2">
          Passed
        </TabsTrigger>
        <TabsTrigger value="not-yet" className="flex-1 rounded-lg py-2">
          Not yet
        </TabsTrigger>
      </TabsList>
      <TabsContent value="passed">
        <PassedPanel />
      </TabsContent>
      <TabsContent value="not-yet">
        <NotYetPanel />
      </TabsContent>
    </Tabs>
  );
}
