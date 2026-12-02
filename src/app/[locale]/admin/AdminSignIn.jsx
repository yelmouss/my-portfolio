"use client";

import { signIn, signOut } from "next-auth/react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";

export default function AdminSignIn({ email }) {
  return (
    <Container maxWidth="sm" sx={{ py: 12 }}>
      <Typography component="h1" variant="h3" sx={{ mb: 2 }}>
        Administration du blog
      </Typography>
      {email ? (
        <Box>
          <Typography color="text.secondary" sx={{ mb: 3 }}>
            Ce compte Google n’est pas autorisé à accéder à l’administration.
          </Typography>
          <Button variant="outlined" onClick={() => signOut({ callbackUrl: "/fr/admin" })}>
            Se déconnecter
          </Button>
        </Box>
      ) : (
        <Box>
          <Typography color="text.secondary" sx={{ mb: 3 }}>
            Connectez-vous avec un compte Google autorisé.
          </Typography>
          <Button variant="contained" onClick={() => signIn("google", { callbackUrl: "/fr/admin" })}>
            Continuer avec Google
          </Button>
        </Box>
      )}
    </Container>
  );
}
