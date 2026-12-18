import type { Metadata } from "next";
import { FrameOneHome } from "@/components/home/frame-one-home";
import { StructuredData } from "@/components/structured-data";
import { SITE_IDENTITY, SITE_URL } from "@/lib/site-identity";

/** Assembled from two strings the page itself says out loud. */
const DESCRIPTION =
  "Secure environments for agentic workforces. Any model. Any harness. Any cloud. Deploy, manage and meter the agents your team already runs.";

export const metadata: Metadata = {
  // No `title`. The root default ("quirq · work at light speed") is already
  // written for this route, and anything set here would run through the
  // "%s · quirq" template and print the brand twice.
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/` },
  openGraph: { description: DESCRIPTION },
  twitter: { description: DESCRIPTION },
};

export default function Page() {
  return (
    <>
      <StructuredData data={SITE_IDENTITY} />
      <FrameOneHome />
    </>
  );
}
