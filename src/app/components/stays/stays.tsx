// "use client";

// import { useState } from "react";
// import {
//   Box,
//   Button,
//   Card,
//   Chip,
//   Divider,
//   Typography,
//   useTheme,
// } from "@mui/material";

// import {
//   IoPeopleOutline as PeopleIcon,
//   IoBedOutline as BedIcon,
// } from "react-icons/io5";

// import { useSearchParams } from "next/navigation";
// import Image from "next/image";

// import { Carousel, EmptyState } from "@/application/default";
// import { SwiperSlide } from "swiper/react";
// import propertyThemeMap from "@/lib/property-theme-config/propertyThemeConfig";
// import { getCardPrice } from "@/lib/pricing.utils.ts";
// import {
//   BookingType,
//   PropertyDetailDTO,
//   PropertyListItemDTO,
// } from "@/app/@types";
// import Link from "next/link";
// import amenityIconMap from "@/lib/amenity-icon-config/amenityIconConfig";
// import VillaTagBadges from "@/lib/villa-tag-config/villaTagConfig";

// type StaysPropType = {
//   propertiesData: PropertyListItemDTO[];
// };

// export const getAccomodation = (type: string) => {
//   switch (type) {
//     case "ENTIRE_HOME":
//       return "Entire Home";
//     case "SEPARATE_ROOMS":
//       return "Separate Rooms";
//     case "ENTIRE_HOME_AND_SEPARATE_ROOMS":
//       return "Entire Home & Separate Rooms";
//     default:
//       return type;
//   }
// };

// const Stays = ({ propertiesData }: StaysPropType) => {
//   const searchParams = useSearchParams();
//   const theme = useTheme();
//   const [fits, setFits] = useState<Record<string, "cover" | "contain">>({});

//   const checkIn = searchParams.get("checkIn");
//   const checkOut = searchParams.get("checkOut");
//   const guests = searchParams.get("guests");

//   const buildUrl = (property: PropertyListItemDTO) => {
//     const params = new URLSearchParams();
//     if (checkIn) params.set("checkIn", checkIn);
//     if (checkOut) params.set("checkOut", checkOut);
//     if (guests) params.set("guests", guests);
//     return `/property/${property.slug}${params.toString() ? `?${params.toString()}` : ""}`;
//   };

//   return (
//     <div className="col-span-12 md:col-span-9 w-full px-4 min-h-screen">
//       {propertiesData.length ? (
//         <Box
//           sx={{
//             display: "grid",
//             gridTemplateColumns: { xs: "1fr", sm: "1fr" },
//             gap: 2,
//           }}
//         >
//           {propertiesData.map((item) => {
//             const isDirect = item.booking_type === BookingType.DIRECT;
//             const priceResult = getCardPrice(
//               item as PropertyDetailDTO,
//               checkIn,
//             );
//             const url = buildUrl(item);
//             const mappedAmenities = [...(item.amenities ?? [])]
//               .sort((a, b) => a.display_order - b.display_order)
//               .filter((a) => amenityIconMap[a.amenity_id]);

//             const totalAmenities = (item.amenities ?? []).length;
//             const shownAmenities = mappedAmenities.slice(0, 5);
//             const extraOnDesktop = Math.max(
//               0,
//               totalAmenities - Math.min(5, mappedAmenities.length),
//             );
//             const extraOnMobile = Math.max(
//               0,
//               totalAmenities - Math.min(4, mappedAmenities.length),
//             );

//             return (
//               <Link
//                 key={item.property_id}
//                 href={url}
//                 prefetch={false}
//                 aria-label={item.name}
//                 style={{
//                   textDecoration: "none",
//                   color: "inherit",
//                   display: "grid", // ← grid, not flex
//                 }}
//               >
//                 <Card
//                   // elevation={0}
//                   className="group transition-transform! duration-300! hover:scale-101"
//                   // className="group"
//                   sx={{
//                     display: "grid",
//                     gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
//                     gap: {xs: 0, md: 2},
//                     // flexDirection: "column",
//                     border: "1px solid",
//                     borderColor: "divider",
//                     overflow: "hidden",
//                     cursor: "pointer",
//                     transition: "all 0.2s ease",
//                   }}
//                 >
//                   {/* Image */}
//                   <Box
//                     sx={{
//                       position: "relative",
//                       aspectRatio: "16/9",
//                       overflow: "hidden",
//                     }}
//                   >
//                     <Carousel
//                       slidesPerView={1}
//                       variant="dark"
//                       hideArrows
//                       arrowVisibility="hover"
//                     >
//                       <>
//                         {item.carousel_images.map((e, idx) => (
//                           <SwiperSlide key={idx}>
//                             <Box
//                               sx={{
//                                 position: "relative",
//                                 width: "100%",
//                                 aspectRatio: "16/9",
//                               }}
//                             >
//                               <Image
//                                 src={e?.image_url ?? ""}
//                                 alt={e?.image_alt ?? item.name}
//                                 fill
//                                 // className="transition-transform! duration-300! group-hover:scale-105"
//                                 style={{
//                                   objectFit:
//                                     fits[`${item.property_id}-${idx}`] ??
//                                     "cover",
//                                   objectPosition: "center",
//                                   transition: "transform 0.3s ease",
//                                 }}
//                                 onLoadingComplete={(img) => {
//                                   const ratio =
//                                     img.naturalWidth / img.naturalHeight;
//                                   setFits((prev) => ({
//                                     ...prev,
//                                     [`${item.property_id}-${idx}`]:
//                                       ratio < 1 ? "contain" : "cover",
//                                   }));
//                                 }}
//                                 sizes="(max-width: 600px) 100vw, 50vw"
//                                 priority={idx === 0}
//                               />
//                             </Box>
//                           </SwiperSlide>
//                         ))}
//                       </>
//                     </Carousel>
//                   </Box>

//                   {/* Content */}
//                   <Box
//                     sx={{
//                       p: { xs: 1, md: 2.5 },
//                       display: "flex",
//                       flexDirection: "column",
//                       flex: 1,
//                       position: "relative",
//                     }}
//                   >
//                     <VillaTagBadges slug={item.slug} />

//                     <Typography variant="h5" sx={{ mb: 0.25, lineHeight: 1.3 }}>
//                       {item.name}
//                     </Typography>
//                     <Typography
//                       // variant="body1"
//                       // color="text.secondary"
//                       sx={{ mb: 1.5 }}
//                     >
//                       {item.area}, {item.state}
//                     </Typography>

//                     <Box sx={{ display: "flex", gap: 2, mb: 1.5 }}>
//                       <Box
//                         sx={{ display: "flex", alignItems: "center", gap: 0.5 }}
//                       >
//                         <PeopleIcon
//                           fontSize={18}
//                           // color={theme.palette.text.secondary}
//                         />
//                         <Typography>Upto {item.max_capacity} guests</Typography>
//                       </Box>
//                       <Typography>|</Typography>

//                       <Box
//                         sx={{ display: "flex", alignItems: "center", gap: 0.5 }}
//                       >
//                         <BedIcon fontSize={18} />
//                         <Typography>
//                           {item.bedroom_count} bedroom
//                           {item.bedroom_count === 1 ? "" : "s"}
//                         </Typography>
//                       </Box>
//                     </Box>

//                     {!!item.themes.filter((t) => t.theme_id !== "entireHome")
//                       .length && (
//                       <Box
//                         sx={{
//                           display: "flex",
//                           gap: 0.75,
//                           flexWrap: "wrap",
//                           mb: 1.5,
//                         }}
//                       >
//                         {item.themes
//                           .filter((t) => t.theme_id !== "entireHome")
//                           .slice(0, 3)
//                           .map((t) => (
//                             <Chip
//                               key={t.theme_id}
//                               label={
//                                 propertyThemeMap[t.theme_id]?.label ??
//                                 t.theme_id
//                               }
//                               size="small"
//                               variant="outlined"
//                               sx={{ fontSize: 11, height: 22, borderRadius: 1 }}
//                             />
//                           ))}
//                       </Box>
//                     )}

//                     <Divider sx={{ mb: 0 }} />

//                     {!!shownAmenities.length && (
//                       <Box
//                         sx={{
//                           display: "flex",
//                           alignItems: "center",
//                           gap: { xs: 1, sm: 1.5 },
//                           my: "auto",
//                           mb: 1.5,
//                         }}
//                       >
//                         {shownAmenities.map((amenity, index) => {
//                           const Icon = amenityIconMap[amenity.amenity_id];
//                           return (
//                             <Box
//                               key={amenity.amenity_id}
//                               sx={{
//                                 // 5th item is hidden on phones, so 4 fit without squeezing
//                                 display: {
//                                   xs: index === 4 ? "none" : "flex",
//                                   sm: "flex",
//                                 },
//                                 flexDirection: "column",
//                                 alignItems: "center",
//                                 gap: 0.5,
//                                 marginTop: 2,
//                                 flex: "1 1 0",
//                                 minWidth: 0,
//                                 maxWidth: { xs: 64, sm: 80 },
//                               }}
//                             >
//                               <Box
//                                 sx={{
//                                   fontSize: { xs: 20, sm: 24 },
//                                   lineHeight: 0,
//                                 }}
//                               >
//                                 <Icon size="1em" />
//                               </Box>
//                               <Typography
//                                 variant="caption"
//                                 sx={{
//                                   textAlign: "center",
//                                   wordBreak: "break-word",
//                                   display: "-webkit-box",
//                                   WebkitLineClamp: 2,
//                                   WebkitBoxOrient: "vertical",
//                                   overflow: "hidden",
//                                 }}
//                               >
//                                 {amenity.name}
//                               </Typography>
//                             </Box>
//                           );
//                         })}

//                         {/* Mobile count (4 shown) */}
//                         {extraOnMobile > 0 && (
//                           <Typography
//                             variant="caption"
//                             sx={{
//                               display: { xs: "flex", sm: "none" },
//                               alignItems: "center",
//                               // height: 20,
//                               // whiteSpace: "nowrap",
//                             }}
//                           >
//                             +{extraOnMobile} more
//                           </Typography>
//                         )}

//                         {/* Desktop count (5 shown) */}
//                         {extraOnDesktop > 0 && (
//                           <Typography
//                             variant="caption"
//                             sx={{
//                               display: { xs: "none", sm: "flex" },
//                               alignItems: "center",
//                             }}
//                           >
//                             +{extraOnDesktop} more
//                           </Typography>
//                         )}
//                       </Box>
//                     )}

//                     <Box sx={{ flex: 1 }} />
//                     <Divider sx={{ mb: 1.5 }} />

//                     <Box
//                       sx={{
//                         display: "flex",
//                         alignItems: "center",
//                         justifyContent: "space-between",
//                         gap: 1,
//                       }}
//                     >
//                       <Box>
//                         {priceResult ? (
//                           <Box
//                             sx={{
//                               display: "flex",
//                               alignItems: "baseline",
//                               gap: 0.5,
//                             }}
//                           >
//                             {priceResult.type === "starting" && (
//                               <Typography
//                                 variant="caption"
//                                 color="text.secondary"
//                               >
//                                 From
//                               </Typography>
//                             )}
//                             <Typography
//                               variant="h5"
//                               fontWeight={600}
//                               color="primary"
//                             >
//                               ₹{priceResult.price.toLocaleString("en-IN")}/-
//                             </Typography>
//                             <Typography
//                               variant="caption"
//                               color="text.secondary"
//                             >
//                               Onwards
//                             </Typography>
//                           </Box>
//                         ) : (
//                           <Typography
//                             variant="body2"
//                             color="text.secondary"
//                             fontWeight={500}
//                           >
//                             Enquire for pricing
//                           </Typography>
//                         )}
//                       </Box>

//                       {/* Span, not Button — navigation handled by outer Link */}
//                       <Button variant="contained" size="small">
//                         {isDirect ? "Book Now" : "Enquire Now"}
//                       </Button>
//                     </Box>
//                   </Box>
//                 </Card>
//               </Link>
//             );
//           })}
//         </Box>
//       ) : (
//         <EmptyState
//           message="No properties found"
//           description="Try adjusting your filters or dates"
//         />
//       )}
//     </div>
//   );
// };

// export default Stays;

"use client";

import { useState } from "react";
import {
  Box,
  Button,
  Card,
  Chip,
  Divider,
  Skeleton,
  Typography,
  useTheme,
} from "@mui/material";

import {
  IoPeopleOutline as PeopleIcon,
  IoBedOutline as BedIcon,
} from "react-icons/io5";

import { useSearchParams } from "next/navigation";
import Image from "next/image";

import { Carousel, EmptyState } from "@/application/default";
import { SwiperSlide } from "swiper/react";
import propertyThemeMap from "@/lib/property-theme-config/propertyThemeConfig";
import { getCardPrice } from "@/lib/pricing.utils.ts";
import {
  BookingType,
  PropertyDetailDTO,
  PropertyListItemDTO,
} from "@/app/@types";
import Link from "next/link";
import amenityIconMap from "@/lib/amenity-icon-config/amenityIconConfig";
import VillaTagBadges from "@/lib/villa-tag-config/villaTagConfig";

// NEW: must match GST_RATE in the backend pricing service
const GST_RATE = 18;

type StaysPropType = {
  propertiesData: PropertyListItemDTO[];
  loading?: boolean; // NEW: true while the dated prices are loading
};

// NEW: placeholder with the same layout as a property card
const StaySkeletonCard = () => (
  <Card
    sx={{
      display: "grid",
      gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
      gap: { xs: 0, md: 2 },
      border: "1px solid",
      borderColor: "divider",
      overflow: "hidden",
    }}
  >
    <Skeleton
      variant="rectangular"
      animation="wave"
      sx={{ width: "100%", height: "auto", aspectRatio: "16/9" }}
    />
    <Box
      sx={{
        p: { xs: 1, md: 2.5 },
        display: "flex",
        flexDirection: "column",
        gap: 1,
      }}
    >
      <Skeleton variant="text" width="60%" height={32} />
      <Skeleton variant="text" width="40%" />
      <Skeleton variant="text" width="55%" />
      <Skeleton variant="rounded" width="45%" height={22} />
      <Box sx={{ flex: 1, minHeight: 24 }} />
      <Skeleton variant="text" width="50%" height={40} />
    </Box>
  </Card>
);

export const getAccomodation = (type: string) => {
  switch (type) {
    case "ENTIRE_HOME":
      return "Entire Home";
    case "SEPARATE_ROOMS":
      return "Separate Rooms";
    case "ENTIRE_HOME_AND_SEPARATE_ROOMS":
      return "Entire Home & Separate Rooms";
    default:
      return type;
  }
};

const Stays = ({ propertiesData, loading = false }: StaysPropType) => {
  const searchParams = useSearchParams();
  const theme = useTheme();
  const [fits, setFits] = useState<Record<string, "cover" | "contain">>({});

  const checkIn = searchParams.get("checkIn");
  const checkOut = searchParams.get("checkOut");
  const guests = searchParams.get("guests");

  // NEW: nights in the search, to show the stay total when it is more than one
  const nights =
    checkIn && checkOut
      ? Math.round(
          (Date.parse(`${checkOut}T00:00:00Z`) -
            Date.parse(`${checkIn}T00:00:00Z`)) /
            86_400_000,
        )
      : 0;

  const buildUrl = (property: PropertyListItemDTO) => {
    const params = new URLSearchParams();
    if (checkIn) params.set("checkIn", checkIn);
    if (checkOut) params.set("checkOut", checkOut);
    if (guests) params.set("guests", guests);
    return `/property/${property.slug}${params.toString() ? `?${params.toString()}` : ""}`;
  };

  return (
    <div className="col-span-12 md:col-span-9 w-full px-4 min-h-screen">
      {loading ? (
        // NEW: while the dated list loads, show skeletons, never the empty state
        <Box
          aria-busy="true"
          sx={{ display: "grid", gridTemplateColumns: "1fr", gap: 2 }}
        >
          {[0, 1, 2].map((i) => (
            <StaySkeletonCard key={i} />
          ))}
        </Box>
      ) : propertiesData.length ? (
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", sm: "1fr" },
            gap: 2,
          }}
        >
          {propertiesData.map((item) => {
            const isDirect = item.booking_type === BookingType.DIRECT;
            const priceResult = getCardPrice(
              item as PropertyDetailDTO,
              checkIn,
            );
            const url = buildUrl(item);

            // NEW: the price the guest actually pays per night. The backend sends
            // `allInPrice` (seasonal rates for the searched dates, extra guests,
            // property charges and GST). If it is missing (backend not updated yet)
            // we fall back to base rate plus property charges and GST.
            const extra = item as PropertyListItemDTO & {
              vbs_commission?: number | null;
              allInPrice?: number | null;
              allInTotal?: number | null;
            };
            const hasDates = !!(checkIn && checkOut);
            const commissionPct = Number(extra.vbs_commission ?? 0);
            const fallbackPrice = priceResult
              ? (() => {
                  const commission = Math.round(
                    (priceResult.price * commissionPct) / 100,
                  );
                  const gst = Math.round((commission * GST_RATE) / 100);
                  return priceResult.price + commission + gst;
                })()
              : null;
            const allInPrice = extra.allInPrice ?? fallbackPrice;
            // NEW: for 2+ nights show what the guest pays for the stay, which is
            // the number the booking widget shows. Per night stays as a hint.
            const stayTotal =
              nights > 1 && allInPrice != null
                ? (extra.allInTotal ?? allInPrice * nights)
                : null;
            const mappedAmenities = [...(item.amenities ?? [])]
              .sort((a, b) => a.display_order - b.display_order)
              .filter((a) => amenityIconMap[a.amenity_id]);

            const totalAmenities = (item.amenities ?? []).length;
            const shownAmenities = mappedAmenities.slice(0, 5);
            const extraOnDesktop = Math.max(
              0,
              totalAmenities - Math.min(5, mappedAmenities.length),
            );
            const extraOnMobile = Math.max(
              0,
              totalAmenities - Math.min(4, mappedAmenities.length),
            );

            return (
              <Link
                key={item.property_id}
                href={url}
                prefetch={false}
                aria-label={item.name}
                style={{
                  textDecoration: "none",
                  color: "inherit",
                  display: "grid", // ← grid, not flex
                }}
              >
                <Card
                  // elevation={0}
                  className="group transition-transform! duration-300! hover:scale-101"
                  // className="group"
                  sx={{
                    display: "grid",
                    gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
                    gap: { xs: 0, md: 2 },
                    // flexDirection: "column",
                    border: "1px solid",
                    borderColor: "divider",
                    overflow: "hidden",
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                  }}
                >
                  {/* Image */}
                  <Box
                    sx={{
                      position: "relative",
                      aspectRatio: "16/9",
                      overflow: "hidden",
                    }}
                  >
                    <Carousel
                      slidesPerView={1}
                      variant="dark"
                      hideArrows
                      arrowVisibility="hover"
                    >
                      <>
                        {item.carousel_images.map((e, idx) => (
                          <SwiperSlide key={idx}>
                            <Box
                              sx={{
                                position: "relative",
                                width: "100%",
                                aspectRatio: "16/9",
                              }}
                            >
                              <Image
                                src={e?.image_url ?? ""}
                                alt={e?.image_alt ?? item.name}
                                fill
                                // className="transition-transform! duration-300! group-hover:scale-105"
                                style={{
                                  objectFit:
                                    fits[`${item.property_id}-${idx}`] ??
                                    "cover",
                                  objectPosition: "center",
                                  transition: "transform 0.3s ease",
                                }}
                                onLoadingComplete={(img) => {
                                  const ratio =
                                    img.naturalWidth / img.naturalHeight;
                                  setFits((prev) => ({
                                    ...prev,
                                    [`${item.property_id}-${idx}`]:
                                      ratio < 1 ? "contain" : "cover",
                                  }));
                                }}
                                sizes="(max-width: 600px) 100vw, 50vw"
                                priority={idx === 0}
                              />
                            </Box>
                          </SwiperSlide>
                        ))}
                      </>
                    </Carousel>
                  </Box>

                  {/* Content */}
                  <Box
                    sx={{
                      p: { xs: 1, md: 2.5 },
                      display: "flex",
                      flexDirection: "column",
                      flex: 1,
                      position: "relative",
                    }}
                  >
                    <VillaTagBadges slug={item.slug} />

                    <Typography variant="h5" sx={{ mb: 0.25, lineHeight: 1.3 }}>
                      {item.name}
                    </Typography>
                    <Typography
                      // variant="body1"
                      // color="text.secondary"
                      sx={{ mb: 1.5 }}
                    >
                      {item.area}, {item.state}
                    </Typography>

                    <Box sx={{ display: "flex", gap: 2, mb: 1.5 }}>
                      <Box
                        sx={{ display: "flex", alignItems: "center", gap: 0.5 }}
                      >
                        <PeopleIcon
                          fontSize={18}
                          // color={theme.palette.text.secondary}
                        />
                        <Typography>Upto {item.max_capacity} guests</Typography>
                      </Box>
                      <Typography>|</Typography>

                      <Box
                        sx={{ display: "flex", alignItems: "center", gap: 0.5 }}
                      >
                        <BedIcon fontSize={18} />
                        <Typography>
                          {item.bedroom_count} bedroom
                          {item.bedroom_count === 1 ? "" : "s"}
                        </Typography>
                      </Box>
                    </Box>

                    {!!item.themes.filter((t) => t.theme_id !== "entireHome")
                      .length && (
                      <Box
                        sx={{
                          display: "flex",
                          gap: 0.75,
                          flexWrap: "wrap",
                          mb: 1.5,
                        }}
                      >
                        {item.themes
                          .filter((t) => t.theme_id !== "entireHome")
                          .slice(0, 3)
                          .map((t) => (
                            <Chip
                              key={t.theme_id}
                              label={
                                propertyThemeMap[t.theme_id]?.label ??
                                t.theme_id
                              }
                              size="small"
                              variant="outlined"
                              sx={{ fontSize: 11, height: 22, borderRadius: 1 }}
                            />
                          ))}
                      </Box>
                    )}

                    <Divider sx={{ mb: 0 }} />

                    {!!shownAmenities.length && (
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: { xs: 1, sm: 1.5 },
                          my: "auto",
                          mb: 1.5,
                        }}
                      >
                        {shownAmenities.map((amenity, index) => {
                          const Icon = amenityIconMap[amenity.amenity_id];
                          return (
                            <Box
                              key={amenity.amenity_id}
                              sx={{
                                // 5th item is hidden on phones, so 4 fit without squeezing
                                display: {
                                  xs: index === 4 ? "none" : "flex",
                                  sm: "flex",
                                },
                                flexDirection: "column",
                                alignItems: "center",
                                gap: 0.5,
                                marginTop: 2,
                                flex: "1 1 0",
                                minWidth: 0,
                                maxWidth: { xs: 64, sm: 80 },
                              }}
                            >
                              <Box
                                sx={{
                                  fontSize: { xs: 20, sm: 24 },
                                  lineHeight: 0,
                                }}
                              >
                                <Icon size="1em" />
                              </Box>
                              <Typography
                                variant="caption"
                                sx={{
                                  textAlign: "center",
                                  wordBreak: "break-word",
                                  display: "-webkit-box",
                                  WebkitLineClamp: 2,
                                  WebkitBoxOrient: "vertical",
                                  overflow: "hidden",
                                }}
                              >
                                {amenity.name}
                              </Typography>
                            </Box>
                          );
                        })}

                        {/* Mobile count (4 shown) */}
                        {extraOnMobile > 0 && (
                          <Typography
                            variant="caption"
                            sx={{
                              display: { xs: "flex", sm: "none" },
                              alignItems: "center",
                              // height: 20,
                              // whiteSpace: "nowrap",
                            }}
                          >
                            +{extraOnMobile} more
                          </Typography>
                        )}

                        {/* Desktop count (5 shown) */}
                        {extraOnDesktop > 0 && (
                          <Typography
                            variant="caption"
                            sx={{
                              display: { xs: "none", sm: "flex" },
                              alignItems: "center",
                            }}
                          >
                            +{extraOnDesktop} more
                          </Typography>
                        )}
                      </Box>
                    )}

                    <Box sx={{ flex: 1 }} />
                    <Divider sx={{ mb: 1.5 }} />

                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 1,
                      }}
                    >
                      <Box>
                        {priceResult ? (
                          <Box
                            sx={{
                              display: "flex",
                              alignItems: "baseline",
                              flexWrap: "wrap",
                              gap: 0.5,
                            }}
                          >
                            {priceResult.type === "starting" && !hasDates && (
                              <Typography
                                variant="caption"
                                color="text.secondary"
                              >
                                From
                              </Typography>
                            )}
                            <Typography
                              variant="h5"
                              fontWeight={600}
                              color="primary"
                            >
                              ₹
                              {(
                                stayTotal ??
                                allInPrice ??
                                priceResult.price
                              ).toLocaleString("en-IN")}
                              /-
                            </Typography>
                            <Typography
                              variant="caption"
                              color="text.secondary"
                            >
                              {stayTotal !== null
                                ? `for ${nights} nights${guests ? `, ${guests} guests` : ""}`
                                : `per night${guests && hasDates ? ` for ${guests} guests` : ""}`}
                              , incl. taxes &amp; fees
                            </Typography>
                            {stayTotal !== null && (
                              <Typography
                                variant="caption"
                                color="text.secondary"
                              >
                                (₹{allInPrice?.toLocaleString("en-IN")} per
                                night)
                              </Typography>
                            )}
                          </Box>
                        ) : (
                          <Typography
                            variant="body2"
                            color="text.secondary"
                            fontWeight={500}
                          >
                            Enquire for pricing
                          </Typography>
                        )}
                      </Box>

                      {/* Span, not Button — navigation handled by outer Link */}
                      <Button variant="contained" size="small">
                        {isDirect ? "Book Now" : "Enquire Now"}
                      </Button>
                    </Box>
                  </Box>
                </Card>
              </Link>
            );
          })}
        </Box>
      ) : (
        <EmptyState
          message="No properties found"
          description="Try adjusting your filters or dates"
        />
      )}
    </div>
  );
};

export default Stays;
