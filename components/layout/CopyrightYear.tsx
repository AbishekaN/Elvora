"use client";

import { useEffect, useState } from "react";

const INITIAL_YEAR = 2026;

export default function CopyrightYear() {
  const [year, setYear] = useState(INITIAL_YEAR);

  useEffect(() => {
    // Keep the server render and first client render identical, then refresh after hydration.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setYear(new Date().getFullYear());
  }, []);

  return <>{year}</>;
}
