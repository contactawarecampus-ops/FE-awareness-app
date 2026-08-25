"use client";

import Link from "next/link";
import { MessagesSquare } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const items = [
  {
    id: "what-is",
    q: "What is AwareCampus?",
    a: "AwareCampus is a student wellbeing and awareness platform designed to help colleges educate students on important areas beyond academics — starting with HIV & Sexual Health.",
  },
  {
    id: "who",
    q: "Who is AwareCampus for?",
    a: "For colleges, universities, and their students. Institutions run the programme; students complete it privately on their own devices.",
  },
  {
    id: "reviewed",
    q: "Are the programmes medically reviewed?",
    a: "Yes. Our educational programmes are developed and reviewed with qualified medical professionals. The content is educational, not clinical care.",
  },
  {
    id: "privacy",
    q: "Is student data private?",
    a: "Yes. Privacy is built into the platform. Colleges receive completion and outcome insights without seeing a student’s answers or anonymous questions.",
  },
  {
    id: "start",
    q: "How does a college get started?",
    a: "Register for the free Karnataka pilot. Once we activate your college, staff can invite students and export an accreditation-ready outcome report when the cohort is done.",
  },
] as const;

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-20">
      <div className="mx-auto max-w-5xl px-5 py-20 sm:px-8 sm:py-24">
        <h2 className="max-w-xl font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          Common questions you might have
        </h2>

        <div className="mt-12 grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(16rem,18.5rem)] lg:gap-14">
          <Accordion defaultValue={["what-is"]}>
            {items.map((item) => (
              <AccordionItem key={item.id} value={item.id}>
                <AccordionTrigger className="py-4 text-[15px] font-semibold text-ink hover:no-underline sm:text-base">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="text-[15px] leading-relaxed text-body">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <Card className="lg:sticky lg:top-24">
            <CardHeader className="items-center text-center">
              <span className="mb-2 grid size-10 place-items-center rounded-full bg-muted text-ink">
                <MessagesSquare className="size-5" />
              </span>
              <CardTitle className="font-display text-lg font-bold text-ink">
                Still have questions?
              </CardTitle>
              <CardDescription className="text-body">
                Our team will answer all your questions. We aim for a quick
                response.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button
                className="h-11 w-full rounded-xl text-[14px]"
                render={<Link href="/contact" />}
                nativeButton={false}
              >
                Contact support team
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
