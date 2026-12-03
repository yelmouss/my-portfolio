"use client";

import { useState } from "react";
import Box from "@mui/material/Box";
import Tab from "@mui/material/Tab";
import Tabs from "@mui/material/Tabs";

import AdminEditor from "./AdminEditor";
import LandingPageManager from "./LandingPageManager";

export default function AdminWorkspace() {
  const [section, setSection] = useState("blog");

  return (
    <Box>
      <Box sx={{ borderBottom: 1, borderColor: "divider", px: { xs: 1.5, md: 5 } }}>
        <Tabs
          value={section}
          onChange={(_event, value) => setSection(value)}
          variant="scrollable"
          scrollButtons="auto"
          allowScrollButtonsMobile
          aria-label="Sections d’administration"
        >
          <Tab value="blog" label="Blog" />
          <Tab value="landing-pages" label="Pages locales (LP)" />
        </Tabs>
      </Box>
      {section === "blog" ? <AdminEditor /> : <LandingPageManager />}
    </Box>
  );
}
