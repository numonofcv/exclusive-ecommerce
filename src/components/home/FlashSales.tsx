"use client";
import React, { useState, useEffect, useRef } from "react";
import { Box, Typography, Stack, IconButton, Button } from "@mui/material";
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import ProductSlider, { ProductSliderRef } from "../shared/ProductSlider";

interface TimeLeft {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
}

const products = [
  {
    id: 1,
    name: "HAVIT HV-G92 Gamepad",
    image: "/images/hero_end.png",
    currentPrice: 120,
    originalPrice: 160,
    discount: 40,
    rating: 5,
    reviews: 88,
  },
  {
    id: 2,
    name: "AK-900 Wired Keyboard",
    image: "/images/hero_end.png",
    currentPrice: 960,
    originalPrice: 1160,
    discount: 35,
    rating: 4,
    reviews: 75,
  },
  {
    id: 3,
    name: "IPS LCD Gaming Monitor",
    image: "/images/hero_end.png",
    currentPrice: 370,
    originalPrice: 400,
    discount: 30,
    rating: 5,
    reviews: 99,
  },
  {
    id: 4,
    name: "S-Series Comfort Chair",
    image: "/images/hero_end.png",
    currentPrice: 375,
    originalPrice: 400,
    discount: 25,
    rating: 4.5,
    reviews: 99,
  },
  {
    id: 5,
    name: "HAVIT HV-G92 Gamepad",
    image: "/images/hero_end.png",
    currentPrice: 120,
    originalPrice: 160,
    discount: 40,
    rating: 5,
    reviews: 88,
  },
];

export default function FlashSales() {
  const swiperRef = useRef<ProductSliderRef>(null);
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: "03",
    hours: "23",
    minutes: "19",
    seconds: "56",
  });

  useEffect(() => {
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 4);

    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate.getTime() - now;

      if (distance < 0) {
        clearInterval(timer);
        return;
      }

      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      setTimeLeft({
        days: days.toString().padStart(2, "0"),
        hours: hours.toString().padStart(2, "0"),
        minutes: minutes.toString().padStart(2, "0"),
        seconds: seconds.toString().padStart(2, "0"),
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const TimerSegment = ({ label, value }: { label: string; value: string }) => (
    <Stack spacing={0}>
      <Typography
        variant="caption"
        sx={{ fontWeight: 500, fontSize: "12px", color: "black" }}
      >
        {label}
      </Typography>
      <Typography
        variant="h4"
        sx={{ fontWeight: 700, fontSize: { xs: "24px", md: "32px" }, lineHeight: 1 }}
      >
        {value}
      </Typography>
    </Stack>
  );

  const Colon = () => (
    <Box sx={{ pt: 2 }}>
      <Typography
        variant="h4"
        sx={{ color: "#E07575", fontWeight: 700, fontSize: { xs: "20px", md: "28px" } }}
      >
        :
      </Typography>
    </Box>
  );

  return (
    <Box sx={{ py: 6, borderBottom: '1px solid #e0e0e0', mb: 8 }}>
      <Stack spacing={3}>
        {/* Header Section */}
        <Stack direction="row" spacing={2} alignItems="center">
          <Box
            sx={{
              width: "20px",
              height: "40px",
              bgcolor: "#DB4444",
              borderRadius: "4px",
            }}
          />
          <Typography
            sx={{
              color: "#DB4444",
              fontWeight: 600,
              fontSize: "16px",
            }}
          >
            Today&apos;s
          </Typography>
        </Stack>

        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="flex-end"
          sx={{ width: '100%' }}
        >
          <Stack
            direction={{ xs: "column", md: "row" }}
            spacing={{ xs: 3, md: 10 }}
            alignItems={{ xs: "flex-start", md: "flex-end" }}
          >
            <Typography
              variant="h4"
              sx={{
                fontWeight: 600,
                fontSize: { xs: "28px", md: "36px" },
                letterSpacing: "4%",
              }}
            >
              Flash Sales
            </Typography>

            {/* Countdown Timer */}
            <Stack direction="row" spacing={2} alignItems="flex-start">
              <TimerSegment label="Days" value={timeLeft.days} />
              <Colon />
              <TimerSegment label="Hours" value={timeLeft.hours} />
              <Colon />
              <TimerSegment label="Minutes" value={timeLeft.minutes} />
              <Colon />
              <TimerSegment label="Seconds" value={timeLeft.seconds} />
            </Stack>
          </Stack>

          {/* Navigation Arrows */}
          <Stack direction="row" spacing={1} sx={{ display: { xs: 'none', md: 'flex' } }}>
            <IconButton
              onClick={() => swiperRef.current?.slidePrev()}
              sx={{ bgcolor: "#F5F5F5", "&:hover": { bgcolor: "#E0E0E0" } }}
            >
              <ArrowBackIcon />
            </IconButton>
            <IconButton
              onClick={() => swiperRef.current?.slideNext()}
              sx={{ bgcolor: "#F5F5F5", "&:hover": { bgcolor: "#E0E0E0" } }}
            >
              <ArrowForwardIcon />
            </IconButton>
          </Stack>
        </Stack>

        {/* Product Slider (Reusable Component) */}
        <Box sx={{ mt: 4, width: '100%', overflow: 'hidden' }}>
          <ProductSlider
            ref={swiperRef}
            products={products}
          />
        </Box>

        {/* View All Products Button */}
        <Stack alignItems="center" sx={{ mt: 8 }}>
          <Button
            variant="contained"
            sx={{
              bgcolor: "#DB4444",
              color: "white",
              px: 6,
              py: 1.5,
              textTransform: "none",
              fontSize: "16px",
              fontWeight: 500,
              "&:hover": { bgcolor: "#A03333" },
            }}
          >
            View All Products
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
}
