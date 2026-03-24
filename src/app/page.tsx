import { Box, Container, Typography } from '@mui/material';

export default function Home() {
  return (
    <Container maxWidth="lg">
      <Box sx={{ my: 4, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
        <Typography variant="h2" component="h1" gutterBottom sx={{ fontWeight: 700 }}>
          Welcome to Exclusive
        </Typography>
        <Typography variant="h5" component="h2" color="text.secondary" textAlign="center">
          The best place for your shopping needs.
        </Typography>
      </Box>
    </Container>
  );
}
