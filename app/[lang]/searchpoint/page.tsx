import {
  SearchpointRedirect,
  searchpointRedirectMetadata
} from "@/app/searchpoint/redirect";
import { supportedLanguages } from "@/locales/.generated/types";

export const metadata = searchpointRedirectMetadata;

export async function generateStaticParams() {
  return supportedLanguages.map((lang) => ({ lang }));
}

export default SearchpointRedirect;
