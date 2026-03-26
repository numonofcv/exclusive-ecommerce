"use client";

import React, { useState } from "react";
import { Box, Typography, Stack, IconButton, Rating, Button } from "@mui/material";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import Image from "next/image";

interface ProductCardProps {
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

export default function ProductCard({
  name,
  image,
  currentPrice,
  originalPrice,
  discount,
  isNew,
  rating,
  reviews,
  showAddToCart = true,
}: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Box
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      sx={{ width: "100%", maxWidth: "270px" }}
    >
      <Box
        sx={{
          bgcolor: "#F5F5F5",
          borderRadius: "4px",
          height: "250px",
          position: "relative",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
        }}
      >
        <Stack sx={{ position: "absolute", top: 12, left: 12 }} spacing={1}>
          {discount && (
            <Box
              sx={{
                bgcolor: "#DB4444",
                color: "white",
                px: 1.5,
                py: 0.5,
                borderRadius: "4px",
                fontSize: "12px",
                fontWeight: 500,
              }}
            >
              -{discount}%
            </Box>
          )}
          {isNew && (
            <Box
              sx={{
                bgcolor: "#00FF66",
                color: "black",
                px: 1.5,
                py: 0.5,
                borderRadius: "4px",
                fontSize: "12px",
                fontWeight: 500,
                textTransform: "uppercase"
              }}
            >
              New
            </Box>
          )}
        </Stack>

        <Stack
          sx={{
            position: "absolute",
            top: 12,
            right: 12,
          }}
          spacing={1}
        >
          <IconButton
            size="small"
            sx={{ bgcolor: "white", "&:hover": { bgcolor: "white", opacity: 0.8 } }}
          >
            <FavoriteBorderIcon fontSize="small" />
          </IconButton>
          <IconButton
            size="small"
            sx={{ bgcolor: "white", "&:hover": { bgcolor: "white", opacity: 0.8 } }}
          >
            <VisibilityOutlinedIcon fontSize="small" />
          </IconButton>
        </Stack>

        {/* Product Image */}
        <Box sx={{ position: "relative", width: "172px", height: "152px" }}>
          <Image
            src={image}
            alt={name}
            fill
            style={{ objectFit: "contain" }}
          />
        </Box>

        {showAddToCart && (
          <Button
            fullWidth
            variant="contained"
            sx={{
              position: "absolute",
              bottom: isHovered ? 0 : -50,
              transition: "bottom 0.3s ease",
              bgcolor: "black",
              color: "white",
              borderRadius: 0,
              textTransform: "none",
              py: 1,
              "&:hover": { bgcolor: "black", opacity: 0.9 },
            }}
          >
            Add To Cart
          </Button>
        )}
      </Box>

      {/* Product Info Section */}
      <Stack spacing={1} sx={{ mt: 2 }}>
        <Typography
          sx={{
            fontWeight: 600,
            fontSize: "16px",
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {name}
        </Typography>

        <Stack direction="row" spacing={1.5} alignItems="center">
          <Typography
            sx={{ color: "#DB4444", fontWeight: 600, fontSize: "16px" }}
          >
            ${currentPrice}
          </Typography>
          {originalPrice && (
            <Typography
              sx={{
                color: "text.secondary",
                textDecoration: "line-through",
                fontSize: "16px",
              }}
            >
              ${originalPrice}
            </Typography>
          )}
        </Stack>

        {(rating !== undefined || reviews !== undefined) && (
          <Stack direction="row" spacing={1} alignItems="center">
            {rating !== undefined && (
              <Rating
                value={rating}
                precision={0.5}
                readOnly
                size="small"
                sx={{ color: "#FFAD33" }}
              />
            )}
            {reviews !== undefined && (
              <Typography
                sx={{ color: "text.secondary", fontSize: "14px", fontWeight: 600 }}
              >
                ({reviews})
              </Typography>
            )}
          </Stack>
        )}
      </Stack>
    </Box>
  );
}
