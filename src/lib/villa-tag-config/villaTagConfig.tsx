import { Box, Chip } from "@mui/material";
import {
  IoStar as StarIcon,
  IoFlameOutline as FlameIcon,
  IoDiamondOutline as DiamondIcon,
} from "react-icons/io5";

import { TbMountain as MountainIcon } from "react-icons/tb";

export type VillaTag = "bestSeller" | "bestRated" | "luxuryStay" | "bestView";

// Key = property slug. First 2 tags are shown, in the order listed.
export const villaTagMap: Record<string, VillaTag[]> = {
  "poonam-villa-by-serene": ["luxuryStay"],
  "elara-villa": ["bestSeller"],
//   "rivermont-villa": ["bestRated"],
  "one-cherry-blossom-villa": ["bestRated"],
  "ritams-villa": ["bestView"],
  "niva-villa-by-serene": ["bestView"],
};

const tagStyles: Record<
  VillaTag,
  { label: string; icon: React.ReactElement; sx: object }
> = {
  bestSeller: {
    label: "Best Seller",
    icon: <FlameIcon size={13} />,
    sx: { bgcolor: "warning.main", color: "common.black" },
  },
  bestRated: {
    label: "Best Rated",
    icon: <StarIcon size={12} />,
    sx: { bgcolor: "common.black", color: "common.white" },
  },
  bestView: {
    label: "Best View",
    icon: <MountainIcon size={14} />,
    sx: { bgcolor: "success.main", color: "common.white" },
  },
  luxuryStay: {
    label: "Luxury Stay",
    icon: <DiamondIcon size={13} />,
    sx: {
      background: "linear-gradient(135deg, #E8C872, #B8892B)",
      color: "#2B1D00",
    },
  },
};

const VillaTagBadges = ({ slug }: { slug: string }) => {
  const tags = (villaTagMap[slug] ?? []).slice(0, 2);
  if (!tags.length) return null;

  return (
    <Box
      sx={{
        position: "absolute",
        top: { xs: 8, sm: 12 },
        right: { xs: 8, md: 24 },
        zIndex: 2,
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: 0.5,
        pointerEvents: "none", // taps and swipes still reach the card and carousel
      }}
    >
      {tags.map((tag) => {
        const { label, icon, sx } = tagStyles[tag];
        return (
          <Chip
            key={tag}
            size="small"
            label={label}
            icon={icon}
            sx={{
              fontSize: { xs: 10.5, sm: 12 },
              height: { xs: 22, sm: 26 },
              "& .MuiChip-icon": { color: "inherit", ml: 0.75 },
              ...sx,
            }}
          />
        );
      })}
    </Box>
  );
};

export default VillaTagBadges;
