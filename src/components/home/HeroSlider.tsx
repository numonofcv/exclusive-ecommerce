"use client";

import React from "react";
import { Box, Typography, Stack, Link as MuiLink } from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import Image from "next/image";
import EastIcon from '@mui/icons-material/East';

import "swiper/css";
import "swiper/css/pagination";


const slides = [
    {
        id: 1,
        title: "Up to 10% off Voucher",
        description: "iPhone 14 Series",
        image: "/images/hero_end.png",
        icon: "/images/apple_icon.svg",
    },
    {
        id: 2,
        title: "Up to 50% off Smart Watch",
        description: "Weekly Flash Sale",
        image: "/images/hero_end.png",
        icon: "/images/apple_icon.svg",
    },
    {
        id: 3,
        title: "New Camera Collection",
        description: "Capture Your Moments",
        image: "/images/hero_end.png",
        icon: "/images/apple_icon.svg",
    },
    {
        id: 4,
        title: "Groceries & Pets",
        description: "Fresh Deals Every Day",
        image: "/images/hero_end.png",
        icon: "/images/apple_icon.svg",
    },
    {
        id: 5,
        title: "Beauty & Health",
        description: "Glow with Confidence",
        image: "/images/hero_end.png",
        icon: "/images/apple_icon.svg",
    },
];


export default function HeroSlider() {
    return (
        <Box sx={{
            "& .swiper-pagination-bullet": {
                bgcolor: "gray",
                opacity: 0.5,
                width: 12,
                height: 12,
            },
            "& .swiper-pagination-bullet-active": {
                bgcolor: "#DB4444",
                opacity: 1,
                border: "2px solid white",
            },
        }}>
            <Swiper
                modules={[Autoplay, Pagination]}
                slidesPerView={1}
                loop
                autoplay={{
                    delay: 4000,
                    disableOnInteraction: false,
                }}
                pagination={{
                    clickable: true,
                }}
                className="h-[344px] w-full"
            >
                {slides.map((slide) => (
                    <SwiperSlide key={slide.id}>
                        <Box
                            sx={{
                                backgroundColor: 'black',
                                height: '100%',
                                width: '100%',
                                display: 'flex',
                                alignItems: 'center',
                                pl: { xs: 4, md: 8 },
                                pr: { xs: 4, md: 0 },
                                position: 'relative',
                                overflow: 'hidden'
                            }}
                        >
                            <Stack spacing={2} sx={{ zIndex: 1, maxWidth: '350px' }}>
                                <Stack direction="row" spacing={3} alignItems="center">
                                    <Image src={slide.icon} alt="apple" width={40} height={49} />
                                    <Typography variant="body1" sx={{ color: 'white' }}>
                                        {slide.description}
                                    </Typography>
                                </Stack>

                                <Typography
                                    variant="h1"
                                    sx={{
                                        color: 'white',
                                        fontSize: { xs: '32px', md: '48px' },
                                        fontWeight: 600,
                                        lineHeight: 1.2,
                                        letterSpacing: '4%',
                                    }}
                                >
                                    {slide.title}
                                </Typography>

                                <Stack direction="row" spacing={1} alignItems="center">
                                    <MuiLink
                                        href="#"
                                        sx={{
                                            color: 'white',
                                            textDecoration: 'none',
                                            borderBottom: '1px solid white',
                                            pb: 0.5,
                                            fontWeight: 500,
                                            '&:hover': { opacity: 0.8 }
                                        }}
                                    >
                                        Shop Now
                                    </MuiLink>
                                    <EastIcon sx={{ color: 'white', fontSize: '24px' }} />
                                </Stack>
                            </Stack>

                            <Box sx={{
                                position: 'absolute',
                                right: -20,
                                top: 40,
                                width: '496px',
                                height: '328px'
                            }}>
                                <Image
                                    src={slide.image}
                                    alt={slide.title}
                                    fill
                                    style={{ objectFit: 'contain' }}
                                />
                            </Box>
                        </Box>
                    </SwiperSlide>
                ))}

            </Swiper>
        </Box>
    );
}
