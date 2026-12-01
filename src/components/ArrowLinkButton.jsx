"use client";

import ArrowBackRounded from "@mui/icons-material/ArrowBackRounded";
import ArrowOutwardRounded from "@mui/icons-material/ArrowOutwardRounded";
import Button from "@mui/material/Button";

export default function ArrowLinkButton({ direction = "forward", children, ...props }) {
  const Icon = direction === "back" ? ArrowBackRounded : ArrowOutwardRounded;
  const iconProps = direction === "back" ? { startIcon: <Icon /> } : { endIcon: <Icon /> };

  return (
    <Button {...props} {...iconProps}>
      {children}
    </Button>
  );
}
