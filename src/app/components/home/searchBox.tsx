// // "use client";

// // import {
// //   Autocomplete,
// //   Box,
// //   Button,
// //   CircularProgress,
// //   styled,
// //   TextField,
// //   Typography,
// //   useTheme,
// // } from "@mui/material";
// // import { IoSearchOutline } from "react-icons/io5";

// // import React, { FormEvent, useState } from "react";
// // import { useRouter } from "next/navigation";
// // import { DatePicker } from "@mui/x-date-pickers";
// // import { PickerValue } from "@mui/x-date-pickers/internals";
// // import dayjs from "dayjs";
// // import { propertiesService } from "@/app/@services";
// // import { usePropertyStore } from "@/context/PropertyContext";
// // import { track } from "@/lib/metaPixel";

// // export const locations = [
// //   "All",
// //   "Pune",
// //   "Karjat",
// //   "Alibaug",
// //   "Navi-Mumbai",
// //   "Udaipur",
// // ];

// // const CustomDatePicker = styled(DatePicker)({
// //   "& .MuiPickersInputBase-root": { borderRadius: "4px" },
// // });

// // const SearchBox = ({ isMobile }: { isMobile: boolean }) => {
// //   const [location, setLocation] = useState<string>("All");
// //   const [guests, setGuests] = useState<number>(6);
// //   const [checkIn, setCheckIn] = useState<PickerValue>(dayjs());
// //   const [checkOut, setCheckOut] = useState<PickerValue>(dayjs().add(1, "day"));

// //   const [loadingButton, setLoadingButton] = useState(false);
// //   const router = useRouter();
// //   const theme = useTheme();
// //   const { setAvailabilityCache } = usePropertyStore();

// //   const handleSubmit = async (e: FormEvent) => {
// //     e.preventDefault();
// //     track("Search", {
// //       search_string: location,
// //       checkin_date: checkIn,
// //       checkout_date: checkOut,
// //       num_adults: guests,
// //     });
// //     if (loadingButton) return;

// //     setLoadingButton(true);

// //     const citySlug = location
// //       ? location.toLowerCase().replaceAll(/\s+/g, "-")
// //       : "all";
// //     const checkInStr = checkIn ? checkIn.format("YYYY-MM-DD") : null;
// //     const checkOutStr = checkOut ? checkOut.format("YYYY-MM-DD") : null;

// //     const params = new URLSearchParams();
// //     if (guests) params.set("guests", String(guests));
// //     if (checkInStr) params.set("checkIn", checkInStr);
// //     if (checkOutStr) params.set("checkOut", checkOutStr);

// //     try {
// //       if (checkInStr && checkOutStr) {
// //         const result = await propertiesService.getProperties({
// //           checkIn: checkInStr,
// //           checkOut: checkOutStr,
// //         });
// //         setAvailabilityCache({
// //           checkIn: checkInStr,
// //           checkOut: checkOutStr,
// //           properties: result,
// //         });
// //       }
// //     } catch {
// //       setLoadingButton(false);
// //     }

// //     router.push(`/stays/${citySlug}?${params.toString()}`);
// //   };

// //   return (
// //     <Box
// //       sx={{
// //         width: { sm: "95%", md: "85%" },
// //         height: isMobile ? "100%" : "132px",
// //         margin: "auto",
// //         marginTop: isMobile ? "0px" : "-93.13px",
// //         bgcolor: theme.palette.background.paper,
// //         borderRadius: "20px",
// //       }}
// //     >
// //       <Box
// //         sx={{ padding: isMobile ? 1 : 2.5, marginBottom: isMobile ? 0.5 : 0 }}
// //         className="w-full flex flex-col justify-center p-4 relative"
// //       >
// //         <form onSubmit={handleSubmit}>
// //           <div className="grid grid-cols-2 md:grid-cols-11 gap-3 md:gap-2 w-full">
// //             <Autocomplete
// //               className="col-span-2 mb-0! md:col-span-4"
// //               options={locations}
// //               value={location}
// //               onChange={(e, val) => setLocation(val || "")}
// //               disableClearable
// //               renderInput={(params) => (
// //                 <TextField {...params} label="Location" fullWidth />
// //               )}
// //             />

// //             <CustomDatePicker
// //               className="md:col-span-2 col-span-1"
// //               slotProps={{
// //                 textField: {
// //                   fullWidth: true,
// //                 },
// //               }}
// //               label="Check-in Date"
// //               format="DD/MM/YYYY"
// //               disablePast
// //               minDate={dayjs()}
// //               value={checkIn}
// //               onChange={(newVal) => {
// //                 if (newVal) {
// //                   setCheckIn(newVal);
// //                   if (newVal.isAfter(checkOut)) {
// //                     setCheckOut(newVal.add(1, "day"));
// //                   }
// //                 }
// //               }}
// //             />
// //             <CustomDatePicker
// //               className="md:col-span-2 col-span-1"
// //               label="Check-out Date"
// //               format="DD/MM/YYYY"
// //               disablePast
// //               slotProps={{ textField: { fullWidth: true } }}
// //               value={checkOut}
// //               onChange={(newVal) => {
// //                 if (newVal) setCheckOut(newVal);
// //               }}
// //             />
// //             <TextField
// //               className="md:col-span-2 col-span-2"
// //               type="number"
// //               label="Guests"
// //               fullWidth
// //               value={guests}
// //               onChange={(e) =>
// //                 setGuests(Math.max(1, Number.parseInt(e.target.value)))
// //               }
// //             />

// //             <Button
// //               className="md:col-span-1 col-span-2 w-full"
// //               size="small"
// //               variant="contained"
// //               type="submit"
// //               disabled={loadingButton}
// //               onClick={handleSubmit}
// //               startIcon={!loadingButton && <IoSearchOutline className="mr-1" />}
// //             >
// //               {loadingButton ? (
// //                 <CircularProgress size={20} color="inherit" />
// //               ) : (
// //                 "Search"
// //               )}
// //             </Button>
// //           </div>
// //         </form>
// //       </Box>
// //       {/* Trust stats */}
// //       <Box
// //         sx={{
// //           bgcolor: theme.palette.secondary.light,
// //           display: "flex",
// //           gap: isMobile ? 1 : 2,
// //           flexWrap: "wrap",
// //           padding: 1,
// //           position: "relative",
// //           borderRadius: "0px 0px 20px 20px",
// //         }}
// //       >
// //         {[
// //           { value: "22+", label: "Curated Villas" },
// //           { value: "6000+", label: "Happy Guests" },
// //           { value: "4.8★", label: "Average Rating" },
// //         ].map((stat) => (
// //           <Box
// //             key={stat.label}
// //             sx={{
// //               textAlign: "center",
// //               px: 1,
// //               py: 0.5,
// //               backdropFilter: "blur(8px)",
// //               bgcolor: "rgba(255,255,255,0.6)",
// //               borderRadius: 1,
// //               border: "1px solid rgba(255,255,255,0.15)",
// //               display: isMobile ? "block" : "flex",
// //               alignItems: "center",
// //               gap: 1,
// //             }}
// //           >
// //             <Typography
// //               sx={{
// //                 fontSize: 13,
// //                 fontWeight: 700,
// //                 color: "#414042",
// //                 lineHeight: 1,
// //               }}
// //             >
// //               {stat.value}
// //             </Typography>
// //             <Typography
// //               sx={{
// //                 fontSize: 11,
// //                 color: "#414042",
// //               }}
// //             >
// //               {stat.label}
// //             </Typography>
// //           </Box>
// //         ))}
// //       </Box>
// //     </Box>
// //   );
// // };

// // export default SearchBox;

// "use client";

// import React, { FormEvent, useEffect, useState } from "react";
// import { useRouter } from "next/navigation";
// import {
//   Autocomplete,
//   Box,
//   Button,
//   CircularProgress,
//   TextField,
//   Typography,
//   useTheme,
// } from "@mui/material";
// import { DatePicker } from "@mui/x-date-pickers";
// import { PickerValue } from "@mui/x-date-pickers/internals";
// import dayjs from "dayjs";
// import { propertiesService } from "@/app/@services";
// import { usePropertyStore } from "@/context/PropertyContext";
// import { track } from "@/lib/metaPixel";

// export const locations = [
//   "All",
//   "Pune",
//   "Karjat",
//   "Alibaug",
//   "Navi-Mumbai",
//   "Udaipur",
// ];

// type ActiveField = "where" | "when" | "guests" | null;

// const SearchBox = ({ isMobile }: { isMobile: boolean }) => {
//   const [location, setLocation] = useState<string>("All");
//   const [guests, setGuests] = useState<number>(10);
//   const [checkIn, setCheckIn] = useState<PickerValue>(dayjs());
//   const [checkOut, setCheckOut] = useState<PickerValue>(dayjs().add(1, "day"));
//   const [loadingButton, setLoadingButton] = useState(false);
//   const [activeField, setActiveField] = useState<ActiveField>(null);
//   const [locationOpen, setLocationOpen] = useState(false);
//   const [checkInOpen, setCheckInOpen] = useState(false);
//   const [checkOutOpen, setCheckOutOpen] = useState(false);

//   const router = useRouter();
//   const theme = useTheme();
//   const { setAvailabilityCache } = usePropertyStore();

//   const isLight = theme.palette.mode === "light";
//   const glassBg = isLight ? "rgba(238,234,232,0.80)" : "rgba(65,64,66,0.86)";
//   const glassShadow = isLight
//     ? "0 2px 20px rgba(0,0,0,0.09)"
//     : "0 2px 20px rgba(0,0,0,0.35)";
//   const activeBg = isLight
//     ? "rgba(255,255,255,0.90)"
//     : "rgba(255,255,255,0.13)";

//   const handleSubmit = async (e?: FormEvent) => {
//     e?.preventDefault();
//     track("Search", {
//       search_string: location,
//       checkin_date: checkIn,
//       checkout_date: checkOut,
//       num_adults: guests,
//     });
//     if (loadingButton) return;
//     setLoadingButton(true);
//     setActiveField(null);

//     const citySlug = location
//       ? location.toLowerCase().replaceAll(/\s+/g, "-")
//       : "all";
//     const checkInStr = checkIn ? checkIn.format("YYYY-MM-DD") : null;
//     const checkOutStr = checkOut ? checkOut.format("YYYY-MM-DD") : null;

//     const params = new URLSearchParams();
//     if (guests) params.set("guests", String(guests));
//     if (checkInStr) params.set("checkIn", checkInStr);
//     if (checkOutStr) params.set("checkOut", checkOutStr);

//     try {
//       if (checkInStr && checkOutStr) {
//         const result = await propertiesService.getProperties({
//           checkIn: checkInStr,
//           checkOut: checkOutStr,
//         });
//         setAvailabilityCache({
//           checkIn: checkInStr,
//           checkOut: checkOutStr,
//           properties: result,
//         });
//       }
//     } catch {
//       setLoadingButton(false);
//     }

//     router.push(`/stays/${citySlug}?${params.toString()}`);
//   };

//   const checkInLabel = checkIn ? checkIn.format("DD MMM") : null;
//   const checkOutLabel = checkOut ? checkOut.format("DD MMM") : null;
//   const whenDisplay =
//     checkInLabel && checkOutLabel
//       ? `${checkInLabel} – ${checkOutLabel}`
//       : "When?";

//   // Shared styles for each clickable section inside the pill
//   const sectionStyle = (field: ActiveField): React.CSSProperties => ({
//     display: "flex",
//     flexDirection: "column",
//     justifyContent: "center",
//     padding: "5px 20px",
//     borderRadius: "999px",
//     cursor: "pointer",
//     background: activeField === field ? activeBg : "transparent",
//     boxShadow:
//       activeField === field
//         ? isLight
//           ? "0 1px 8px rgba(0,0,0,0.10)"
//           : "0 1px 8px rgba(0,0,0,0.30)"
//         : "none",
//     transition: "background 0.2s ease, box-shadow 0.2s ease",
//     minWidth: isMobile ? "auto" : 160,
//     flex: 1,
//   });

//   const labelStyle: React.CSSProperties = {
//     fontSize: "0.68rem",
//     fontWeight: 700,
//     letterSpacing: "0.07em",
//     color: theme.palette.text.secondary,
//     marginBottom: 2,
//     lineHeight: 1,
//   };

//   const valueStyle: React.CSSProperties = {
//     fontSize: "0.88rem",
//     fontWeight: 500,
//     color: theme.palette.text.primary,
//     whiteSpace: "nowrap",
//     overflow: "hidden",
//     textOverflow: "ellipsis",
//   };

//   const divider = (
//     <Box
//       sx={{
//         width: "1px",
//         alignSelf: "stretch",
//         my: "10px",
//         bgcolor: "divider",
//         flexShrink: 0,
//       }}
//     />
//   );

//   if (isMobile) {
//     // Mobile: stacked form card, no pill tricks
//     return (
//       <Box
//         sx={{
//           width: "95%",
//           margin: "auto",
//           marginTop: "0px",
//         }}
//       >
//         <Box
//           sx={{
//             borderRadius: "20px",
//             background: glassBg,
//             backdropFilter: "blur(3px)",
//             boxShadow: glassShadow,
//             p: 2,
//             mb: 1.5,
//           }}
//         >
//           <form onSubmit={handleSubmit}>
//             <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
//               <Box>
//                 <Typography sx={{ ...labelStyle, mb: 0.5 }}>
//                   Where to?
//                 </Typography>
//                 <Autocomplete
//                   options={locations}
//                   value={location}
//                   onChange={(_, val) => setLocation(val || "All")}
//                   disableClearable
//                   size="small"
//                   renderInput={(params) => (
//                     <TextField
//                       {...params}
//                       placeholder="Destination"
//                       fullWidth
//                     />
//                   )}
//                 />
//               </Box>
//               <Box
//                 sx={{
//                   display: "grid",
//                   gridTemplateColumns: "1fr 1fr",
//                   gap: 1.5,
//                 }}
//               >
//                 <Box>
//                   <Typography sx={{ ...labelStyle, mb: 0.5 }}>
//                     Check-in
//                   </Typography>
//                   <DatePicker
//                     format="DD MMM YYYY"
//                     disablePast
//                     minDate={dayjs()}
//                     value={checkIn}
//                     onChange={(val) => {
//                       if (val) {
//                         setCheckIn(val);
//                         if (val.isAfter(checkOut))
//                           setCheckOut(val.add(1, "day"));
//                       }
//                     }}
//                     slotProps={{
//                       textField: { size: "small", fullWidth: true },
//                     }}
//                   />
//                 </Box>
//                 <Box>
//                   <Typography sx={{ ...labelStyle, mb: 0.5 }}>
//                     Check-out
//                   </Typography>
//                   <DatePicker
//                     format="DD MMM YYYY"
//                     disablePast
//                     value={checkOut}
//                     onChange={(val) => {
//                       if (val) setCheckOut(val);
//                     }}
//                     slotProps={{
//                       textField: { size: "small", fullWidth: true },
//                     }}
//                   />
//                 </Box>
//               </Box>
//               <Box>
//                 <Typography sx={{ ...labelStyle, mb: 0.5 }}>Guests</Typography>
//                 <TextField
//                   size="small"
//                   fullWidth
//                   value={guests}
//                   onChange={(e) =>
//                     setGuests(Math.max(1, parseInt(e.target.value) || 1))
//                   }
//                   inputProps={{ min: 1 }}
//                 />
//               </Box>
//               <Button
//                 type="submit"
//                 variant="contained"
//                 disabled={loadingButton}
//                 fullWidth
//                 sx={{ borderRadius: "999px", py: 1.25, gap: 1 }}
//               >
//                 {loadingButton ? (
//                   <CircularProgress size={18} color="inherit" />
//                 ) : (
//                   "Search"
//                 )}
//               </Button>
//             </Box>
//           </form>
//         </Box>

//         {/* Trust stats */}
//         <Box
//           sx={{
//             bgcolor: (t) =>
//               t.palette.mode === "light"
//                 ? t.palette.secondary.light
//                 : "rgba(255,255,255,0.08)",
//             display: "flex",
//             gap: 1,
//             flexWrap: "wrap",
//             padding: 1,
//             borderRadius: "16px",
//           }}
//         >
//           {[
//             { value: "22+", label: "Curated Villas" },
//             { value: "6000+", label: "Happy Guests" },
//             { value: "4.8★", label: "Average Rating" },
//           ].map((stat) => (
//             <Box
//               key={stat.label}
//               sx={{
//                 px: 1,
//                 py: 0.5,
//                 backdropFilter: "blur(8px)",
//                 bgcolor: "rgba(255,255,255,0.6)",
//                 borderRadius: 1,
//                 border: "1px solid rgba(255,255,255,0.15)",
//                 display: "block",
//               }}
//             >
//               <Typography
//                 sx={{
//                   fontSize: 13,
//                   fontWeight: 700,
//                   color: "#414042",
//                   lineHeight: 1,
//                 }}
//               >
//                 {stat.value}
//               </Typography>
//               <Typography sx={{ fontSize: 11, color: "#414042" }}>
//                 {stat.label}
//               </Typography>
//             </Box>
//           ))}
//         </Box>
//       </Box>
//     );
//   }

//   // ── Desktop: single pill with section-focus highlighting ──
//   return (
//     <Box
//       sx={{
//         width: { sm: "95%", md: "55%" },
//         margin: "auto",
//         marginTop: "-90px",
//       }}
//     >
//       {/* Outer glass pill */}
//       <Box
//         sx={{
//           borderRadius: "999px",
//           background: glassBg,
//           backdropFilter: "blur(3px)",
//           boxShadow: glassShadow,
//           mb: 1.5,
//           display: "inline-flex",
//           width: "100%",
//           alignItems: "stretch",
//           p: "4px",
//         }}
//       >
//         <form
//           onSubmit={handleSubmit}
//           style={{ display: "flex", alignItems: "stretch", width: "100%" }}
//         >
//           {/* ── Where to? ── */}
//           <div
//             style={sectionStyle("where")}
//             onClick={() => {
//               setActiveField("where");
//               setLocationOpen(true);
//             }}
//           >
//             <span style={labelStyle}>Where to?</span>
//             <Autocomplete
//               options={locations}
//               value={location}
//               onChange={(_, val) => {
//                 setLocation(val || "All");
//                 setLocationOpen(false);
//                 setTimeout(() => {
//                   setActiveField("when");
//                   setCheckInOpen(true);
//                 }, 150);
//               }}
//               onClose={() => {
//                 setLocationOpen(false);
//               }}
//               disableClearable
//               disablePortal
//               open={locationOpen}
//               size="small"
//               sx={{ "& .MuiAutocomplete-endAdornment": { display: "none" } }}
//               renderInput={(params) => (
//                 <TextField
//                   {...params}
//                   placeholder="Destination"
//                   variant="standard"
//                   InputProps={{
//                     ...params.InputProps,
//                     disableUnderline: true,
//                     sx: { fontSize: "0.88rem", fontWeight: 500, p: 0 },
//                   }}
//                   sx={{ "& .MuiInputBase-root": { p: 0 } }}
//                 />
//               )}
//             />
//           </div>

//           {divider}

//           {/* ── When? — shows check-in & check-out inline ── */}
//           <div
//             style={{ ...sectionStyle("when"), minWidth: 240 }}
//             onClick={() => {
//               setActiveField("when");
//             }}
//           >
//             <span style={labelStyle}>When?</span>
//             {activeField === "when" ? (
//               <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
//                 {/* Check-in picker */}
//                 <DatePicker
//                   format="DD MMM"
//                   disablePast
//                   minDate={dayjs()}
//                   value={checkIn}
//                   open={checkInOpen}
//                   onOpen={() => setCheckInOpen(true)}
//                   onClose={() => setCheckInOpen(false)}
//                   onChange={(val) => {
//                     if (val) {
//                       setCheckIn(val);
//                       if (val.isAfter(checkOut)) setCheckOut(val.add(1, "day"));
//                       setCheckInOpen(false);
//                       setTimeout(() => setCheckOutOpen(true), 150);
//                     }
//                   }}
//                   slotProps={{
//                     textField: {
//                       variant: "standard",
//                       InputProps: {
//                         disableUnderline: true,
//                         sx: { fontSize: "0.88rem", fontWeight: 500, width: 90 },
//                       },
//                       onClick: (e) => {
//                         e.stopPropagation();
//                         setCheckInOpen(true);
//                         setCheckOutOpen(false);
//                       },
//                     },
//                     desktopPaper: { sx: { mt: 1 } },
//                   }}
//                 />
//                 <Typography
//                   sx={{
//                     color: "text.secondary",
//                     fontSize: "0.8rem",
//                     flexShrink: 0,
//                   }}
//                 >
//                   –
//                 </Typography>
//                 {/* Check-out picker */}
//                 <DatePicker
//                   format="DD MMM"
//                   disablePast
//                   value={checkOut}
//                   open={checkOutOpen}
//                   onOpen={() => {
//                     setCheckOutOpen(true);
//                   }}
//                   onClose={() => {
//                     setCheckOutOpen(false);
//                   }}
//                   onChange={(val) => {
//                     if (val) {
//                       setCheckOut(val);
//                       setCheckOutOpen(false);
//                       setTimeout(() => setActiveField("guests"), 150);
//                     }
//                   }}
//                   slotProps={{
//                     textField: {
//                       variant: "standard",
//                       InputProps: {
//                         disableUnderline: true,
//                         sx: { fontSize: "0.88rem", fontWeight: 500, width: 90 },
//                       },
//                       onClick: (e) => {
//                         e.stopPropagation();
//                         setCheckOutOpen(true);
//                       },
//                     },
//                     desktopPaper: { sx: { mt: 1 } },
//                   }}
//                 />
//               </Box>
//             ) : (
//               <span style={valueStyle}>{whenDisplay}</span>
//             )}
//           </div>

//           {divider}

//           {/* ── How many? ── */}
//           <div
//             style={sectionStyle("guests")}
//             onClick={() => setActiveField("guests")}
//           >
//             <span style={labelStyle}>How Many?</span>
//             {activeField === "guests" ? (
//               <TextField
//                 type="number"
//                 variant="standard"
//                 value={guests}
//                 autoFocus
//                 onChange={(e) =>
//                   setGuests(Math.max(1, parseInt(e.target.value) || 1))
//                 }
//                 InputProps={{
//                   disableUnderline: true,
//                   sx: { fontSize: "0.88rem", fontWeight: 500, width: 60 },
//                   inputProps: { min: 1 },
//                 }}
//                 onClick={(e) => e.stopPropagation()}
//               />
//             ) : (
//               <span style={valueStyle}>
//                 {guests} Guest{guests !== 1 ? "s" : ""}
//               </span>
//             )}
//           </div>

//           {/* ── Search button ── */}
//           <Box sx={{ display: "flex", alignItems: "center", pl: 1, pr: "4px" }}>
//             <Button
//               type="submit"
//               variant="contained"
//               disabled={loadingButton}
//               sx={{
//                 borderRadius: "999px",
//                 px: 3,
//                 py: 1.25,
//                 fontSize: "0.9rem",
//                 fontWeight: 600,
//                 whiteSpace: "nowrap",
//                 flexShrink: 0,
//                 gap: 0.75,
//               }}
//             >
//               {loadingButton ? (
//                 <CircularProgress size={18} color="inherit" />
//               ) : (
//                 "Search"
//               )}
//             </Button>
//           </Box>
//         </form>
//       </Box>
//     </Box>
//   );
// };

// export default SearchBox;

"use client";

import React, { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Autocomplete,
  Box,
  Button,
  CircularProgress,
  TextField,
  Typography,
  useTheme,
} from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers";
import { PickerValue } from "@mui/x-date-pickers/internals";
import dayjs from "dayjs";
import { propertiesService } from "@/app/@services";
import { usePropertyStore } from "@/context/PropertyContext";
import { track } from "@/lib/metaPixel";
import { setCachedList, staysListKey } from "@/lib/stays-list-cache";

export const locations = [
  "All",
  "Pune",
  "Karjat",
  "Alibaug",
  "Navi-Mumbai",
  "Udaipur",
];

type ActiveField = "where" | "when" | "guests" | null;

const SearchBox = ({ isMobile }: { isMobile: boolean }) => {
  const [location, setLocation] = useState<string>("All");
  const [guests, setGuests] = useState<number>(10);
  const [checkIn, setCheckIn] = useState<PickerValue>(dayjs());
  const [checkOut, setCheckOut] = useState<PickerValue>(dayjs().add(1, "day"));
  const [loadingButton, setLoadingButton] = useState(false);
  const [activeField, setActiveField] = useState<ActiveField>(null);
  const [locationOpen, setLocationOpen] = useState(false);
  const [checkInOpen, setCheckInOpen] = useState(false);
  const [checkOutOpen, setCheckOutOpen] = useState(false);

  const router = useRouter();
  const theme = useTheme();
  const { setAvailabilityCache } = usePropertyStore();

  const isLight = theme.palette.mode === "light";
  const glassBg = isLight ? "rgba(238,234,232,0.80)" : "rgba(65,64,66,0.86)";
  const glassShadow = isLight
    ? "0 2px 20px rgba(0,0,0,0.09)"
    : "0 2px 20px rgba(0,0,0,0.35)";
  const activeBg = isLight
    ? "rgba(255,255,255,0.90)"
    : "rgba(255,255,255,0.13)";

  const handleSubmit = async (e?: FormEvent) => {
    e?.preventDefault();
    track("Search", {
      search_string: location,
      checkin_date: checkIn,
      checkout_date: checkOut,
      num_adults: guests,
    });
    if (loadingButton) return;
    setLoadingButton(true);
    setActiveField(null);

    const citySlug = location
      ? location.toLowerCase().replaceAll(/\s+/g, "-")
      : "all";
    const checkInStr = checkIn ? checkIn.format("YYYY-MM-DD") : null;
    const checkOutStr = checkOut ? checkOut.format("YYYY-MM-DD") : null;

    const params = new URLSearchParams();
    if (guests) params.set("guests", String(guests));
    if (checkInStr) params.set("checkIn", checkInStr);
    if (checkOutStr) params.set("checkOut", checkOutStr);

    try {
      if (checkInStr && checkOutStr) {
        const result = await propertiesService.getProperties({
          checkIn: checkInStr,
          checkOut: checkOutStr,
          guests, // NEW: needed for extra guest charges
        });
        // NEW: the stays page reads this cache, keyed by dates and guests
        setCachedList(staysListKey(checkInStr, checkOutStr, guests), result);
        setAvailabilityCache({
          checkIn: checkInStr,
          checkOut: checkOutStr,
          properties: result,
        });
      }
    } catch {
      setLoadingButton(false);
    }

    router.push(`/stays/${citySlug}?${params.toString()}`);
  };

  const checkInLabel = checkIn ? checkIn.format("DD MMM") : null;
  const checkOutLabel = checkOut ? checkOut.format("DD MMM") : null;
  const whenDisplay =
    checkInLabel && checkOutLabel
      ? `${checkInLabel} – ${checkOutLabel}`
      : "When?";

  // Shared styles for each clickable section inside the pill
  const sectionStyle = (field: ActiveField): React.CSSProperties => ({
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    padding: "5px 20px",
    borderRadius: "999px",
    cursor: "pointer",
    background: activeField === field ? activeBg : "transparent",
    boxShadow:
      activeField === field
        ? isLight
          ? "0 1px 8px rgba(0,0,0,0.10)"
          : "0 1px 8px rgba(0,0,0,0.30)"
        : "none",
    transition: "background 0.2s ease, box-shadow 0.2s ease",
    minWidth: isMobile ? "auto" : 160,
    flex: 1,
  });

  const labelStyle: React.CSSProperties = {
    fontSize: "0.68rem",
    fontWeight: 700,
    letterSpacing: "0.07em",
    color: theme.palette.text.secondary,
    marginBottom: 2,
    lineHeight: 1,
  };

  const valueStyle: React.CSSProperties = {
    fontSize: "0.88rem",
    fontWeight: 500,
    color: theme.palette.text.primary,
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
  };

  const divider = (
    <Box
      sx={{
        width: "1px",
        alignSelf: "stretch",
        my: "10px",
        bgcolor: "divider",
        flexShrink: 0,
      }}
    />
  );

  if (isMobile) {
    // Mobile: stacked form card, no pill tricks
    return (
      <Box
        sx={{
          width: "95%",
          margin: "auto",
          marginTop: "0px",
        }}
      >
        <Box
          sx={{
            borderRadius: "20px",
            background: glassBg,
            backdropFilter: "blur(3px)",
            boxShadow: glassShadow,
            p: 2,
            mb: 1.5,
          }}
        >
          <form onSubmit={handleSubmit}>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
              <Box>
                <Typography sx={{ ...labelStyle, mb: 0.5 }}>
                  Where to?
                </Typography>
                <Autocomplete
                  options={locations}
                  value={location}
                  onChange={(_, val) => setLocation(val || "All")}
                  disableClearable
                  size="small"
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      placeholder="Destination"
                      fullWidth
                    />
                  )}
                />
              </Box>
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 1.5,
                }}
              >
                <Box>
                  <Typography sx={{ ...labelStyle, mb: 0.5 }}>
                    Check-in
                  </Typography>
                  <DatePicker
                    format="DD MMM YYYY"
                    disablePast
                    minDate={dayjs()}
                    value={checkIn}
                    onChange={(val) => {
                      if (val) {
                        setCheckIn(val);
                        if (val.isAfter(checkOut))
                          setCheckOut(val.add(1, "day"));
                      }
                    }}
                    slotProps={{
                      textField: { size: "small", fullWidth: true },
                    }}
                  />
                </Box>
                <Box>
                  <Typography sx={{ ...labelStyle, mb: 0.5 }}>
                    Check-out
                  </Typography>
                  <DatePicker
                    format="DD MMM YYYY"
                    disablePast
                    value={checkOut}
                    onChange={(val) => {
                      if (val) setCheckOut(val);
                    }}
                    slotProps={{
                      textField: { size: "small", fullWidth: true },
                    }}
                  />
                </Box>
              </Box>
              <Box>
                <Typography sx={{ ...labelStyle, mb: 0.5 }}>Guests</Typography>
                <TextField
                  size="small"
                  fullWidth
                  value={guests}
                  onChange={(e) =>
                    setGuests(Math.max(1, parseInt(e.target.value) || 1))
                  }
                  inputProps={{ min: 1 }}
                />
              </Box>
              <Button
                type="submit"
                variant="contained"
                disabled={loadingButton}
                fullWidth
                sx={{ borderRadius: "999px", py: 1.25, gap: 1 }}
              >
                {loadingButton ? (
                  <CircularProgress size={18} color="inherit" />
                ) : (
                  "Search"
                )}
              </Button>
            </Box>
          </form>
        </Box>

        {/* Trust stats */}
        <Box
          sx={{
            bgcolor: (t) =>
              t.palette.mode === "light"
                ? t.palette.secondary.light
                : "rgba(255,255,255,0.08)",
            display: "flex",
            gap: 1,
            flexWrap: "wrap",
            padding: 1,
            borderRadius: "16px",
          }}
        >
          {[
            { value: "22+", label: "Curated Villas" },
            { value: "6000+", label: "Happy Guests" },
            { value: "4.8★", label: "Average Rating" },
          ].map((stat) => (
            <Box
              key={stat.label}
              sx={{
                px: 1,
                py: 0.5,
                backdropFilter: "blur(8px)",
                bgcolor: "rgba(255,255,255,0.6)",
                borderRadius: 1,
                border: "1px solid rgba(255,255,255,0.15)",
                display: "block",
              }}
            >
              <Typography
                sx={{
                  fontSize: 13,
                  fontWeight: 700,
                  color: "#414042",
                  lineHeight: 1,
                }}
              >
                {stat.value}
              </Typography>
              <Typography sx={{ fontSize: 11, color: "#414042" }}>
                {stat.label}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>
    );
  }

  // ── Desktop: single pill with section-focus highlighting ──
  return (
    <Box
      sx={{
        width: { sm: "95%", md: "55%" },
        margin: "auto",
        marginTop: "-90px",
      }}
    >
      {/* Outer glass pill */}
      <Box
        sx={{
          borderRadius: "999px",
          background: glassBg,
          backdropFilter: "blur(3px)",
          boxShadow: glassShadow,
          mb: 1.5,
          display: "inline-flex",
          width: "100%",
          alignItems: "stretch",
          p: "4px",
        }}
      >
        <form
          onSubmit={handleSubmit}
          style={{ display: "flex", alignItems: "stretch", width: "100%" }}
        >
          {/* ── Where to? ── */}
          <div
            style={sectionStyle("where")}
            onClick={() => {
              setActiveField("where");
              setLocationOpen(true);
            }}
          >
            <span style={labelStyle}>Where to?</span>
            <Autocomplete
              options={locations}
              value={location}
              onChange={(_, val) => {
                setLocation(val || "All");
                setLocationOpen(false);
                setTimeout(() => {
                  setActiveField("when");
                  setCheckInOpen(true);
                }, 150);
              }}
              onClose={() => {
                setLocationOpen(false);
              }}
              disableClearable
              disablePortal
              open={locationOpen}
              size="small"
              sx={{ "& .MuiAutocomplete-endAdornment": { display: "none" } }}
              renderInput={(params) => (
                <TextField
                  {...params}
                  placeholder="Destination"
                  variant="standard"
                  InputProps={{
                    ...params.InputProps,
                    disableUnderline: true,
                    sx: { fontSize: "0.88rem", fontWeight: 500, p: 0 },
                  }}
                  sx={{ "& .MuiInputBase-root": { p: 0 } }}
                />
              )}
            />
          </div>

          {divider}

          {/* ── When? — shows check-in & check-out inline ── */}
          <div
            style={{ ...sectionStyle("when"), minWidth: 240 }}
            onClick={() => {
              setActiveField("when");
            }}
          >
            <span style={labelStyle}>When?</span>
            {activeField === "when" ? (
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                {/* Check-in picker */}
                <DatePicker
                  format="DD MMM"
                  disablePast
                  minDate={dayjs()}
                  value={checkIn}
                  open={checkInOpen}
                  onOpen={() => setCheckInOpen(true)}
                  onClose={() => setCheckInOpen(false)}
                  onChange={(val) => {
                    if (val) {
                      setCheckIn(val);
                      if (val.isAfter(checkOut)) setCheckOut(val.add(1, "day"));
                      setCheckInOpen(false);
                      setTimeout(() => setCheckOutOpen(true), 150);
                    }
                  }}
                  slotProps={{
                    textField: {
                      variant: "standard",
                      InputProps: {
                        disableUnderline: true,
                        sx: { fontSize: "0.88rem", fontWeight: 500, width: 90 },
                      },
                      onClick: (e) => {
                        e.stopPropagation();
                        setCheckInOpen(true);
                        setCheckOutOpen(false);
                      },
                    },
                    desktopPaper: { sx: { mt: 1 } },
                  }}
                />
                <Typography
                  sx={{
                    color: "text.secondary",
                    fontSize: "0.8rem",
                    flexShrink: 0,
                  }}
                >
                  –
                </Typography>
                {/* Check-out picker */}
                <DatePicker
                  format="DD MMM"
                  disablePast
                  value={checkOut}
                  open={checkOutOpen}
                  onOpen={() => {
                    setCheckOutOpen(true);
                  }}
                  onClose={() => {
                    setCheckOutOpen(false);
                  }}
                  onChange={(val) => {
                    if (val) {
                      setCheckOut(val);
                      setCheckOutOpen(false);
                      setTimeout(() => setActiveField("guests"), 150);
                    }
                  }}
                  slotProps={{
                    textField: {
                      variant: "standard",
                      InputProps: {
                        disableUnderline: true,
                        sx: { fontSize: "0.88rem", fontWeight: 500, width: 90 },
                      },
                      onClick: (e) => {
                        e.stopPropagation();
                        setCheckOutOpen(true);
                      },
                    },
                    desktopPaper: { sx: { mt: 1 } },
                  }}
                />
              </Box>
            ) : (
              <span style={valueStyle}>{whenDisplay}</span>
            )}
          </div>

          {divider}

          {/* ── How many? ── */}
          <div
            style={sectionStyle("guests")}
            onClick={() => setActiveField("guests")}
          >
            <span style={labelStyle}>How Many?</span>
            {activeField === "guests" ? (
              <TextField
                type="number"
                variant="standard"
                value={guests}
                autoFocus
                onChange={(e) =>
                  setGuests(Math.max(1, parseInt(e.target.value) || 1))
                }
                InputProps={{
                  disableUnderline: true,
                  sx: { fontSize: "0.88rem", fontWeight: 500, width: 60 },
                  inputProps: { min: 1 },
                }}
                onClick={(e) => e.stopPropagation()}
              />
            ) : (
              <span style={valueStyle}>
                {guests} Guest{guests !== 1 ? "s" : ""}
              </span>
            )}
          </div>

          {/* ── Search button ── */}
          <Box sx={{ display: "flex", alignItems: "center", pl: 1, pr: "4px" }}>
            <Button
              type="submit"
              variant="contained"
              disabled={loadingButton}
              sx={{
                borderRadius: "999px",
                px: 3,
                py: 1.25,
                fontSize: "0.9rem",
                fontWeight: 600,
                whiteSpace: "nowrap",
                flexShrink: 0,
                gap: 0.75,
              }}
            >
              {loadingButton ? (
                <CircularProgress size={18} color="inherit" />
              ) : (
                "Search"
              )}
            </Button>
          </Box>
        </form>
      </Box>
    </Box>
  );
};

export default SearchBox;
