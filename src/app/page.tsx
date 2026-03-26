import { Container, Stack } from '@mui/material';
import Hero from '@/components/home/Hero';
import FlashSales from '@/components/home/FlashSales';

export default function Home() {
  return (
    <Container maxWidth="lg">
      <Stack spacing={5}>
        <Hero />
        <FlashSales />
      </Stack>
    </Container>
  );
}
