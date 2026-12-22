import type { Metadata } from "next";

import { SEARCHPOINT_URL } from "./url";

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
