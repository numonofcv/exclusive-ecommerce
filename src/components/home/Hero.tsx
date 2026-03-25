import React from 'react'
import CategorySidebar from '../shared/CategorySidebar'
import { Box, Container, Stack } from '@mui/material'
import HeroSlider from './HeroSlider'

export default function Hero() {
    return (
        <Container maxWidth="lg">
            <Stack direction="row" spacing={5}>
                {/*Left Category*/}
                <Box sx={{
                    borderRight: '1px solid #e0e0e0',
                    display: { xs: 'none', md: 'block' }
                }}>
                    <CategorySidebar />
                </Box>

                {/*Right slider*/}
                <Box sx={{
                    flexGrow: 1,
                    pt: 5,
                    maxWidth: '892px'
                }}>
                    <HeroSlider />
                </Box>
            </Stack>
        </Container>
    )
}
