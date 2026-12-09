"use client";

import { Box, Typography } from "@mui/material";
import { SwiperSlide } from "swiper/react";
import Image from "next/image";
import { motion } from "motion/react";
import { Carousel } from "@/application/default";
import { FadeInSection } from "../home";
import propertyThemeMap from "@/lib/property-theme-config/propertyThemeConfig";

interface Props {
  onThemeSelect: (proptheme: string) => void;
}

export const ThemeSection = ({ onThemeSelect }: Props) => {
  const propertythemes = Object.keys(propertyThemeMap);

  return (
    <section className="relative">
      <div className="container">
        <FadeInSection>
          <Box sx={{ textAlign: "center", mb: { xs: 4, md: 6 } }}>
            <Typography variant="h4" sx={{ mb: 1 }}>
              Select your sanctuary of comfort and calm
            </Typography>
            <Typography color="text.secondary">
              Explore handpicked homes for every kind of getaway.
            </Typography>
          </Box>

          <Carousel
            autoplay={{ delay: 2600, disableOnInteraction: false }}
            breakpoints={{
              240: { slidesPerView: 2, spaceBetween: 12 },
              600: { slidesPerView: 3, spaceBetween: 16 },
              900: { slidesPerView: 5, spaceBetween: 16 },
            }}
            slidesPerView={5}
            spaceBetween={16}
            showDots={false}
            arrowVisibility="hidden"
          >
            <>
              {propertythemes.map((proptheme) => {
                const { label, subLabel, coverImg } =
                  propertyThemeMap[proptheme];

                return (
                  <SwiperSlide key={label}>
                    <motion.button
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      transition={{ duration: 0.18 }}
                      onClick={() => onThemeSelect(proptheme)}
                      aria-label={`${label}: ${subLabel}`}
                      style={{
                        display: "block",
                        width: "100%",
                        padding: 0,
                        border: "none",
                        background: "none",
                        cursor: "pointer",
                      }}
                    >
                      <Box
                        sx={{
                          position: "relative",
                          aspectRatio: "3 / 4",
                          borderRadius: '15px',
                          overflow: "hidden",
                          marginY: 2
                        }}
                      >
                        <Image
                          src={coverImg}
                          alt={label}
                          fill
                          sizes="(max-width: 600px) 45vw, 20vw"
                          style={{ objectFit: "cover" }}
                        />

                        {/* Dark gradient so the text stays readable */}
                        <Box
                          sx={{
                            position: "absolute",
                            inset: 0,
                            background:
                              "linear-gradient(to top, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0) 55%)",
                          }}
                        />

                        <Box
                          sx={{
                            position: "absolute",
                            left: 0,
                            right: 0,
                            bottom: 0,
                            p: 2,
                            textAlign: "center",
                            color: "common.white",
                          }}
                        >
                          <Typography variant="subtitle1" fontWeight={700}>
                            {label}
                          </Typography>
                          <Typography variant="body2">{subLabel}</Typography>
                        </Box>
                      </Box>
                    </motion.button>
                  </SwiperSlide>
                );
              })}
            </>
          </Carousel>
        </FadeInSection>
      </div>
    </section>
  );
};
