"use client";

import ChromaGrid from "@/components/ChromaGrid";
import { useColorMode } from "@/components/ThemeRegistry";

export default function ThemedChromaGrid(props) {
  const { mode } = useColorMode();
  return <ChromaGrid {...props} theme={mode} />;
}
