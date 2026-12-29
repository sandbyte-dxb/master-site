"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
const getYear = () => new Date().getFullYear();

// The current year, for the footer copyright line. Pages are built ahead of time, so the year in the HTML is the build's;
// the browser then shows today's year by itself, with no new deploy needed in January.
export default function CurrentYear({ builtYear }: { builtYear: number }) {
  return <>{useSyncExternalStore(subscribe, getYear, () => builtYear)}</>;
}
