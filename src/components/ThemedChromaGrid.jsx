"use client";

import ChromaGrid from "@/components/ChromaGrid";
import { useColorMode } from "@/components/ThemeRegistry";

export default function ThemedChromaGrid({ items, ...props }) {
  const colorMode = useColorMode();
  const mode = colorMode?.mode ?? "dark";
  const themeAccent = mode === "dark" ? "#A3E635" : "#4D7C0F";
  const normalizedItems = Array.isArray(items)
    ? items.map((item) => ({
        ...item,
        accent: item.accent ?? themeAccent,
      }))
    : items;

  return <ChromaGrid items={normalizedItems} {...props} theme={mode} />;
}
