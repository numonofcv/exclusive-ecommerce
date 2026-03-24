"use client";
import Link from "next/link";
import { Box, Button, Container, TextField, IconButton, InputAdornment } from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import Image from "next/image";
import { useState } from "react";

export default function SignUpPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState("");

  const handleClickShowPassword = () => setShowPassword((show) => !show);

  return (
    <Container maxWidth="lg">
      <Box sx={{ display: "flex", minHeight: "100%", pt: 10, alignItems: "center" }}>
        <Box sx={{ width: "50%", display: { xs: "none", md: "flex" }, justifyContent: "center" }}>
          <Image src="/images/signup.png" alt="signup" width={805} height={781} style={{ maxWidth: "100%", height: "auto" }} />
        </Box>
        <Box sx={{ width: { xs: "100%", md: "50%" }, display: "flex", justifyContent: "center", p: 4 }}>
          <Box sx={{ width: "100%", maxWidth: 370 }}>
            <h1 className="text-3xl font-bold" style={{ textAlign: "left", marginBottom: "1rem" }}>Create an account</h1>
            <p className="text-sm" style={{ textAlign: "left", marginBottom: "2rem" }}>Enter your details below</p>
            <form>
              <TextField
                label="Name"
                variant="standard"
                fullWidth
                sx={{ mb: 3 }}
              />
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
              <Button
                variant="contained"
                color="primary"
                fullWidth
                sx={{
                  py: 1.5,
                  mb: 2,
                  textTransform: "capitalize",
                  fontWeight: 500,
                  fontSize: "1rem",
                }}
                className="transition-all duration-300 hover:bg-[#C13B3B]! hover:shadow-lg! transform active:scale-[0.98]"
              >
                Create Account
              </Button>
              <Button
                variant="outlined"
                fullWidth
                sx={{
                  py: 1.5,
                  mb: 2,
                  color: "text.primary",
                  borderColor: "rgba(0, 0, 0, 0.15)",
                }}
                className="flex items-center justify-center gap-2 capitalize text-sm transition-all duration-300 hover:bg-gray-100! hover:border-gray-400! hover:shadow-sm! active:scale-[0.98]"
              >
                <Image src="/images/Icon-Google.svg" alt="Google" width={24} height={24} />
                <span className="text-sm font-medium tracking-wide" >Sign Up with Google</span>
              </Button>
            </form>

            <p className="text-sm text-gray-600 mt-4 text-center">
              Already have account? <Link href="/login" className="text-sm ml-1 text-gray-600 underline font-semibold cursor-pointer hover:text-gray-800">Log in</Link>
            </p>
          </Box>
        </Box>
      </Box>
    </Container>
  );
}
