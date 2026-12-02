import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

export default function EditorialSections({ title, sections, sx }) {
  return (
    <Box
      component="section"
      sx={{ maxWidth: 900, mx: "auto", px: { xs: 2, sm: 3 }, py: { xs: 5, md: 8 }, ...sx }}
    >
      <Typography component="h2" variant="h3" sx={{ mb: 4, fontWeight: 800 }}>
        {title}
      </Typography>
      <Stack spacing={4}>
        {sections.map((section) => (
          <Box component="article" key={section.title}>
            <Typography component="h3" variant="h5" sx={{ mb: 1.5, fontWeight: 700 }}>
              {section.title}
            </Typography>
            <Stack spacing={2}>
              {section.paragraphs.map((paragraph) => (
                <Typography key={paragraph} color="text.secondary" sx={{ lineHeight: 1.85 }}>
                  {paragraph}
                </Typography>
              ))}
            </Stack>
          </Box>
        ))}
      </Stack>
    </Box>
  );
}
