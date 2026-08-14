import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/landing/page-intro";
import { PrivacyDataControls } from "@/components/privacy/privacy-data-controls";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How AwareCampus collects, uses, and protects your data — and what we never ask for.",
};

const NEVER_COLLECT = [
  "HIV status",
  "Medical records",
  "Test results",
  "Sexual history",
  "Contact lists",
  "Photos",
  "Live location",
] as const;

const legalClass =
  "mt-12 space-y-10 text-[15px] leading-relaxed text-body [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-ink [&_h2]:mb-4 [&_a]:text-verdant [&_a]:underline-offset-4 hover:[&_a]:underline [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5 [&_p+p]:mt-3";

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-3xl px-5 py-14 sm:px-8 sm:py-20">
      <PageIntro back title="Privacy Policy" updated="August 2026">
        <p>
          At <span className="font-semibold text-ink">AwareCampus</span>,
          privacy isn&apos;t an afterthought—it&apos;s part of how the platform
          is designed.
        </p>
        <p>
          We collect only the information needed to provide your learning
          experience. We never collect information about your personal health or
          medical history, and we never sell your data.
        </p>
      </PageIntro>

      <div className={legalClass}>
        <section>
          <h2>What we collect</h2>
          <CollectBlock
            title="Account information"
            items={["Name", "Email address", "College or institution"]}
            detail="We use this to create your account, verify your institution, and issue certificates after course completion."
          />
          <CollectBlock
            title="Learning information"
            items={[
              "Course progress",
              "Assessment scores",
              "Certificate status",
            ]}
            detail="This helps you continue where you left off and allows institutions to measure programme completion in aggregate."
          />
          <CollectBlock
            title="Optional profile information"
            items={["Department", "Year of study", "Preferred language"]}
            detail="Providing this information is optional. If shared, it is used only for aggregated reporting and to improve your learning experience."
          />
        </section>

        <section>
          <h2>What we never collect</h2>
          <p>
            AwareCampus does <span className="font-semibold text-ink">not</span>{" "}
            ask for or store:
          </p>
          <ul>
            {NEVER_COLLECT.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p>Your health information belongs to you—not to us.</p>
        </section>

        <section>
          <h2>Anonymous questions</h2>
          <p>
            Privacy is especially important when asking sensitive questions.
            Questions submitted through our anonymous feature are stored
            separately from your learning account.
          </p>
          <p className="font-medium text-ink">That means:</p>
          <ul>
            <li>Your question is not linked to your name.</li>
            <li>Your account is not linked to your question.</li>
            <li>There is no shared identifier that connects the two.</li>
          </ul>
          <p>
            This separation is intentional and forms part of AwareCampus&apos;
            privacy-first design.
          </p>
          <div className="mt-6 grid gap-8 sm:grid-cols-2">
            <div>
              <p className="font-display text-[15px] font-bold text-ink">
                Learning identity
              </p>
              <ul>
                <li>Name and email</li>
                <li>Module progress</li>
                <li>Quiz scores</li>
                <li>Certificate status</li>
              </ul>
            </div>
            <div>
              <p className="font-display text-[15px] font-bold text-ink">
                Question record
              </p>
              <ul>
                <li>Question text only</li>
                <li>No name attached</li>
                <li>No account link</li>
                <li>No join key exists</li>
              </ul>
            </div>
          </div>
        </section>

        <section>
          <h2>How we use your information</h2>
          <p>We use your information only to:</p>
          <ul>
            <li>Create and manage your account</li>
            <li>Track your learning progress</li>
            <li>Generate certificates</li>
            <li>Improve educational content</li>
            <li>
              Produce anonymous, aggregate reports for participating institutions
            </li>
          </ul>
          <p>
            We do <span className="font-semibold text-ink">not</span> use your
            information for advertising or marketing.
          </p>
        </section>

        <section>
          <h2>Who can see your data?</h2>
          <p>
            <span className="font-semibold text-ink">You.</span> You can access
            your own learning progress and certificates at any time.
          </p>
          <p>
            <span className="font-semibold text-ink">Your institution.</span>{" "}
            Your college or university may see programme-level statistics such
            as number of students enrolled, completion rates, and overall
            assessment performance. They cannot view anonymous questions or
            access personal health information.
          </p>
          <p>
            <span className="font-semibold text-ink">AwareCampus.</span> Only
            authorised team members who need access to operate and support the
            platform can access personal information.
          </p>
        </section>

        <section>
          <h2>Your choices</h2>
          <p>
            You remain in control of your data. You can export your personal
            data, request correction of inaccurate information, or permanently
            delete your account.
          </p>
          <p className="text-subtle">
            To make a request, sign in below or contact our support team.
          </p>
          <div className="mt-6">
            <PrivacyDataControls variant="section" />
          </div>
        </section>

        <section>
          <h2>Security</h2>
          <p>
            We use industry-standard security practices to protect your
            information from unauthorised access, alteration, or disclosure.
          </p>
          <p>
            While no online system can guarantee absolute security, protecting
            your privacy is one of our highest priorities.
          </p>
        </section>

        <section>
          <h2>Educational notice</h2>
          <p>
            AwareCampus provides educational content to improve awareness and
            understanding.
          </p>
          <p>
            The platform does{" "}
            <span className="font-semibold text-ink">not</span> diagnose medical
            conditions, provide medical advice, or replace consultation with a
            qualified healthcare professional.
          </p>
        </section>

        <section>
          <h2>Contact us</h2>
          <p>
            If you have questions about this Privacy Policy or how we handle
            your information, please contact us at{" "}
            <a href="mailto:privacy@awarecampus.com">privacy@awarecampus.com</a>{" "}
            or through our <Link href="/contact">Contact page</Link>.
          </p>
        </section>
      </div>
    </article>
  );
}

function CollectBlock({
  title,
  items,
  detail,
}: {
  title: string;
  items: string[];
  detail: string;
}) {
  return (
    <div className="mt-6 first:mt-0">
      <h3 className="font-display text-[16px] font-bold text-ink">{title}</h3>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <p className="text-subtle">{detail}</p>
    </div>
  );
}
