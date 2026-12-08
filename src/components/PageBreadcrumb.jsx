import ChevronRightRounded from "@mui/icons-material/ChevronRightRounded";
import HomeRounded from "@mui/icons-material/HomeRounded";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

import { Link } from "@/i18n/navigation";

export default function PageBreadcrumb({ items, ariaLabel, locale = "fr", sx }) {
  const isRtl = locale === "ar";

  return (
    <Box
      component="nav"
      aria-label={ariaLabel}
      sx={{
        mb: { xs: 3, md: 4 },
        ...sx,
      }}
    >
      <Box
        component="ol"
        sx={{
          display: "inline-flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: 0.75,
          m: 0,
          px: 1.75,
          py: 0.75,
          listStyle: "none",
          borderRadius: 999,
          border: 1,
          borderColor: "divider",
          bgcolor: "color-mix(in srgb, var(--card) 58%, transparent)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
        }}
      >
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          const isFirst = index === 0;

          return (
            <Box
              component="li"
              key={`${item.label}-${index}`}
              sx={{ display: "inline-flex", alignItems: "center", gap: 0.75 }}
            >
              {index > 0 && (
                <ChevronRightRounded
                  aria-hidden="true"
                  sx={{
                    fontSize: 16,
                    color: "text.disabled",
                    transform: isRtl ? "scaleX(-1)" : "none",
                  }}
                />
              )}
              {isLast || !item.href ? (
                <Typography
                  component="span"
                  variant="body2"
                  aria-current={isLast ? "page" : undefined}
                  sx={{
                    fontWeight: 700,
                    color: "primary.main",
                  }}
                >
                  {item.label}
                </Typography>
              ) : (
                <Link
                  href={item.href}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--muted-foreground)] transition-colors hover:text-[var(--primary)]"
                >
                  {isFirst && <HomeRounded aria-hidden="true" sx={{ fontSize: 16 }} />}
                  <span>{item.label}</span>
                </Link>
              )}
            </Box>
          );
        })}
      </Box>
    </Box>
  );
}
