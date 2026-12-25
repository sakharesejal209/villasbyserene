import ImageDTO from "./ImageDTO";

export default interface GallerySectionDTO {
  categoryId: number | null;
  categoryName: string;
  description: string | null;
  displayOrder: number;
  images: ImageDTO[];
}