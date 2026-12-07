// src/app/home/components/FeaturedVillas.tsx
// NEW SECTION — highest conversion impact
// Shows bookable villa cards directly on homepage
"use client";

import { useCallback } from "react";
import {
  Box,
  Button,
  Chip,
  IconButton,
  Typography,
  useTheme,
} from "@mui/material";

import {
  IoBedOutline as BedIcon,
  IoPeopleOutline as PeopleIcon,
  IoArrowForwardOutline as ArrowForwardIcon,
} from "react-icons/io5";
import { PiSwimmingPoolLight as PoolIcon } from "react-icons/pi";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { usePropertyStore } from "@/context/PropertyContext";
import { formatINR } from "@/app/components/property/BookingWidget";
import Carousel from "@/application/carousel";
import { SwiperSlide } from "swiper/react";
import Link from "next/link";
import { BiChevronRightCircle } from "react-icons/bi";
import { FiArrowRight } from "react-icons/fi";

export const FeaturedVillas = () => {
  const router = useRouter();
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const { properties } = usePropertyStore();

  // Show first 4 properties that have direct booking enabled
  const featured = properties.filter((p) => p.booking_type === "DIRECT");

  // Fallback to any properties if none are direct
  // const display = featured.length > 0 ? featured : properties.slice(0, 4);

  function toPropertySlug(name: string, id: string): string {
    const test = `${name
      .toLowerCase()
      .replaceAll(/[^a-z0-9\s]/g, "")
      .replaceAll(/\s+/g, "-")
      .replaceAll(/-+/g, "-")
      .trim()}-${id.slice(0, 8)}`;
    console.log("test:", test);

    return test;
  }

  const handleNavigate = useCallback(
    (name: string, id: string) =>
      router.push(`/property/${toPropertySlug(name, id)}`),
    [router],
  );

  if (!featured.length) return null;

  return (
    <section className="md:-mt-5.5">
      <div className="container">
        {/* <FadeInSection> */}
        <Box
          sx={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            mb: { xs: 4, md: 5 },
            flexWrap: "wrap",
            gap: 2,
          }}
        >
          <Box>
            <Typography variant="h4" sx={{ mb: 0.75 }}>
              Our Handpicked Villas
            </Typography>
            <Typography color="text.secondary">
              Premium stays curated for unforgettable experiences. We visit{" "}
              <br />
              every home before it joins the collection.
            </Typography>
          </Box>
          <Button
            variant="outlined"
            endIcon={<ArrowForwardIcon />}
            onClick={() => router.push("/stays/all")}
            sx={{ flexShrink: 0 }}
          >
            View all villas
          </Button>
        </Box>

        <Carousel
          breakpoints={{
            320: { slidesPerView: 2, spaceBetween: 8 },
            480: { slidesPerView: 3, spaceBetween: 12 },
            900: { slidesPerView: 4, spaceBetween: 16 },
          }}
          slidesPerView={4}
          spaceBetween={16}
          showDots={false}
          arrowPosition="outside"
        >
          {featured.map((property, idx) => {
            const slug = toPropertySlug(property.name, property.property_id);
            const bannerImg =
              property.banner_image?.image_url ??
              property.carousel_images?.[0]?.image_url ??
              null;
            const weekdayPrice = Math.round(
              (property.starting_price || 0) *
                (1 + (property.vbs_commission ?? 13) / 100),
            );

            return (
              <SwiperSlide key={property.property_id}>
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, margin: "-60px" }}
                  transition={{
                    duration: 0.75,
                    ease: [0.22, 1, 0.36, 1],
                    // delay: idx * 0.03,
                  }}
                  whileHover={{ y: -6 }}
                >
                  {/* Single Link wrapping the whole card — gives Google the villa name as anchor context */}
                  <Link
                    href={`/property/${slug}`}
                    prefetch={false}
                    aria-label={property.name}
                    style={{ textDecoration: "none", display: "block" }}
                    className="group"
                  >
                    <Box
                      sx={{
                        borderRadius: "15px",
                        border: "1px solid",
                        borderColor: "divider",
                        overflow: "hidden",
                        bgcolor: "background.paper",
                        transition: "box-shadow 0.25s",
                        background: theme.palette.background.default,
                        cursor: "pointer",
                        "&:hover": {
                          boxShadow: isDark
                            ? "0 12px 40px rgba(0,0,0,0.5)"
                            : "0 12px 40px rgba(4,66,49,0.1)",
                        },
                        height: "100%",
                        display: "flex",
                        flexDirection: "column",
                      }}
                    >
                      {/* Image */}
                      <Box
                        sx={{
                          position: "relative",
                          aspectRatio: "4/3",
                          overflow: "hidden",
                          flexShrink: 0,
                        }}
                      >
                        {bannerImg ? (
                          <Image
                            src={bannerImg}
                            alt={property.name}
                            fill
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                            style={{ objectFit: "cover" }}
                            className="transition-transform duration-750 group-hover:scale-102"
                          />
                        ) : (
                          <Box
                            sx={{
                              width: "100%",
                              height: "100%",
                              bgcolor: "action.hover",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                            }}
                          >
                            <PoolIcon
                              fontSize={14}
                              color={theme.palette.text.disabled}
                            />
                          </Box>
                        )}

                        {property.booking_type === "DIRECT" && (
                          <Box
                            sx={{
                              position: "absolute",
                              top: 10,
                              left: 10,
                              bgcolor: "primary.light",
                              color: "#fff",
                              fontSize: 10,
                              fontWeight: 700,
                              px: 1,
                              py: 0.25,
                              borderRadius: 1,
                              letterSpacing: 0.5,
                            }}
                          >
                            INSTANT BOOK
                          </Box>
                        )}
                      </Box>

                      {/* Details */}
                      <Box
                        sx={{
                          p: 2,
                          display: "flex",
                          flexDirection: "column",
                          gap: 1,
                          flex: 1,
                        }}
                      >
                        <Typography variant="body1" fontWeight={700} noWrap>
                          {property.name}
                        </Typography>
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{ mt: -0.5 }}
                        >
                          {property.city}, {property.state}
                        </Typography>

                        <Box
                          sx={{ display: "flex", gap: 0.75, flexWrap: "wrap" }}
                        >
                          {!!property.max_capacity && (
                            <Chip
                              icon={
                                <PeopleIcon
                                  fontSize={10}
                                  color="text.primary"
                                />
                              }
                              label={`${property.max_capacity} guests`}
                              size="small"
                              sx={{ fontSize: 11, height: 22 }}
                            />
                          )}
                          {!!property.bedroom_count && (
                            <Chip
                              icon={
                                <BedIcon fontSize={10} color="text.primary" />
                              }
                              label={`${property.bedroom_count} BHK`}
                              size="small"
                              sx={{ fontSize: 11, height: 22 }}
                            />
                          )}
                        </Box>

                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            mt: "auto",
                            pt: 1,
                            borderTop: "1px solid",
                            borderColor: "divider",
                          }}
                        >
                          <Box sx={{ width: "100%" }}>
                            {weekdayPrice && (
                              <div>
                                <Typography
                                  variant="body2"
                                  color="text.secondary"
                                  sx={{ fontSize: 11 }}
                                >
                                  from
                                </Typography>
                                <Typography
                                  variant="body1"
                                  fontWeight={800}
                                  color="primary"
                                  lineHeight={1.2}
                                >
                                  {formatINR(weekdayPrice)}{" "}
                                  <Typography
                                    component="span"
                                    variant="caption"
                                    color="text.secondary"
                                    fontWeight={400}
                                  >
                                    / night
                                  </Typography>
                                </Typography>
                              </div>
                            )}
                          </Box>
                          <IconButton>
                            <FiArrowRight />
                          </IconButton>

                          {/* Visually a button, but navigation is handled by the outer Link */}
                          {/* <Box
                            component="span"
                            sx={{
                              display: "inline-flex",
                              alignItems: "center",
                              justifyContent: "center",
                              // width: "100%",
                              mt: "4px",
                              px: 2,
                              py: "6px",
                              borderRadius: 1,
                              bgcolor: "primary.main",
                              color: "primary.contrastText",
                              fontSize: 13,
                              fontWeight: 600,
                              letterSpacing: 0.3,
                            }}
                          >
                            {property.booking_type === "DIRECT"
                              ? "Book Now"
                              : "Enquire"}
                          </Box> */}
                        </Box>
                      </Box>
                    </Box>
                  </Link>
                </motion.div>
              </SwiperSlide>
            );
          })}
        </Carousel>
        {/* </FadeInSection> */}
      </div>
    </section>
  );
};
