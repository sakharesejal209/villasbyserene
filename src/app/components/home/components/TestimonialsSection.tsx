// src/app/home/components/TestimonialsSection.tsx
"use client";

import Link from "next/link";
import { Avatar, Box, Card, Rating, Typography, useTheme } from "@mui/material";
import { FaQuoteLeft as QuoteIcon } from "react-icons/fa";

type GuestReview = {
  id: string;
  guestName: string;
  rating: number;
  reviewText: string;
  villaName: string;
  villaLocation: string;
  villaSlug: string;
  avatarUrl: string;
};

// Add or remove reviews here. Order maps to the desktop layout slots below.
const GUEST_REVIEWS: GuestReview[] = [
  {
    id: "navin",
    guestName: "Navin",
    rating: 5,
    reviewText:
      "Pictures don't do justice to this gorgeous villa! Beautifully designed, luxurious, spacious and thoughtfully equipped with everything you could need.",
    villaName: "One Cherry Blossom",
    villaLocation: "Karjat",
    villaSlug: "one-cherry-blossom-villa",
    avatarUrl: "/assets/navin.webp",
  },
  {
    id: "abhilash",
    guestName: "Abhilash Habbu",
    rating: 5,
    reviewText:
      "I really liked how calm and peaceful this place felt. The greenery, open space and quiet surroundings made it easy to relax. Mornings were slow, evenings were peaceful and the villa felt very comfortable overall.",
    villaName: "Elara",
    villaLocation: "Karjat",
    villaSlug: "elara-villa",
    avatarUrl: "/assets/abhilash.webp",
  },
  {
    id: "shreya",
    guestName: "Shreya",
    rating: 5,
    reviewText:
      "We visited this beautiful villa last week and booked it just a day before our trip and honestly, it was one of the best last-minute decisions we made! The drive from Pune was absolutely worth it!",
    villaName: "Poonam",
    villaLocation: "Navi Mumbai",
    villaSlug: "poonam-villa-by-serene",
    avatarUrl: "/assets/shreya.webp",
  },
  {
    id: "prithvish",
    guestName: "Prithvish Mundra",
    rating: 5,
    reviewText:
      "Have been there ample of time since its opening, superbly maintained and well kept villa, has a magnificent riverfront view. The host are quite friendly and welcoming.",
    villaName: "Rivermont",
    villaLocation: "Karjat",
    villaSlug: "rivermont-villa",
    avatarUrl: "/assets/prithvish.webp",
  },
  {
    id: "sanjay",
    guestName: "Sanjay",
    rating: 5,
    reviewText:
      "It was a perfect day out to celebrate my daughter's birthday. Secluded, peaceful beach front property. Last mile walk because of high tide will make the experience more special. Attendant and the cook made the stay comfortable.",
    villaName: "Ocean Pearl",
    villaLocation: "Navi Mumbai",
    villaSlug: "ocean-pearl-villa-by-serene",
    avatarUrl: "/assets/sanjay.webp",
  },
  {
    id: "akshata",
    guestName: "Akshata",
    rating: 4,
    reviewText:
      "We had a nice time at the villa. The loaction is  peaceful and the space was well maintained. Would recommend.",
    villaName: "Ritam's Villa",
    villaLocation: "Karjat",
    villaSlug: "ritams-villa",
    avatarUrl: "/assets/akshata.webp",
  },
];

// Desktop (md+) placement on a 12-column grid, one entry per review index.
const DESKTOP_SLOTS = [
  { gridColumn: "3 / 8", gridRow: 1 },
  { gridColumn: "8 / 13", gridRow: 1, mt: 3 },
  { gridColumn: "1 / 6", gridRow: 2 },
  { gridColumn: "6 / 11", gridRow: 2, mt: 3 },
  { gridColumn: "3 / 8", gridRow: 3 },
  { gridColumn: "8 / 13", gridRow: 3, mt: 3 },
];

const getInitials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

export const TestimonialsSection = () => {
  const theme = useTheme();
  return (
    <Box
      component="section"
      sx={{
        py: { xs: 6, md: 10 },
        px: { xs: 2, md: 4 },
        backgroundImage: "url('/assets/testimonials.webp')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <Typography
        variant="h4"
        align="center"
        sx={{
          mb: { xs: 3, md: 5 },
          color: theme.palette.mode == "light" ? "#10162F" : "#10162F",
        }}
      >
        What Our Guests Say
      </Typography>

      <Box
        sx={{
          maxWidth: 1100,
          mx: "auto",
          p: { xs: 2, md: 4 },
          borderRadius: 2,
          border: "1px solid",
          borderColor: "divider",
          bgcolor: "rgba(255,255,255,0.10)",
          backdropFilter: "blur(4px)",
          position: "relative",
        }}
      >
        <Box
          sx={{
            display: { xs: "none", md: "block" },
            position: "absolute",
            top: 24,
            left: 32,
            color: "common.white",
          }}
        >
          <QuoteIcon size={64} />
        </Box>

        <Box
          sx={{
            // Mobile: horizontal swipe row, one review per snap
            display: { xs: "flex", sm: "grid" },
            overflowX: { xs: "auto", sm: "visible" },
            scrollSnapType: { xs: "x mandatory", sm: "none" },
            scrollbarWidth: "none",
            "&::-webkit-scrollbar": { display: "none" },
            // Tablet and desktop: grid
            gridTemplateColumns: { sm: "1fr 1fr", md: "repeat(12, 1fr)" },
            gap: 2,
          }}
        >
          {GUEST_REVIEWS.map((review, index) => {
            const slot = DESKTOP_SLOTS[index % DESKTOP_SLOTS.length];
            return (
              <Card
                key={review.id}
                component={Link}
                href={`/property/${review.villaSlug}`}
                aria-label={`${review.guestName}'s review of ${review.villaName}, ${review.villaLocation}`}
                elevation={0}
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 1,
                  p: 2,
                  textDecoration: "none",
                  color: "inherit",
                  bgcolor:
                    theme.palette.mode == "light"
                      ? "#D9D9D9"
                      : "rgba(40,40,40,0.85)",
                  transition: "transform 0.2s ease, box-shadow 0.2s ease",
                  "&:hover": { transform: "translateY(-4px)", boxShadow: 3 },
                  flex: { xs: "0 0 80%", sm: "initial" },
                  scrollSnapAlign: "center",
                  gridColumn: { md: slot.gridColumn },
                  gridRow: { md: slot.gridRow },
                  mt: { md: slot.mt ?? 0 },
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <Avatar
                    src={review.avatarUrl}
                    alt={review.guestName}
                    sx={{ width: 32, height: 32, fontSize: 14 }}
                  >
                    {getInitials(review.guestName)}
                  </Avatar>
                  <Typography variant="subtitle2" fontWeight={600}>
                    {review.guestName}
                  </Typography>
                  <Rating value={review.rating} readOnly size="small" />
                </Box>

                <Typography variant="body2" sx={{ flex: 1 }}>
                  {review.reviewText}
                </Typography>

                <Typography variant="caption" fontWeight={700}>
                  Villa- {review.villaName}, {review.villaLocation}.
                </Typography>
              </Card>
            );
          })}
        </Box>
      </Box>
    </Box>
  );
};
