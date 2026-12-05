import { slug } from "./site";
import content from "./exhibitions.json";

// Exhibitions, newest first. An exhibition counts as past once its end date has gone by.
export interface Exhibition {
  title: string;
  venue: string;
  /** ISO dates (YYYY-MM-DD). */
  start: string;
  end: string;
  href?: string;
}

export const exhibitions: Exhibition[] = content.exhibitions;
export const exhibitionsHeading = content.heading;

const day = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
const dayYear = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

/** "14 Nov 2026 – 10 Jan 2027", or "2 May – 7 Jun 2026" within one year. */
export const formatDates = ({ start, end }: Exhibition) => {
  const s = new Date(start), e = new Date(end);
  const first = s.getUTCFullYear() === e.getUTCFullYear() ? day.format(s) : dayYear.format(s);
  return `${first} – ${dayYear.format(e)}`;
};

export const exhibitionId = (x: Exhibition) => `exhibition-${slug(x.title)}`;