import {
  AudienceSplit,
  Doctors,
  Faq,
  Hero,
  HowItWorks,
  WhatIs,
} from "@/components/landing";

export default function HomePage() {
  return (
    <>
      <Hero />
      <WhatIs />
      <Doctors />
      <AudienceSplit />
      <HowItWorks />
      <Faq />
    </>
  );
}
