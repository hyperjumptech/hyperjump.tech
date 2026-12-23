import type { Metadata } from "next";

// SearchPoint moved to its own site; the old /searchpoint routes redirect there.
const SEARCHPOINT_URL = "https://searchpoint.tech";

export const searchpointRedirectMetadata: Metadata = {
  robots: { index: false, follow: true },
  alternates: { canonical: SEARCHPOINT_URL }
};

// Static export can't send an HTTP redirect, and next/navigation's redirect()
// only fires after hydration, so the page carries its own meta refresh.
export function SearchpointRedirect() {
  return (
    <>
      <meta httpEquiv="refresh" content={`0; url=${SEARCHPOINT_URL}`} />
      <p>
        SearchPoint has moved to <a href={SEARCHPOINT_URL}>{SEARCHPOINT_URL}</a>
        .
      </p>
    </>
  );
}
