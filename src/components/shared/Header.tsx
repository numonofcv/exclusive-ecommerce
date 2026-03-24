"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  AppBar,
  Box,
  Toolbar,
  Typography,
  Container,
  InputBase,
  IconButton,
  Stack,
  alpha,
  styled
} from '@mui/material';
import {
  Search as SearchIcon,
  FavoriteBorder as HeartIcon,
  ShoppingCartOutlined as CartIcon,
  KeyboardArrowDown as ArrowDownIcon
} from '@mui/icons-material';

const Search = styled('div')(({ theme }) => ({
  position: 'relative',
  borderRadius: theme.shape.borderRadius,
  backgroundColor: '#F5F5F5',
  marginLeft: 0,
  width: '100%',
  [theme.breakpoints.up('sm')]: {
    marginLeft: theme.spacing(1),
    width: 'auto',
  },
}));

const SearchIconWrapper = styled('div')(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: '100%',
  position: 'absolute',
  right: 0,
  pointerEvents: 'none',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: 'inherit',
  width: '100%',
  '& .MuiInputBase-input': {
    padding: theme.spacing(1, 1, 1, 2),
    paddingRight: `calc(1em + ${theme.spacing(4)})`,
    transition: theme.transitions.create('width'),
    width: '100%',
    [theme.breakpoints.up('sm')]: {
      width: '24ch',
    },
    fontSize: '12px',
  },
}));



export default function Header() {
  const pathname = usePathname();

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Contact', href: '/contact' },
    { name: 'About', href: '/about' },
    { name: 'Sign Up', href: '/signup' },
  ];

  return (
    <Box>
      <Box sx={{ bgcolor: 'black', color: 'white', py: 1.5 }}>
        <Container maxWidth="lg">
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Box sx={{ flex: 1 }} />
            <Typography variant="body2" sx={{ fontSize: '14px', textAlign: 'center' }}>
              Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%!{' '}
              <Link href="#" style={{ color: 'white', fontWeight: 700, textDecoration: 'underline', marginLeft: '8px' }}>
                ShopNow
              </Link>
            </Typography>
            <Stack direction="row" alignItems="center" spacing={0.5} sx={{ flex: 1, justifyContent: 'flex-end' }}>
              <Typography variant="body2" sx={{ fontSize: '14px' }}>English</Typography>
              <ArrowDownIcon fontSize="small" />
            </Stack>
          </Stack>
        </Container>
      </Box>

      <AppBar position="static" sx={{ bgcolor: 'white', color: 'black', boxShadow: 'none', borderBottom: '0.5px solid rgba(0,0,0,0.3)', pt: 2, pb: 1 }}>
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ justifyContent: 'space-between', minHeight: '60px !important' }}>
            <Typography
              variant="h4"
              noWrap
              component={Link}
              href="/"
              sx={{
                fontWeight: 700,
                color: 'inherit',
                textDecoration: 'none',
                letterSpacing: '1px',
                fontSize: '24px'
              }}
            >
              Exclusive
            </Typography>

            <Stack direction="row" spacing={6} sx={{ display: { xs: 'none', md: 'flex' } }}>
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  style={{
                    textDecoration: 'none',
                    color: 'black',
                    fontSize: '16px',
                    borderBottom: pathname === link.href ? '1px solid black' : 'none',
                    paddingBottom: '2px'
                  }}
                >
                  {link.name}
                </Link>
              ))}
            </Stack>

            <Stack direction="row" spacing={2} alignItems="center">
              <Search>
                <SearchIconWrapper>
                  <SearchIcon />
                </SearchIconWrapper>
                <StyledInputBase
                  placeholder="What are you looking for?"
                  inputProps={{ 'aria-label': 'search' }}
                />
              </Search>
              <Stack direction="row" spacing={1}>
                <Link href="/wishlist" style={{ color: 'black', textDecoration: 'none' }}>
                  <HeartIcon />
                </Link>
                <Link href="/cart" style={{ color: 'black', textDecoration: 'none' }}>
                  <CartIcon />
                </Link>
              </Stack>
            </Stack>
          </Toolbar>
        </Container>
      </AppBar>
    </Box>
  );
}
