"use client";

// NEW: admin editor for the categorised photo gallery (property or one unit).
// - tick photos, pick a category, "Move": changes the category of those photos
// - drag the handle on a photo: reorder inside its category
// - drag the handle on a category header: reorder categories
// - one text box per category: the specification shown next to the photos
// Nothing is written until "Save changes".
//
// Data comes in through props so this file does not depend on your service
// layer: pass `load` (GET .../gallery) and `save` (PUT .../gallery).
// Use key={unitId} on the parent when switching units so state resets.

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Checkbox,
  Chip,
  CircularProgress,
  FormControl,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import { MdDragIndicator as DragIcon } from "react-icons/md";
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  useSortable,
  rectSortingStrategy,
  verticalListSortingStrategy,
  arrayMove,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import {
  AdminGalleryDTO,
  AdminGalleryImageDTO,
  AdminGallerySectionDTO,
  SaveGalleryDTO,
} from "@/app/@types";

const MAX_DESCRIPTION_LENGTH = 600;

const sectionKey = (s: AdminGallerySectionDTO) =>
  s.categoryId === null ? "none" : String(s.categoryId);

const toPayload = (sections: AdminGallerySectionDTO[]): SaveGalleryDTO => ({
  sections: sections
    // an empty block with no text carries no information, leave it out
    .filter(
      (s) => s.images.length > 0 || (s.categoryId !== null && !!s.description),
    )
    .map((s) => ({
      categoryId: s.categoryId,
      description: s.categoryId === null ? null : s.description,
      imageIds: s.images.map((i) => i.imageId),
    })),
});

// ─── Photo card ──────────────────────────────────────────────────────────────

interface PhotoCardProps {
  image: AdminGalleryImageDTO;
  selected: boolean;
  onToggle: () => void;
}

const PhotoCard = ({ image, selected, onToggle }: PhotoCardProps) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: image.imageId });

  return (
    <Box
      ref={setNodeRef}
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.45 : 1,
      }}
      sx={{
        position: "relative",
        width: 170,
        borderRadius: 0.2,
        outline: "2px solid",
        outlineColor: selected ? "primary.main" : "transparent",
        userSelect: "none",
      }}
    >
      <Box
        component="img"
        src={image.imageUrl}
        alt={image.imageAlt ?? ""}
        loading="lazy"
        onClick={onToggle}
        sx={{
          display: "block",
          width: 170,
          height: 115,
          objectFit: "cover",
          borderRadius: 0.2,
          cursor: "pointer",
        }}
      />
      <Box
        {...attributes}
        {...listeners}
        sx={{
          position: "absolute",
          top: 4,
          left: 4,
          width: 24,
          height: 24,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          bgcolor: "rgba(0,0,0,0.6)",
          borderRadius: 0.5,
          cursor: "grab",
          touchAction: "none",
        }}
      >
        <DragIcon size={16} color="#fff" />
      </Box>
      <Checkbox
        size="small"
        checked={selected}
        onChange={onToggle}
        sx={{
          position: "absolute",
          top: 0,
          right: 0,
          color: "#fff",
          "&.Mui-checked": { color: "primary.main" },
          bgcolor: "rgba(0,0,0,0.35)",
          borderRadius: 0.5,
          m: 0.25,
          p: 0.25,
        }}
      />
    </Box>
  );
};

// ─── Category block ──────────────────────────────────────────────────────────

interface SectionBlockProps {
  section: AdminGallerySectionDTO;
  selected: Set<string>;
  onToggle: (imageId: string) => void;
  onDescription: (value: string) => void;
  onReorderImages: (activeId: string, overId: string) => void;
}

const SectionBlock = ({
  section,
  selected,
  onToggle,
  onDescription,
  onReorderImages,
}: SectionBlockProps) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: `sec-${sectionKey(section)}` });

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
  );

  const uncategorised = section.categoryId === null;
  const description = section.description ?? "";

  return (
    <Paper
      ref={setNodeRef}
      variant="outlined"
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.5 : 1,
      }}
      sx={{
        p: 1.5,
        mb: 1.5,
        borderRadius: 0.2,
        borderColor: uncategorised ? "warning.main" : "divider",
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
        {!uncategorised && (
          <Box
            {...attributes}
            {...listeners}
            sx={{
              display: "flex",
              cursor: "grab",
              touchAction: "none",
              color: "text.secondary",
            }}
            title="Drag to reorder categories"
          >
            <DragIcon size={22} />
          </Box>
        )}
        <Typography variant="subtitle2" fontWeight={700}>
          {section.categoryName}
        </Typography>
        <Chip
          size="small"
          label={`${section.images.length} photo${section.images.length === 1 ? "" : "s"}`}
          sx={{ height: 18, fontSize: 10 }}
        />
        {uncategorised && (
          <Chip
            size="small"
            color="warning"
            label="Guests see these under Additional photos"
            sx={{ height: 18, fontSize: 10 }}
          />
        )}
      </Box>

      <TextField
        fullWidth
        multiline
        minRows={2}
        size="small"
        disabled={uncategorised}
        label="Specification (shown beside the photos)"
        placeholder="e.g. Housekeeping · Wifi · TV · Private living room"
        value={description}
        onChange={(e) =>
          onDescription(e.target.value.slice(0, MAX_DESCRIPTION_LENGTH))
        }
        helperText={
          uncategorised
            ? "Move these photos into a category first."
            : `${description.length}/${MAX_DESCRIPTION_LENGTH}`
        }
        sx={{ mb: 1.5 }}
      />

      {section.images.length === 0 ? (
        <Typography variant="body2" color="text.secondary">
          No photos in this category for now. The specification is kept.
        </Typography>
      ) : (
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={(event: DragEndEvent) => {
            const { active, over } = event;
            if (over && active.id !== over.id) {
              onReorderImages(String(active.id), String(over.id));
            }
          }}
        >
          <SortableContext
            items={section.images.map((i) => i.imageId)}
            strategy={rectSortingStrategy}
          >
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.5 }}>
              {section.images.map((img) => (
                <PhotoCard
                  key={img.imageId}
                  image={img}
                  selected={selected.has(img.imageId)}
                  onToggle={() => onToggle(img.imageId)}
                />
              ))}
            </Box>
          </SortableContext>
        </DndContext>
      )}
    </Paper>
  );
};

// ─── Editor ──────────────────────────────────────────────────────────────────

interface Props {
  load: () => Promise<AdminGalleryDTO>;
  save: (payload: SaveGalleryDTO) => Promise<AdminGalleryDTO>;
}

export const GalleryEditor = ({ load, save }: Props) => {
  const [categories, setCategories] = useState<AdminGalleryDTO["categories"]>(
    [],
  );
  const [sections, setSections] = useState<AdminGallerySectionDTO[]>([]);
  const [savedJson, setSavedJson] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [targetCategory, setTargetCategory] = useState<number | "">("");

  const loadRef = useRef(load);
  loadRef.current = load;

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
  );

  const apply = (data: AdminGalleryDTO) => {
    setCategories(data.categories);
    setSections(data.sections);
    setSavedJson(JSON.stringify(toPayload(data.sections)));
    setSelected(new Set());
  };

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    loadRef
      .current()
      .then((data) => {
        if (!cancelled) apply(data);
      })
      .catch((e) => {
        if (!cancelled) setError(messageOf(e, "Could not load the gallery."));
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const payload = useMemo(() => toPayload(sections), [sections]);
  const dirty = JSON.stringify(payload) !== savedJson;
  const totalImages = sections.reduce((n, s) => n + s.images.length, 0);

  const toggle = (imageId: string) =>
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(imageId)) next.delete(imageId);
      else next.add(imageId);
      return next;
    });

  const setDescription = (key: string, value: string) =>
    setSections((prev) =>
      prev.map((s) =>
        sectionKey(s) === key ? { ...s, description: value } : s,
      ),
    );

  const reorderImages = (key: string, activeId: string, overId: string) =>
    setSections((prev) =>
      prev.map((s) => {
        if (sectionKey(s) !== key) return s;
        const from = s.images.findIndex((i) => i.imageId === activeId);
        const to = s.images.findIndex((i) => i.imageId === overId);
        if (from < 0 || to < 0) return s;
        return { ...s, images: arrayMove(s.images, from, to) };
      }),
    );

  const reorderSections = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    setSections((prev) => {
      const ids = prev.map((s) => `sec-${sectionKey(s)}`);
      const from = ids.indexOf(String(active.id));
      const to = ids.indexOf(String(over.id));
      if (from < 0 || to < 0) return prev;
      return arrayMove(prev, from, to);
    });
  };

  const moveSelected = () => {
    if (targetCategory === "" || selected.size === 0) return;
    const name =
      categories.find((c) => c.categoryId === targetCategory)?.name ?? "";
    setSections((prev) => {
      const moving: AdminGalleryImageDTO[] = [];
      let next = prev.map((s) => {
        moving.push(...s.images.filter((i) => selected.has(i.imageId)));
        return {
          ...s,
          images: s.images.filter((i) => !selected.has(i.imageId)),
        };
      });
      if (next.some((s) => s.categoryId === targetCategory)) {
        next = next.map((s) =>
          s.categoryId === targetCategory
            ? { ...s, images: [...s.images, ...moving] }
            : s,
        );
      } else {
        next = [
          ...next,
          {
            categoryId: targetCategory,
            categoryName: name,
            description: null,
            images: moving,
          },
        ];
      }
      // a block that lost all its photos and has no text is dropped
      return next.filter(
        (s) =>
          s.images.length > 0 || (s.categoryId !== null && !!s.description),
      );
    });
    setSelected(new Set());
  };

  const handleSave = async () => {
    setSaving(true);
    setError(null);
    try {
      apply(await save(payload));
    } catch (e) {
      setError(messageOf(e, "Could not save."));
    } finally {
      setSaving(false);
    }
  };

  const handleDiscard = () => {
    setLoading(true);
    setError(null);
    loadRef
      .current()
      .then(apply)
      .catch((e) => setError(messageOf(e, "Could not reload.")))
      .finally(() => setLoading(false));
  };

  if (loading) {
    return (
      <Box sx={{ py: 4, display: "flex", justifyContent: "center" }}>
        <CircularProgress size={24} />
      </Box>
    );
  }

  return (
    <Box>
      <Alert severity="info" sx={{ mb: 1.5, borderRadius: 0.2 }}>
        Tick photos and use &quot;Move&quot; to change their category. Drag the
        handle on a photo to reorder inside its category, or on a category
        header to reorder categories. Changing a photo&apos;s category also
        changes it for every other property that uses the same photo.
      </Alert>

      {error && (
        <Alert severity="error" sx={{ mb: 1.5, borderRadius: 0.2 }}>
          {error}
        </Alert>
      )}

      <Box sx={{ display: "flex", gap: 1, alignItems: "center", mb: 1.5 }}>
        <FormControl size="small" sx={{ minWidth: 220 }}>
          <InputLabel>Move selected to</InputLabel>
          <Select
            label="Move selected to"
            value={targetCategory}
            onChange={(e) => setTargetCategory(e.target.value as number | "")}
          >
            {categories.map((c) => (
              <MenuItem key={c.categoryId} value={c.categoryId}>
                {c.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <Button
          size="small"
          variant="outlined"
          disabled={selected.size === 0 || targetCategory === ""}
          onClick={moveSelected}
          sx={{ borderRadius: 0.2 }}
        >
          Move {selected.size > 0 ? selected.size : ""}
        </Button>
        {selected.size > 0 && (
          <Button
            size="small"
            onClick={() => setSelected(new Set())}
            sx={{ borderRadius: 0.2 }}
          >
            Clear selection
          </Button>
        )}
      </Box>

      {sections.length === 0 && (
        <Typography variant="body2" color="text.secondary">
          No images assigned yet
        </Typography>
      )}

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={reorderSections}
      >
        <SortableContext
          items={sections.map((s) => `sec-${sectionKey(s)}`)}
          strategy={verticalListSortingStrategy}
        >
          {sections.map((s) => (
            <SectionBlock
              key={sectionKey(s)}
              section={s}
              selected={selected}
              onToggle={toggle}
              onDescription={(v) => setDescription(sectionKey(s), v)}
              onReorderImages={(a, o) => reorderImages(sectionKey(s), a, o)}
            />
          ))}
        </SortableContext>
      </DndContext>

      <Paper
        elevation={2}
        sx={{
          p: 1.5,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          border: "1px solid",
          borderColor: dirty ? "primary.main" : "divider",
          borderRadius: 0.2,
          position: "sticky",
          bottom: 16,
          zIndex: 10,
          mb: 2,
        }}
      >
        <Typography variant="body2" fontWeight={700}>
          {dirty ? "Unsaved changes" : "All changes saved"} · {totalImages}{" "}
          photos
        </Typography>
        <Box sx={{ display: "flex", gap: 1 }}>
          <Button
            size="small"
            disabled={!dirty || saving}
            onClick={handleDiscard}
            sx={{ borderRadius: 0.2 }}
          >
            Discard
          </Button>
          <Button
            variant="contained"
            size="small"
            disabled={!dirty || saving}
            onClick={handleSave}
            startIcon={
              saving ? (
                <CircularProgress size={14} color="inherit" />
              ) : undefined
            }
            sx={{ borderRadius: 0.2, fontWeight: 700 }}
          >
            {saving ? "Saving..." : "Save changes"}
          </Button>
        </Box>
      </Paper>
    </Box>
  );
};

const messageOf = (e: unknown, fallback: string): string => {
  const err = e as {
    response?: { data?: { message?: string | string[] } };
    message?: string;
  };
  const m = err?.response?.data?.message;
  if (Array.isArray(m)) return m.join(", ");
  return m ?? err?.message ?? fallback;
};
