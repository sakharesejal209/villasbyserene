import { StaticImageData } from "next/image";
import Home from "../../../public/assets/themes/entire-home.webp";
import LuxuryStay from "../../../public/assets/themes/luxury-escape.webp";
import PetFriendly from "../../../public/assets/themes/pet-friendly.webp";
import CoupleFriendly from "../../../public/assets/themes/couple-friendly.webp";
import EcoRetreats from "../../../public/assets/themes/eco-retreat.webp";

const propertyThemeMap: Record<
  string,
  {
    coverImg: StaticImageData;
    label: string;
    subLabel: string;
  }
> = {
  entireHome: {
    coverImg: Home,
    label: "Entire Home",
    subLabel: "Yours alone",
  },
  petFriendly: {
    coverImg: PetFriendly,
    label: "Pet Friendly",
    subLabel: "Bring the dog",
  },
  luxuryStay: {
    coverImg: LuxuryStay,
    label: "Luxury Escape",
    subLabel: "The very best",
  },
  coupleFriendly: {
    coverImg: CoupleFriendly,
    label: "Couple Friendly",
    subLabel: "Just the two",
  },
  ecoRetreat: {
    coverImg: EcoRetreats,
    label: "Eco Retreat",
    subLabel: "Off the grid",
  },
};

export default propertyThemeMap;
