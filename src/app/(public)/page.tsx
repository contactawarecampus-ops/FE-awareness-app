import {
  AudienceSplit,
  Doctors,
  Faq,
  FinalCta,
  Hero,
  HowItWorks,
  Impact,
  WhatIs,
} from "@/components/landing";

export default function HomePage() {
  return (
    <>
      <Hero />
      <WhatIs />
      <Doctors />
      <AudienceSplit />
      <Impact />
      <HowItWorks />
      <FinalCta />
      <Faq />
    </>
  );
}
