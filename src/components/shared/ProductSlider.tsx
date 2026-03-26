"use client";

import React, { forwardRef, useImperativeHandle, useRef } from "react";
import { Box } from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import ProductCard from "./ProductCard";

import "swiper/css";
import "swiper/css/navigation";

interface Product {
  id: number;
  name: string;
  image: string;
  currentPrice: number;
  originalPrice?: number;
  discount?: number;
  isNew?: boolean;
  rating?: number;
  reviews?: number;
  showAddToCart?: boolean;
}

interface ProductSliderProps {
  products: Product[];
  spaceBetween?: number;
  slidesPerView?: number;
  breakpoints?: {
    [width: number]: {
      slidesPerView: number;
      spaceBetween?: number;
    };
  };
}

export interface ProductSliderRef {
  slideNext: () => void;
  slidePrev: () => void;
}

const ProductSlider = forwardRef<ProductSliderRef, ProductSliderProps>(
  ({ products, spaceBetween = 30, slidesPerView = 1, breakpoints }, ref) => {
    const swiperRef = useRef<SwiperType>(null);

    useImperativeHandle(ref, () => ({
      slideNext: () => {
        swiperRef.current?.slideNext();
      },
      slidePrev: () => {
        swiperRef.current?.slidePrev();
      },
    }));

    const defaultBreakpoints = {
      640: { slidesPerView: 2 },
      900: { slidesPerView: 3 },
      1200: { slidesPerView: 4.5 },
    };

    return (
      <Box sx={{ width: "100%", overflow: "hidden" }}>
        <Swiper
          onBeforeInit={(swiper) => {
            swiperRef.current = swiper;
          }}
          modules={[Navigation]}
          spaceBetween={spaceBetween}
          slidesPerView={slidesPerView}
          breakpoints={breakpoints || defaultBreakpoints}
        >
          {products.map((product) => (
            <SwiperSlide key={product.id}>
              <ProductCard {...product} />
            </SwiperSlide>
          ))}
        </Swiper>
      </Box>
    );
  }
);

ProductSlider.displayName = "ProductSlider";

export default ProductSlider;
