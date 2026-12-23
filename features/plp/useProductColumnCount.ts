"use client";

import { useEffect, useState } from "react";
import { getProductColumnCount } from "./getProductColumnCount";
import { PLP_DESKTOP_MEDIA_QUERY } from "./plpConfig";

export function useProductColumnCount(): number {
  const [columnCount, setColumnCount] = useState(getProductColumnCount);

  useEffect(() => {
    const media = window.matchMedia(PLP_DESKTOP_MEDIA_QUERY);
    const updateColumnCount = () => {
      setColumnCount(getProductColumnCount());
    };

    updateColumnCount();
    media.addEventListener("change", updateColumnCount);

    return () => media.removeEventListener("change", updateColumnCount);
  }, []);

  return columnCount;
}
