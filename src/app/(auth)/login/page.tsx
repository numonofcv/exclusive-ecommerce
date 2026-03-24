"use client";
import Link from "next/link";
import { Box, Button, Container, TextField, IconButton, InputAdornment } from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import Image from "next/image";
import { useState } from "react";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState("");

  const handleClickShowPassword = () => setShowPassword((show) => !show);

  return (
    <Container maxWidth="lg">
      <Box sx={{ display: "flex", minHeight: "100%", pt: 10, alignItems: "center" }}>
        <Box sx={{ width: "50%", display: { xs: "none", md: "flex" }, justifyContent: "center" }}>
          <Image src="/images/signup.png" alt="login" width={805} height={781} style={{ maxWidth: "100%", height: "auto" }} />
        </Box>
        <Box sx={{ width: { xs: "100%", md: "50%" }, display: "flex", justifyContent: "center", p: 4 }}>
          <Box sx={{ width: "100%", maxWidth: 370 }}>
            <h1 className="text-3xl font-bold" style={{ textAlign: "left", marginBottom: "1rem" }}>Log in to Exclusive</h1>
            <p className="text-sm" style={{ textAlign: "left", marginBottom: "2rem" }}>Enter your details below</p>
            <form>
              <TextField
                label="Email or Phone Number"
                variant="standard"
                fullWidth
                sx={{ mb: 3 }}
              />
              <TextField
                label="Password"
                variant="standard"
                type={showPassword ? "text" : "password"}
                fullWidth
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                sx={{ mb: 4 }}
                slotProps={{
                  input: {
                    endAdornment: password.length > 0 ? (
                      <InputAdornment position="end">
                        <IconButton
                          aria-label="toggle password visibility"
                          onClick={handleClickShowPassword}
                          onMouseDown={(e) => e.preventDefault()}
                          edge="end"
                          size="small"
                        >
                          {showPassword ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
                        </IconButton>
                      </InputAdornment>
                    ) : null,
                  },
                }}
              />
              <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 1 }}>
                <Link href="#" className="text-sm text-[#DB4444] hover:underline font-normal">
                  Forget Password?
                </Link>
              </Box>
              <Button
                variant="contained"
                fullWidth
                sx={{
                  bgcolor: "#DB4444",
                  color: "white",
                  py: 1.5,
                  mt: 3,
                  textTransform: "capitalize",
                  fontWeight: 500,
                  fontSize: "1rem",
                  borderRadius: "4px",
                  "&:hover": {
                    bgcolor: "#C13B3B",
                  }
                }}
                className="transition-all duration-300 transform active:scale-[0.98]"
              >
                Log In
              </Button>
            </form>

            <p className="text-sm text-gray-600 mt-8 text-center">
              Don't have an account? <Link href="/signup" className="text-sm ml-1 text-gray-600 underline font-semibold cursor-pointer hover:text-gray-800">Sign up</Link>
            </p>
          </Box>
        </Box>
      </Box>
    </Container>
  );
}
