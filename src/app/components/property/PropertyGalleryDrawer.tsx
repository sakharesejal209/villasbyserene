"use client";

// NEW: full-screen photo gallery that slides up from the bottom.
// - sticky strip of category thumbnails; tap one to jump to that section
// - one section per category: name and specification on the left, photo
//   mosaic on the right (stacked on mobile)
// - tap a photo to open the enlarged viewer across all photos
// Used for the property gallery and for each unit's gallery in Accommodation.

import { FC, useEffect, useMemo, useRef, useState } from "react";
import { Box, Dialog, Drawer, IconButton, Typography } from "@mui/material";
import { IoCloseOutline as CloseIcon } from "react-icons/io5";
import Image from "next/image";
import { SwiperSlide } from "swiper/react";

import { Carousel, ReadMore } from "@/application/default";
import { GallerySectionDTO } from "@/app/@types";

type Props = {
  open: boolean;
  onClose: () => void;
  title: string;
  sections: GallerySectionDTO[];
};

type Row = { kind: "full" | "pair"; indexes: number[] };

const sectionKey = (s: GallerySectionDTO) => String(s.categoryId ?? "none");

// Repeating pattern from the reference: one full-width photo, then two
// half-width, and so on. A single photo left over at the end goes full width.
// Layout depends only on the photo count (not on image sizes), so nothing
// shifts while photos load.
const planRows = (count: number): Row[] => {
  const rows: Row[] = [];
  let i = 0;
  let full = true;
  while (i < count) {
    if (full || i === count - 1) {
      rows.push({ kind: "full", indexes: [i] });
      i += 1;
    } else {
      rows.push({ kind: "pair", indexes: [i, i + 1] });
      i += 2;
    }
    full = !full;
  }
  return rows;
};

// ── Photo tile ───────────────────────────────────────────────────────────────

const Tile: FC<{
  src: string;
  alt: string;
  aspect: string;
  sizes: string;
  onClick: () => void;
}> = ({ src, alt, aspect, sizes, onClick }) => (
  <Box
    component="button"
    type="button"
    onClick={onClick}
    aria-label={`Open photo: ${alt}`}
    sx={{
      position: "relative",
      display: "block",
      width: "100%",
      aspectRatio: aspect,
      overflow: "hidden",
      borderRadius: 1,
      border: 0,
      p: 0,
      cursor: "pointer",
      bgcolor: "action.hover",
      "& img": { transition: "transform 0.4s" },
      "&:hover img": { transform: "scale(1.03)" },
    }}
  >
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      style={{ objectFit: "cover" }}
    />
  </Box>
);

// ── Enlarged viewer ──────────────────────────────────────────────────────────

type FlatPhoto = { src: string; alt: string; label: string };

const PhotoViewer: FC<{
  open: boolean;
  startIndex: number;
  photos: FlatPhoto[];
  onClose: () => void;
}> = ({ open, startIndex, photos, onClose }) => (
  <Dialog
    open={open}
    onClose={onClose}
    fullWidth
    slotProps={{
      paper: {
        sx: {
          backgroundColor: "black",
          boxShadow: "none",
          borderRadius: 0,
          padding: 0,
          maxWidth: "992px",
          height: "auto",
          backgroundImage: "none",
        },
      },
      backdrop: { sx: { backgroundColor: "rgba(0,0,0,0.85)" } },
    }}
  >
    <IconButton
      onClick={onClose}
      aria-label="Close photo"
      sx={{
        position: "absolute",
        top: 0,
        right: 0,
        color: "white",
        zIndex: 1000,
      }}
    >
      <CloseIcon />
    </IconButton>
    <Carousel
      slidesPerView={1}
      initialSlide={startIndex}
      showDots={false}
      variant="light"
    >
      {photos.map((p, idx) => (
        <SwiperSlide key={idx}>
          <Box
            sx={{
              position: "relative",
              width: "100%",
              height: { md: "85vh", xs: "60vh" },
            }}
          >
            <Image
              src={p.src}
              alt={p.alt}
              fill
              sizes="(max-width: 992px) 100vw, 992px"
              style={{ objectFit: "contain" }}
            />
            <Typography
              variant="caption"
              sx={{
                position: "absolute",
                left: 12,
                bottom: 10,
                color: "#fff",
                bgcolor: "rgba(0,0,0,0.55)",
                px: 1,
                py: 0.25,
                borderRadius: 1,
              }}
            >
              {p.label} · {idx + 1}/{photos.length}
            </Typography>
          </Box>
        </SwiperSlide>
      ))}
    </Carousel>
  </Dialog>
);

// ── Drawer ───────────────────────────────────────────────────────────────────

const PropertyGalleryDrawer: FC<Props> = ({
  open,
  onClose,
  title,
  sections,
}) => {
  // state (not useRef) so the scroll listener attaches once the portal has mounted
  const [scroller, setScroller] = useState<HTMLDivElement | null>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});
  const [activeKey, setActiveKey] = useState<string>("");
  // while a tap-to-jump scroll is running, the highlight stays on the target
  const jumpLock = useRef<string | null>(null);
  const [viewer, setViewer] = useState({ open: false, start: 0 });

  const visible = useMemo(
    () => sections.filter((s) => s.images.length > 0),
    [sections],
  );

  // photos in reading order, and where each section starts inside that list
  const { flat, startOf } = useMemo(() => {
    const flat: FlatPhoto[] = [];
    const startOf: Record<string, number> = {};
    for (const s of visible) {
      startOf[sectionKey(s)] = flat.length;
      s.images.forEach((img) =>
        flat.push({
          src: img.image_url,
          alt: img.image_alt ?? `${title} ${s.categoryName}`,
          label: s.categoryName,
        }),
      );
    }
    return { flat, startOf };
  }, [visible, title]);

  // highlight the section that is under the sticky strip
  useEffect(() => {
    const box = scroller;
    if (!open || !box) return;
    let frame = 0;
    let settle = 0;
    const update = () => {
      if (jumpLock.current) return;
      const stripH = stripRef.current?.offsetHeight ?? 0;
      let current = visible[0] ? sectionKey(visible[0]) : "";
      for (const s of visible) {
        const el = sectionRefs.current[sectionKey(s)];
        if (el && el.offsetTop - stripH - 24 <= box.scrollTop) {
          current = sectionKey(s);
        }
      }
      setActiveKey(current);
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
      if (jumpLock.current) {
        // release the lock once scrolling has stopped
        window.clearTimeout(settle);
        settle = window.setTimeout(() => {
          jumpLock.current = null;
          update();
        }, 150);
      }
    };
    box.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(settle);
      box.removeEventListener("scroll", onScroll);
    };
  }, [open, scroller, visible]);

  // keep the active thumbnail visible in the strip
  useEffect(() => {
    // scroll only the strip itself; scrollIntoView would also move the
    // main scroller and cancel an in-progress jump
    const strip = stripRef.current;
    const chip = strip?.querySelector<HTMLElement>(`[data-key="${activeKey}"]`);
    if (!strip || !chip) return;
    strip.scrollTo({
      left: chip.offsetLeft - (strip.clientWidth - chip.clientWidth) / 2,
      behavior: "smooth",
    });
  }, [activeKey]);

  const jumpTo = (key: string) => {
    const box = scroller;
    const el = sectionRefs.current[key];
    if (!box || !el) return;
    const stripH = stripRef.current?.offsetHeight ?? 0;
    const target = el.offsetTop - stripH - 8;
    jumpLock.current = key;
    setActiveKey(key);
    box.scrollTo({ top: target, behavior: "smooth" });
    // no scroll event fires if we are already at the target: release the lock
    window.setTimeout(() => {
      if (jumpLock.current === key && Math.abs(box.scrollTop - target) < 2) {
        jumpLock.current = null;
      }
    }, 100);
  };

  const openViewer = (index: number) => setViewer({ open: true, start: index });

  return (
    <>
      <Drawer
        anchor="bottom"
        open={open}
        onClose={onClose}
        slotProps={{
          paper: {
            sx: {
              height: { xs: "100dvh", md: "calc(100dvh - 32px)" },
              backgroundImage: "none",
              bgcolor: "background.default",
              overflow: "hidden",
            },
          },
        }}
      >
        {/* header */}
        <Box
          sx={{
            flex: "none",
            display: "flex",
            alignItems: "center",
            px: 1,
            py: 0.5,
            borderBottom: "1px solid",
            borderColor: "divider",
          }}
        >
          <IconButton onClick={onClose} aria-label="Close photos">
            <CloseIcon />
          </IconButton>
          <Typography
            variant="subtitle1"
            fontWeight={600}
            noWrap
            sx={{ flex: 1, textAlign: "center", pr: 5 }}
          >
            {title}
          </Typography>
        </Box>

        {/* scrolling body */}
        <Box ref={setScroller} sx={{ flex: 1, overflowY: "auto" }}>
          <Box
            sx={{
              position: "relative",
              maxWidth: 1100,
              mx: "auto",
              px: { xs: 2, md: 4 },
              pb: 6,
            }}
          >
            {visible.length > 1 && (
              <Box
                ref={stripRef}
                sx={{
                  position: "sticky",
                  top: 0,
                  zIndex: 2,
                  bgcolor: "background.default",
                  py: 1.5,
                  display: "flex",
                  gap: 1,
                  overflowX: "auto",
                  scrollbarWidth: "none",
                  "&::-webkit-scrollbar": { display: "none" },
                }}
              >
                {visible.map((s) => {
                  const key = sectionKey(s);
                  const active = key === activeKey;
                  return (
                    <Box
                      key={key}
                      component="button"
                      type="button"
                      data-key={key}
                      onClick={() => jumpTo(key)}
                      sx={{
                        flex: "none",
                        width: 96,
                        p: 0,
                        // pb: 0.5,
                        border: 0,
                        background: "none",
                        cursor: "pointer",
                        textAlign: "left",
                        // color: active ? "text.primary" : "text.secondary",
                        borderBottom: "2px solid",
                        borderColor: active ? "text.primary" : "transparent",
                      }}
                    >
                      <Box
                        sx={{
                          position: "relative",
                          width: 96,
                          height: 64,
                          borderRadius: 1,
                          overflow: "hidden",
                          mb: 0.5,
                          bgcolor: "action.hover",
                        }}
                      >
                        <Image
                          src={s.images[0].image_url}
                          alt=""
                          fill
                          sizes="96px"
                          style={{ objectFit: "cover" }}
                        />
                      </Box>
                      <Typography variant="caption" noWrap display="block">
                        {s.categoryName}
                      </Typography>
                    </Box>
                  );
                })}
              </Box>
            )}

            {visible.map((s) => {
              const key = sectionKey(s);
              const rows = planRows(s.images.length);
              const base = startOf[key];
              const alt = (i: number) =>
                s.images[i].image_alt ?? `${title} ${s.categoryName}`;
              return (
                <Box
                  key={key}
                  ref={(el: HTMLElement | null) => {
                    sectionRefs.current[key] = el;
                  }}
                  sx={{
                    display: "grid",
                    gridTemplateColumns: {
                      xs: "minmax(0, 1fr)",
                      md: "minmax(0, 1fr) minmax(0, 2fr)",
                    },
                    gap: { xs: 2, md: 4 },
                    pt: 4,
                    pb: 2,
                  }}
                >
                  <Box>
                    <Typography component="h2" variant="h4">
                      {s.categoryName}
                    </Typography>
                    {s.description && (
                      <Box sx={{ mt: 0.5 }}>
                        <ReadMore
                          text={s.description}
                          maxLength={110}
                        //   textVariant="body2"
                        />
                      </Box>
                    )}
                  </Box>

                  <Box
                    sx={{ display: "flex", flexDirection: "column", gap: 1 }}
                  >
                    {rows.map((row, r) =>
                      row.kind === "full" ? (
                        <Tile
                          key={r}
                          src={s.images[row.indexes[0]].image_url}
                          alt={alt(row.indexes[0])}
                          aspect="3 / 2"
                          sizes="(max-width: 900px) 100vw, 720px"
                          onClick={() => openViewer(base + row.indexes[0])}
                        />
                      ) : (
                        <Box
                          key={r}
                          sx={{
                            display: "grid",
                            gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                            gap: 1,
                          }}
                        >
                          {row.indexes.map((i) => (
                            <Tile
                              key={i}
                              src={s.images[i].image_url}
                              alt={alt(i)}
                              aspect="4 / 3"
                              sizes="(max-width: 900px) 50vw, 360px"
                              onClick={() => openViewer(base + i)}
                            />
                          ))}
                        </Box>
                      ),
                    )}
                  </Box>
                </Box>
              );
            })}
          </Box>
        </Box>
      </Drawer>

      <PhotoViewer
        open={viewer.open}
        startIndex={viewer.start}
        photos={flat}
        onClose={() => setViewer((v) => ({ ...v, open: false }))}
      />
    </>
  );
};

export default PropertyGalleryDrawer;
