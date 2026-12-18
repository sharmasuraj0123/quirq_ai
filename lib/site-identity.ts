/** Shared public entity IDs. quirq is a concept, not another organization. */
export const SITE_URL = "https://www.quirq.ai";
export const XO_URL = "https://www.xo.builders";
export const ORGANIZATION_ID = `${XO_URL}/#organization`;
export const QUIRQ_ID = `${SITE_URL}/about#quirq`;

/** The founder's own site is the home of the Person entity. If that site moves, change it here. */
export const PERSON_URL = "https://suraj.quirq.ai";
export const PERSON_ID = `${PERSON_URL}/#person`;

export const ORGANIZATION = {
  "@type": "Organization",
  "@id": ORGANIZATION_ID,
  name: "XO Labs",
  alternateName: ["XO", "XO Builders"],
  url: `${XO_URL}/`,
  logo: `${XO_URL}/xo-logo-light.svg`,
  description: "XO Labs develops XO Space and researches how to measure AI agent work.",
  foundingDate: "2025-01",
  founder: { "@id": PERSON_ID },
  sameAs: [
    "https://www.crunchbase.com/organization/xo-752b",
    "https://www.linkedin.com/company/quirqai",
    "https://github.com/quirq-ai",
    "https://x.com/xo_builders",
    "https://x.com/quirq_ai",
  ],
};

export const QUIRQ = {
  "@type": "DefinedTerm",
  "@id": QUIRQ_ID,
  name: "quirq",
  url: `${SITE_URL}/about`,
  description: "A proposed unit of verified, owner-valued AI work developed in XO Labs' research program.",
  subjectOf: {
    "@type": "CreativeWork",
    "@id": `${XO_URL}/whitepaper#paper`,
    name: "quirq: a unit of work for intelligence",
    url: `${XO_URL}/whitepaper`,
    author: { "@id": PERSON_ID },
    publisher: { "@id": ORGANIZATION_ID },
  },
};

export const PERSON = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: "Suraj Sharma",
  url: `${PERSON_URL}/`,
  jobTitle: "Co-founder and CEO",
  worksFor: { "@id": ORGANIZATION_ID },
  sameAs: [
    "https://www.linkedin.com/in/sharmasuraj0123",
    "https://github.com/sharmasuraj0123",
    "https://x.com/surshar_",
  ],
};

export const SITE_IDENTITY = {
  "@context": "https://schema.org",
  "@graph": [
    ORGANIZATION,
    QUIRQ,
    PERSON,
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "quirq",
      url: `${SITE_URL}/`,
      publisher: { "@id": ORGANIZATION_ID },
      about: { "@id": QUIRQ_ID },
    },
  ],
};
