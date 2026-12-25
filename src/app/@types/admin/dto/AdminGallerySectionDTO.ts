import AdminGalleryImageDTO from "./AdminGalleryImageDTO";

export default interface AdminGallerySectionDTO {
  categoryId: number | null; // null = images with no category yet
  categoryName: string;
  description: string | null;
  images: AdminGalleryImageDTO[];
}
