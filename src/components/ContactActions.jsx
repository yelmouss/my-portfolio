"use client";

import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";

import { trackContactClick } from "@/lib/analytics";

export default function ContactActions({
  phone,
  callLabel,
  whatsappLabel,
  whatsappMessage,
}) {
  const telHref = `tel:${phone.replace(/[^\d+]/g, "")}`;
  const whatsappNumber = phone.replace(/\D/g, "");
  const whatsappHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    whatsappMessage,
  )}`;

  return (
    <Stack
      direction={{ xs: "column", sm: "row" }}
      spacing={1}
      useFlexGap
      flexWrap="wrap"
      sx={{ width: { xs: "100%", sm: "auto" } }}
    >
      <Button
        component="a"
        href={telHref}
        size="small"
        variant="outlined"
        sx={{ width: { xs: "100%", sm: "auto" }, maxWidth: "100%", whiteSpace: "normal" }}
        onClick={() => trackContactClick("phone")}
      >
        {callLabel}
      </Button>
      <Button
        component="a"
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        size="small"
        variant="outlined"
        sx={{ width: { xs: "100%", sm: "auto" }, maxWidth: "100%" }}
        onClick={() => trackContactClick("whatsapp")}
      >
        {whatsappLabel}
      </Button>
    </Stack>
  );
}
