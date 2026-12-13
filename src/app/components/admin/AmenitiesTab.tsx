"use client";

import { useMemo, useState } from "react";
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Chip,
  Typography,
} from "@mui/material";
import { IoSaveOutline as SaveIcon } from "react-icons/io5";
import { MdDragIndicator as DragIcon } from "react-icons/md";
import { httpService } from "@/app/@services";
import {
  AdminPropertyDetailDTO,
  MasterAmenityDTO,
  MasterHouseRuleDTO,
  MasterThemeDTO,
  SelectedAmenityDTO,
  SelectedRuleDTO,
  SelectedThemeDTO,
} from "@/app/@types";

const API = "/admin/properties";

// How many amenities the villa card shows. Keep in sync with Stays.tsx.
const CARD_AMENITY_COUNT = 5;

interface Props {
  detail: AdminPropertyDetailDTO;
  propertyId: string;
  onSaved: () => void;
}

export const AmenitiesTab = ({ detail, propertyId, onSaved }: Props) => {
  // The array order IS the display order. Start from the saved order.
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>(() =>
    [...detail.amenities.selected]
      .sort(
        (a: SelectedAmenityDTO, b: SelectedAmenityDTO) =>
          (a.display_order ?? Number.MAX_SAFE_INTEGER) -
          (b.display_order ?? Number.MAX_SAFE_INTEGER),
      )
      .map((a: SelectedAmenityDTO) => a.amenity_id),
  );
  const [selectedRules, setSelectedRules] = useState<string[]>(
    detail.houseRules.selected.map((r: SelectedRuleDTO) => r.rule_id),
  );
  const [selectedThemes, setSelectedThemes] = useState<string[]>(
    detail.themes.selected.map((t: SelectedThemeDTO) => t.theme_id),
  );
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [overIndex, setOverIndex] = useState<number | null>(null);

  const amenityNameById = useMemo(() => {
    const map = new Map<string, string>();
    detail.amenities.all.forEach((a: MasterAmenityDTO) =>
      map.set(a.amenity_id, a.name),
    );
    return map;
  }, [detail.amenities.all]);

  const toggle = (
    arr: string[],
    setArr: React.Dispatch<React.SetStateAction<string[]>>,
    id: string,
  ) =>
    setArr((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );

  const moveAmenity = (from: number, to: number) =>
    setSelectedAmenities((prev) => {
      const next = [...prev];
      const [moved] = next.splice(from, 1);
      next.splice(to, 0, moved);
      return next;
    });

  const resetDrag = () => {
    setDragIndex(null);
    setOverIndex(null);
  };

  const save = async () => {
    setSaving(true);
    setError(null);
    try {
      await Promise.all([
        // amenityIds is sent in display order
        httpService().put(`${API}/${propertyId}/amenities`, {
          amenityIds: selectedAmenities,
        }),
        httpService().put(`${API}/${propertyId}/rules`, {
          ruleIds: selectedRules,
        }),
        httpService().put(`${API}/${propertyId}/themes`, {
          themeIds: selectedThemes,
        }),
      ]);
      onSaved();
    } catch {
      setError("Failed to save");
    } finally {
      setSaving(false);
    }
  };

  const sections: Array<{
    label: string;
    all: (MasterAmenityDTO | MasterHouseRuleDTO | MasterThemeDTO)[];
    selected: string[];
    setSelected: React.Dispatch<React.SetStateAction<string[]>>;
    idKey: string;
    nameKey: string;
  }> = [
    {
      label: "Amenities",
      all: detail.amenities.all,
      selected: selectedAmenities,
      setSelected: setSelectedAmenities,
      idKey: "amenity_id",
      nameKey: "name",
    },
    {
      label: "House Rules",
      all: detail.houseRules.all,
      selected: selectedRules,
      setSelected: setSelectedRules,
      idKey: "rule_id",
      nameKey: "description",
    },
    {
      label: "Themes",
      all: detail.themes.all,
      selected: selectedThemes,
      setSelected: setSelectedThemes,
      idKey: "theme_id",
      nameKey: "name",
    },
  ];

  return (
    <div>
      {error && (
        <Alert severity="error" onClose={() => setError(null)}>
          {error}
        </Alert>
      )}

      {sections.map(({ label, all, selected, setSelected, idKey, nameKey }) => (
        <Box
          key={label}
          sx={{ display: "flex", flexDirection: "column", gap: 3 }}
        >
          <Box>
            <Typography variant="subtitle2" fontWeight={700} sx={{ mb: 1 }}>
              {label}
            </Typography>
            <Box
              sx={{
                p: 2,
                border: "1px solid",
                borderColor: "divider",
                borderRadius: 0.2,
                maxWidth: "74%",
              }}
            >
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                {all.map((item) => {
                  const id = (item as unknown as Record<string, string>)[idKey];
                  const name =
                    (item as unknown as Record<string, string>)[nameKey] || id;
                  return (
                    <Chip
                      key={id}
                      label={name}
                      clickable
                      onClick={() => toggle(selected, setSelected, id)}
                      color={selected.includes(id) ? "primary" : "default"}
                      variant={selected.includes(id) ? "filled" : "outlined"}
                      size="small"
                      sx={{ fontWeight: selected.includes(id) ? 700 : 400 }}
                    />
                  );
                })}
              </Box>
            </Box>
          </Box>

          {/* Display order, right under the amenities picker */}
          {label === "Amenities" && !!selectedAmenities.length && (
            <Box>
              <Typography variant="subtitle2" fontWeight={700}>
                Display Order
              </Typography>
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{ display: "block", mb: 1 }}
              >
                Drag to reorder. The first {CARD_AMENITY_COUNT} (highlighted)
                show on the villa card. Newly selected amenities are added at
                the end.
              </Typography>
              <Box
                sx={{
                  p: 2,
                  border: "1px solid",
                  borderColor: "divider",
                  borderRadius: 0.2,
                  maxWidth: "74%",
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 1,
                }}
              >
                {selectedAmenities.map((id, index) => {
                  const onCard = index < CARD_AMENITY_COUNT;
                  const isDragging = dragIndex === index;
                  const isDropTarget =
                    overIndex === index &&
                    dragIndex !== null &&
                    dragIndex !== index;
                  return (
                    <Box
                      key={id}
                      draggable
                      onDragStart={(e) => {
                        e.dataTransfer.effectAllowed = "move";
                        e.dataTransfer.setData("text/plain", id); // Firefox needs data set
                        setDragIndex(index);
                      }}
                      onDragOver={(e) => {
                        e.preventDefault();
                        e.dataTransfer.dropEffect = "move";
                        if (overIndex !== index) setOverIndex(index);
                      }}
                      onDrop={(e) => {
                        e.preventDefault();
                        if (dragIndex !== null && dragIndex !== index) {
                          moveAmenity(dragIndex, index);
                        }
                        resetDrag();
                      }}
                      onDragEnd={resetDrag}
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 0.5,
                        pl: 0.5,
                        pr: 1.25,
                        py: 0.5,
                        border: "1px solid",
                        borderColor: onCard ? "primary.main" : "divider",
                        borderLeftWidth: isDropTarget ? 4 : 1,
                        borderRadius: 0.5,
                        bgcolor: onCard ? "action.hover" : "transparent",
                        opacity: isDragging ? 0.4 : 1,
                        cursor: "grab",
                        userSelect: "none",
                        "&:active": { cursor: "grabbing" },
                      }}
                    >
                      <DragIcon size={16} />
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{ minWidth: 16 }}
                      >
                        {index + 1}
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{ fontWeight: onCard ? 700 : 400 }}
                      >
                        {amenityNameById.get(id) ?? id}
                      </Typography>
                    </Box>
                  );
                })}
              </Box>
            </Box>
          )}
        </Box>
      ))}

      <Box
        sx={{
          position: "sticky",
          bottom: 0,
          zIndex: 2,
          // float: 'right',
          // justifyContent: "flex-end",
          // display: "flex",
          py: 1.5,
          bgcolor: "background.paper",
          borderTop: "1px solid",
          borderColor: "divider",
        }}
      >
        <Button
          variant="contained"
          onClick={save}
          startIcon={
            saving ? (
              <CircularProgress size={16} color="inherit" />
            ) : (
              <SaveIcon />
            )
          }
          disabled={saving}
          sx={{ borderRadius: 0.2, fontWeight: 700 }}
        >
          {saving ? "Saving..." : "Save Changes"}
        </Button>
      </Box>
    </div>
  );
};
