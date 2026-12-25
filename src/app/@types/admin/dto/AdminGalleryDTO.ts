import AdminGallerySectionDTO from "./AdminGallerySectionDTO";

export default interface AdminGalleryDTO {
  categories: { categoryId: number; name: string }[];
  sections: AdminGallerySectionDTO[];
}
