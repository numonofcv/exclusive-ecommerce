"use client";
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Link from 'next/link';

export default function Footer() {
  return (
    <Box component="footer" sx={{ bgcolor: 'black', color: 'white', py: 10, mt: 'auto' }}>
      <Container maxWidth="xl">
        <Grid container spacing={4} sx={{ justifyContent: 'space-between' }}>
          <Grid size={{ xs: 12, md: 3 }}>
            <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>Exclusive</Typography>
            <Typography variant="h6" sx={{ mb: 2 }}>Subscribe</Typography>
            <Typography variant="body2">Get 10% off your first order</Typography>
          </Grid>
          <Grid size={{ xs: 12, md: 2 }}>
            <Typography variant="h6" sx={{ mb: 3 }}>Support</Typography>
            <Typography variant="body2" sx={{ mb: 2 }}>Bijoy sarani, Dhaka, DH 1515, Bangladesh.</Typography>
            <Typography variant="body2" sx={{ mb: 2 }}>exclusive@gmail.com</Typography>
            <Typography variant="body2">+88015-88888-9999</Typography>
          </Grid>
          <Grid size={{ xs: 12, md: 2 }}>
            <Typography variant="h6" sx={{ mb: 3 }}>Account</Typography>
            <Link href="/account" style={{ color: 'white', textDecoration: 'none', display: 'block', marginBottom: '8px' }}>My Account</Link>
            <Link href="/login" style={{ color: 'white', textDecoration: 'none', display: 'block', marginBottom: '8px' }}>Login / Register</Link>
            <Link href="/cart" style={{ color: 'white', textDecoration: 'none', display: 'block', marginBottom: '8px' }}>Cart</Link>
            <Link href="/wishlist" style={{ color: 'white', textDecoration: 'none', display: 'block', marginBottom: '8px' }}>Wishlist</Link>
          </Grid>
          <Grid size={{ xs: 12, md: 2 }}>
            <Typography variant="h6" sx={{ mb: 3 }}>Quick Link</Typography>
            <Typography variant="body2" sx={{ mb: 2 }}>Privacy Policy</Typography>
            <Typography variant="body2" sx={{ mb: 2 }}>Terms Of Use</Typography>
            <Typography variant="body2" sx={{ mb: 2 }}>FAQ</Typography>
            <Typography variant="body2" sx={{ mb: 2 }}>Contact</Typography>
          </Grid>
        </Grid>
        <Box sx={{ borderTop: '1px solid #1c1c1c', mt: 10, pt: 3, textAlign: 'center' }}>
          <Typography variant="body2" sx={{ color: '#555' }}>
            © Copyright Rimel 2022. All right reserved
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
