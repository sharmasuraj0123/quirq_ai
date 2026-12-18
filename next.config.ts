import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // This app lives inside a worktree under a larger workspace that has its own
  // lockfiles. Without pinning the root, Turbopack walks up and infers one of
  // those instead of this directory.
  turbopack: { root: import.meta.dirname },

  // Dev only. The Coder workspace proxies ports as <port>--….helloxo.nl, and
  // without this Next blocks its dev JS for that origin, so the page loads
  // but never hydrates.
  allowedDevOrigins: ["*.dev.workspace.helloxo.nl"],

  // The long-form writings are served by quirq.xyz and declare quirq.ai/<slug>/
  // as their canonical address. Fallback rewrites run only when nothing on this
  // site matches, so this site's own pages always win. quirq.xyz redirects to a
  // trailing slash and Next strips one by default, which would loop forever, so
  // the slash is left alone here and passed through.
  skipTrailingSlashRedirect: true,

  async rewrites() {
    return {
      fallback: [
        { source: "/:path*/", destination: "https://www.quirq.xyz/:path*/" },
        { source: "/:path*", destination: "https://www.quirq.xyz/:path*" },
      ],
    };
  },

  async redirects() {
    return [
      {
        // The whitepaper PDF moved out of public/ and is served by the route
        // handler at app/whitepaper/pdf, so one URL is its only address. The
        // old path is still referenced by app/journey/defs.tsx and by the
        // authored journeys in .quirq/journeys, and a journey someone wrote
        // months ago should not 404 because the file was reorganised.
        // Honouring the old URL is cheaper than rewriting authored content,
        // and it avoids keeping a second copy of a 531 kB file.
        source: "/quirq-whitepaper.pdf",
        destination: "/whitepaper/pdf",
        permanent: true,
      },

      // The research shelves were renamed (foundations, accounting, evidence,
      // experiments) to (speed-trials, from-the-desk, proving-grounds). Each
      // old archive points at the shelf that took most of its notes, so a
      // link into the old taxonomy lands on the notes it was pointing at
      // rather than on a 404. Same reasoning as the PDF above.
      ...(
        [
          ["foundations", "from-the-desk"],
          ["accounting", "from-the-desk"],
          ["evidence", "proving-grounds"],
          ["experiments", "speed-trials"],
        ] as const
      ).map(([from, to]) => ({
        source: `/research/topic/${from}`,
        destination: `/research/topic/${to}`,
        permanent: true,
      })),
    ];
  },
};

export default nextConfig;
