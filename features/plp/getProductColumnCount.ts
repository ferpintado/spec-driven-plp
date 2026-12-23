import {
  PLP_DESKTOP_COLUMN_COUNT,
  PLP_DESKTOP_MEDIA_QUERY,
  PLP_MOBILE_COLUMN_COUNT,
} from "./plpConfig";

export function getProductColumnCount(): number {
  if (typeof window === "undefined") {
    return PLP_MOBILE_COLUMN_COUNT;
  }

  return window.matchMedia(PLP_DESKTOP_MEDIA_QUERY).matches
    ? PLP_DESKTOP_COLUMN_COUNT
    : PLP_MOBILE_COLUMN_COUNT;
}
