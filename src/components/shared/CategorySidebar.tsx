"use client";

import {
    List,
    ListItem,
    ListItemButton,
    ListItemText,
    Collapse,
    Box
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { useState } from "react";

export default function CategorySidebar() {
    const [openIndex, setOpenIndex] = useState(null);

    const categories = [
        {
            name: "Woman's Fashion",
            sub: ["Dresses", "Shoes", "Bags"]
        },
        {
            name: "Men's Fashion",
            sub: ["Shirts", "Watches", "Shoes"]
        },
        { name: "Electronics" },
        { name: "Home & Lifestyle" },
        { name: "Medicine" },
        { name: "Sports & Outdoor" },
        { name: "Baby & Toys" },
        { name: "Groceries & Pets" },
        { name: "Health & Beauty" },
    ];

    const handleClick = (index: any) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <Box sx={{ width: '217px', pt: 2, pb: 2, pr: 2 }} >
            <List>
                {categories.map((category, index) => (
                    <Box key={index}>
                        <ListItem disablePadding>
                            <ListItemButton
                                onClick={() => category.sub && handleClick(index)}
                                sx={{
                                    py: 1,
                                    px: 0,
                                    "&:hover": {
                                        color: "#db4444",
                                        bgcolor: "transparent"
                                    }
                                }}
                            >
                                <ListItemText
                                    primary={category.name}
                                    primaryTypographyProps={{
                                        fontSize: "16px",
                                        fontWeight: 400
                                    }}
                                />

                                {category.sub && (
                                    <ExpandMoreIcon
                                        sx={{
                                            fontSize: 20,
                                            transition: "0.3s",
                                            transform:
                                                openIndex === index
                                                    ? "rotate(0deg)"
                                                    : "rotate(-90deg)"
                                        }}
                                    />
                                )}
                            </ListItemButton>
                        </ListItem>

                        {category.sub && (
                            <Collapse
                                in={openIndex === index}
                                timeout="auto"
                                unmountOnExit
                            >
                                <List disablePadding>
                                    {category.sub.map((subItem, i) => (
                                        <ListItem key={i} disablePadding>
                                            <ListItemButton
                                                sx={{
                                                    pl: 4,
                                                    py: 0.7,
                                                    "&:hover": {
                                                        color: "#db4444",
                                                        bgcolor: "transparent"
                                                    }
                                                }}
                                            >
                                                <ListItemText
                                                    primary={subItem}
                                                    primaryTypographyProps={{
                                                        fontSize: "14px"
                                                    }}
                                                />
                                            </ListItemButton>
                                        </ListItem>
                                    ))}
                                </List>
                            </Collapse>
                        )}
                    </Box>
                ))}
            </List>
        </Box>
    );
}