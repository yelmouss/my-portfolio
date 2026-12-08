import Box from "@mui/material/Box";
import Skeleton from "@mui/material/Skeleton";

import NewsExplorer from "@/components/NewsExplorer";
import { getNewsSections } from "@/lib/freenews";

export function NewsSectionsSkeleton() {
  return (
    <Box sx={{ mb: { xs: 8, md: 10 } }} aria-busy="true">
      <Skeleton variant="rounded" height={64} sx={{ borderRadius: 3.5, mb: 4 }} />
      {[0, 1].map((section) => (
        <Box
          key={section}
          sx={{
            mb: { xs: 6, md: 8 },
            p: { xs: 2, sm: 3, md: 3.5 },
            borderRadius: 4,
            border: 1,
            borderColor: "divider",
          }}
        >
          <Skeleton variant="text" width={240} height={42} sx={{ mb: 3 }} />
          <Box
            sx={{
              display: "grid",
              gap: "18px",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "repeat(2, minmax(0, 1fr))",
                md: "repeat(3, minmax(0, 1fr))",
              },
            }}
          >
            {Array.from({ length: 5 }).map((_, index) => (
              <Box
                key={index}
                sx={{
                  p: 1,
                  borderRadius: "20px",
                  border: 1,
                  borderColor: "divider",
                }}
              >
                <Skeleton
                  variant="rounded"
                  sx={{ width: "100%", height: "auto", aspectRatio: "16 / 9", borderRadius: "12px", mb: 1.5 }}
                />
                <Skeleton variant="text" width="88%" height={24} />
                <Skeleton variant="text" width="60%" height={18} />
              </Box>
            ))}
          </Box>
        </Box>
      ))}
    </Box>
  );
}

export default async function NewsSections({ locale }) {
  const feeds = await getNewsSections(locale, { limit: 5 });
  return <NewsExplorer locale={locale} initialFeeds={feeds} />;
}
