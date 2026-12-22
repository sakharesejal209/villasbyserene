"use client";

import { FC, useCallback, useEffect, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  FormControl,
  FormControlLabel,
  IconButton,
  InputLabel,
  MenuItem,
  Select,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers";
import dayjs, { Dayjs } from "dayjs";
import {
  IoAddOutline as AddIcon,
  IoTrashOutline as DeleteIcon,
  IoPencilOutline as EditIcon,
} from "react-icons/io5";
import { httpService } from "@/app/@services";

// ─── Types ────────────────────────────────────────────────────────────────────

type DiscountType = "PERCENT" | "FLAT";
// NEW: TOTAL = whole booking, NTH_NIGHT = one specific night
type DiscountScope = "TOTAL" | "NTH_NIGHT";

// NEW: 1 -> 1st, 2 -> 2nd, 3 -> 3rd, 4 -> 4th
const ordinal = (n: number): string => {
  const suffix = ["th", "st", "nd", "rd"];
  const v = n % 100;
  return `${n}${suffix[(v - 20) % 10] || suffix[v] || suffix[0]}`;
};

interface Coupon {
  id: string;
  code: string;
  discountType: DiscountType;
  discountValue: number;
  validFrom: string | null;
  validTo: string | null;
  maxUses: number | null;
  isActive: boolean;
  singleUsePerUser: boolean;
  restrictedToUserId: string | null;
  appliesTo?: DiscountScope; // NEW
  nightNumber?: number | null; // NEW
  maxDiscountAmount?: number | null; // NEW
  createdAt: string;
  createdBy: string | null;
  redemptionCount: number;
}

interface UserSearchResult {
  id: string;
  email: string;
  name: string;
}

const EMPTY_FORM = {
  code: "",
  discountType: "PERCENT" as DiscountType,
  discountValue: "",
  validFrom: null as Dayjs | null,
  validTo: null as Dayjs | null,
  maxUses: "",
  isActive: true,
  singleUsePerUser: true,
  restrictedToUserId: null as string | null,
  restricted_user_email: "",
  appliesTo: "TOTAL" as DiscountScope, // NEW
  nightNumber: "", // NEW
  maxDiscountAmount: "", // NEW (leave empty for no cap)
};

// ─── Component ────────────────────────────────────────────────────────────────

const AdminCouponsTab: FC = () => {
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({ ...EMPTY_FORM });
  const [userSearch, setUserSearch] = useState("");
  const [userResults, setUserResults] = useState<UserSearchResult[]>([]);
  const [userSearching, setUserSearching] = useState(false);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null); // NEW

  const fetchCoupons = useCallback(async () => {
    setLoading(true);
    try {
      const data = await httpService<Coupon[]>().get("/admin/coupons");
      setCoupons(data);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCoupons();
  }, [fetchCoupons]);

  // User search debounce
  useEffect(() => {
    if (!userSearch || userSearch.length < 3) {
      setUserResults([]);
      return;
    }
    const t = setTimeout(async () => {
      setUserSearching(true);
      try {
        const results = await httpService<UserSearchResult[]>().get(
          `/admin/coupons/users/search?email=${encodeURIComponent(userSearch)}`,
        );
        setUserResults(results);
      } finally {
        setUserSearching(false);
      }
    }, 400);
    return () => clearTimeout(t);
  }, [userSearch]);

  const openCreate = () => {
    setEditingId(null);
    setForm({ ...EMPTY_FORM });
    setSaveError(null); // NEW
    setUserSearch("");
    setUserResults([]);
    setDialogOpen(true);
  };

  const openEdit = (c: Coupon) => {
    setEditingId(c.id);
    setForm({
      code: c.code,
      discountType: c.discountType,
      discountValue: String(c.discountValue),
      validFrom: c.validFrom ? dayjs(c.validFrom) : null,
      validTo: c.validTo ? dayjs(c.validTo) : null,
      maxUses: c.maxUses !== null ? String(c.maxUses) : "",
      isActive: c.isActive,
      singleUsePerUser: c.singleUsePerUser,
      restrictedToUserId: c.restrictedToUserId,
      restricted_user_email: "",
      appliesTo: c.appliesTo ?? "TOTAL", // NEW
      nightNumber: c.nightNumber ? String(c.nightNumber) : "", // NEW
      maxDiscountAmount: c.maxDiscountAmount
        ? String(c.maxDiscountAmount)
        : "", // NEW
    });
    setSaveError(null); // NEW
    setUserSearch("");
    setUserResults([]);
    setDialogOpen(true);
  };

  const handleSave = async () => {
    if (!form.code.trim() || !form.discountValue) return;
    setSaving(true);
    setSaveError(null); // NEW
    try {
      const payload = {
        code: form.code.trim().toUpperCase(),
        discountType: form.discountType,
        discountValue: Number(form.discountValue),
        validFrom: form.validFrom ? form.validFrom.format("YYYY-MM-DD") : null,
        validTo: form.validTo ? form.validTo.format("YYYY-MM-DD") : null,
        maxUses: form.maxUses ? Number(form.maxUses) : null,
        isActive: form.isActive,
        singleUsePerUser: form.singleUsePerUser,
        restrictedToUserId: form.restrictedToUserId,
        // NEW
        appliesTo: form.appliesTo,
        nightNumber:
          form.appliesTo === "NTH_NIGHT" && form.nightNumber
            ? Number(form.nightNumber)
            : null,
        maxDiscountAmount: form.maxDiscountAmount
          ? Number(form.maxDiscountAmount)
          : null,
      };

      if (editingId) {
        await httpService().patch(`/admin/coupons/${editingId}`, payload);
      } else {
        await httpService().post("/admin/coupons", payload);
      }

      setDialogOpen(false);
      await fetchCoupons();
    } catch (err: any) {
      // NEW: show the backend's message instead of failing silently
      const msg = err?.response?.data?.message;
      setSaveError(
        Array.isArray(msg) ? msg.join(", ") : (msg ?? "Could not save coupon."),
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    await httpService().delete(`/admin/coupons/${id}`);
    setDeleteConfirmId(null);
    await fetchCoupons();
  };

  const handleToggleActive = async (c: Coupon) => {
    await httpService().put(`/admin/coupons/${c.id}`, {
      isActive: !c.isActive,
    });
    await fetchCoupons();
  };

  return (
    <Box sx={{ p: 2 }}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 2,
        }}
      >
        <Typography variant="h6" fontWeight={700}>
          Coupons
        </Typography>
        <Button
          variant="contained"
          size="small"
          startIcon={<AddIcon />}
          onClick={openCreate}
          sx={{ borderRadius: 0.5 }}
        >
          Create Coupon
        </Button>
      </Box>

      {loading ? (
        <Box sx={{ display: "flex", justifyContent: "center", py: 6 }}>
          <CircularProgress size={32} />
        </Box>
      ) : (
        <Box sx={{ overflowX: "auto" }}>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>
                  <strong>Code</strong>
                </TableCell>
                <TableCell>
                  <strong>Discount</strong>
                </TableCell>
                <TableCell>
                  <strong>Validity</strong>
                </TableCell>
                <TableCell>
                  <strong>Uses</strong>
                </TableCell>
                <TableCell>
                  <strong>Per-user limit</strong>
                </TableCell>
                <TableCell>
                  <strong>Restricted to</strong>
                </TableCell>
                <TableCell>
                  <strong>Status</strong>
                </TableCell>
                <TableCell />
              </TableRow>
            </TableHead>
            <TableBody>
              {coupons.map((c) => (
                <TableRow key={c.id} hover>
                  <TableCell>
                    <Typography
                      variant="body2"
                      fontWeight={700}
                      sx={{ fontFamily: "monospace" }}
                    >
                      {c.code}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    {c.discountType === "PERCENT"
                      ? `${c.discountValue}%`
                      : `₹${Number(c.discountValue).toLocaleString("en-IN")}`}
                    {/* NEW: say which night a night coupon applies to */}
                    {c.appliesTo === "NTH_NIGHT" && c.nightNumber ? (
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{ display: "block" }}
                      >
                        on {ordinal(c.nightNumber)} night
                      </Typography>
                    ) : null}
                  </TableCell>
                  <TableCell>
                    <Typography variant="caption">
                      {c.validFrom
                        ? dayjs(c.validFrom).format("DD MMM YY")
                        : "—"}{" "}
                      →{" "}
                      {c.validTo
                        ? dayjs(c.validTo).format("DD MMM YY")
                        : "No expiry"}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    {c.redemptionCount}
                    {c.maxUses !== null ? ` / ${c.maxUses}` : ""}
                  </TableCell>
                  <TableCell>
                    {c.singleUsePerUser ? (
                      <Chip
                        label="Single use"
                        size="small"
                        color="warning"
                        variant="outlined"
                      />
                    ) : (
                      <Chip label="Multi use" size="small" variant="outlined" />
                    )}
                  </TableCell>
                  <TableCell>
                    {c.restrictedToUserId ? (
                      <Tooltip title={c.restrictedToUserId}>
                        <Chip
                          label="User specific"
                          size="small"
                          color="info"
                          variant="outlined"
                        />
                      </Tooltip>
                    ) : (
                      <Typography variant="caption" color="text.secondary">
                        Public
                      </Typography>
                    )}
                  </TableCell>
                  <TableCell>
                    <Switch
                      size="small"
                      checked={c.isActive}
                      onChange={() => handleToggleActive(c)}
                      color="success"
                    />
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: "flex", gap: 0.5 }}>
                      <IconButton size="small" onClick={() => openEdit(c)}>
                        <EditIcon fontSize={14} />
                      </IconButton>
                      <IconButton
                        size="small"
                        color="error"
                        onClick={() => setDeleteConfirmId(c.id)}
                      >
                        <DeleteIcon fontSize={14} />
                      </IconButton>
                    </Box>
                  </TableCell>
                </TableRow>
              ))}
              {coupons.length === 0 && (
                <TableRow>
                  <TableCell colSpan={8} align="center" sx={{ py: 4 }}>
                    <Typography variant="body2" color="text.secondary">
                      No coupons yet. Create one to get started.
                    </Typography>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </Box>
      )}

      {/* ── Create / Edit dialog ───────────────────────────────────────────── */}
      <Dialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>{editingId ? "Edit Coupon" : "Create Coupon"}</DialogTitle>
        <DialogContent>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 1 }}>
            <TextField
              label="Coupon code"
              size="small"
              value={form.code}
              disabled={!!editingId}
              onChange={(e) =>
                setForm((f) => ({ ...f, code: e.target.value.toUpperCase() }))
              }
              placeholder="e.g. SUMMER20"
              slotProps={{
                input: { sx: { fontFamily: "monospace", fontWeight: 700 } },
              }}
            />

            <Box sx={{ display: "flex", gap: 1 }}>
              <FormControl size="small" sx={{ minWidth: 130 }}>
                <InputLabel>Discount type</InputLabel>
                <Select
                  label="Discount type"
                  value={form.discountType}
                  onChange={(e) =>
                    setForm((f) => ({
                      ...f,
                      discountType: e.target.value as DiscountType,
                    }))
                  }
                >
                  <MenuItem value="PERCENT">Percent (%)</MenuItem>
                  <MenuItem value="FLAT">Flat (₹)</MenuItem>
                </Select>
              </FormControl>
              <TextField
                label={
                  form.discountType === "PERCENT" ? "Value (%)" : "Value (₹)"
                }
                size="small"
                type="number"
                value={form.discountValue}
                onChange={(e) =>
                  setForm((f) => ({ ...f, discountValue: e.target.value }))
                }
                inputProps={{
                  min: 0,
                  max: form.discountType === "PERCENT" ? 100 : undefined,
                }}
                sx={{ flex: 1 }}
              />
            </Box>

            {/* NEW: what the discount applies to */}
            <Box sx={{ display: "flex", gap: 1 }}>
              <FormControl size="small" sx={{ minWidth: 180 }}>
                <InputLabel>Applies to</InputLabel>
                <Select
                  label="Applies to"
                  value={form.appliesTo}
                  onChange={(e) =>
                    setForm((f) => ({
                      ...f,
                      appliesTo: e.target.value as DiscountScope,
                      nightNumber:
                        e.target.value === "TOTAL" ? "" : f.nightNumber,
                    }))
                  }
                >
                  <MenuItem value="TOTAL">Whole booking</MenuItem>
                  <MenuItem value="NTH_NIGHT">A specific night</MenuItem>
                </Select>
              </FormControl>
              {form.appliesTo === "NTH_NIGHT" && (
                <TextField
                  label="Night number"
                  size="small"
                  type="number"
                  value={form.nightNumber}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, nightNumber: e.target.value }))
                  }
                  inputProps={{ min: 1, step: 1 }}
                  placeholder="e.g. 2"
                  sx={{ flex: 1 }}
                />
              )}
            </Box>
            {form.appliesTo === "NTH_NIGHT" && (
              <Typography variant="caption" color="text.secondary">
                The discount applies to that night&apos;s room rate plus its
                share of extra guest, child and pet charges. Stays shorter than
                the night number cannot use this coupon. The guest&apos;s
                check-in date decides which date is the Nth night.
              </Typography>
            )}
            <TextField
              label="Max discount in ₹ (leave blank for no cap)"
              size="small"
              type="number"
              value={form.maxDiscountAmount}
              onChange={(e) =>
                setForm((f) => ({ ...f, maxDiscountAmount: e.target.value }))
              }
              inputProps={{ min: 1 }}
            />

            <Box sx={{ display: "flex", gap: 1 }}>
              <DatePicker
                label="Valid from (optional)"
                value={form.validFrom}
                onChange={(v) => setForm((f) => ({ ...f, validFrom: v }))}
                slotProps={{ textField: { size: "small", fullWidth: true } }}
              />
              <DatePicker
                label="Valid to (optional)"
                value={form.validTo}
                onChange={(v) => setForm((f) => ({ ...f, validTo: v }))}
                minDate={form.validFrom ?? undefined}
                slotProps={{ textField: { size: "small", fullWidth: true } }}
              />
            </Box>

            <TextField
              label="Max total uses (leave blank for unlimited)"
              size="small"
              type="number"
              value={form.maxUses}
              onChange={(e) =>
                setForm((f) => ({ ...f, maxUses: e.target.value }))
              }
              inputProps={{ min: 1 }}
            />

            <Box sx={{ display: "flex", gap: 2 }}>
              <FormControlLabel
                control={
                  <Switch
                    checked={form.singleUsePerUser}
                    onChange={(e) =>
                      setForm((f) => ({
                        ...f,
                        singleUsePerUser: e.target.checked,
                      }))
                    }
                    size="small"
                  />
                }
                label={
                  <Typography variant="body2">
                    {form.singleUsePerUser
                      ? "Single use per user"
                      : "Multi use per user"}
                  </Typography>
                }
              />
              <FormControlLabel
                control={
                  <Switch
                    checked={form.isActive}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, isActive: e.target.checked }))
                    }
                    size="small"
                    color="success"
                  />
                }
                label={<Typography variant="body2">Active</Typography>}
              />
            </Box>

            <Divider />

            {/* User restriction */}
            <Box>
              <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                Restrict to a specific user (optional)
              </Typography>
              {form.restrictedToUserId ? (
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <Chip
                    label={`User ID: ${form.restrictedToUserId.slice(0, 8)}…`}
                    color="info"
                    variant="outlined"
                    size="small"
                    onDelete={() =>
                      setForm((f) => ({
                        ...f,
                        restrictedToUserId: null,
                        restricted_user_email: "",
                      }))
                    }
                  />
                </Box>
              ) : (
                <Box>
                  <TextField
                    label="Search by email"
                    size="small"
                    fullWidth
                    value={userSearch}
                    onChange={(e) => setUserSearch(e.target.value)}
                    placeholder="Type at least 3 characters"
                    slotProps={{
                      input: {
                        endAdornment: userSearching ? (
                          <CircularProgress size={14} />
                        ) : undefined,
                      },
                    }}
                  />
                  {userResults.length > 0 && (
                    <Box
                      sx={{
                        mt: 0.5,
                        border: "1px solid",
                        borderColor: "divider",
                        borderRadius: 1,
                        maxHeight: 180,
                        overflowY: "auto",
                      }}
                    >
                      {userResults.map((u) => (
                        <Box
                          key={u.id}
                          sx={{
                            px: 1.5,
                            py: 1,
                            cursor: "pointer",
                            "&:hover": { bgcolor: "action.hover" },
                          }}
                          onClick={() => {
                            setForm((f) => ({
                              ...f,
                              restrictedToUserId: u.id,
                              restricted_user_email: u.email,
                            }));
                            setUserSearch("");
                            setUserResults([]);
                          }}
                        >
                          <Typography variant="body2" fontWeight={600}>
                            {u.name || u.email}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {u.email}
                          </Typography>
                        </Box>
                      ))}
                    </Box>
                  )}
                </Box>
              )}
            </Box>
            {/* NEW: backend validation errors */}
            {saveError && (
              <Alert severity="error" sx={{ py: 0.5 }}>
                {saveError}
              </Alert>
            )}
          </Box>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button size="small" onClick={() => setDialogOpen(false)}>
            Cancel
          </Button>
          <Button
            size="small"
            variant="contained"
            onClick={handleSave}
            disabled={
              saving ||
              !form.code.trim() ||
              !form.discountValue ||
              // NEW: a night coupon must say which night
              (form.appliesTo === "NTH_NIGHT" && !Number(form.nightNumber))
            }
          >
            {saving ? (
              <CircularProgress size={16} />
            ) : editingId ? (
              "Save changes"
            ) : (
              "Create"
            )}
          </Button>
        </DialogActions>
      </Dialog>

      {/* ── Delete confirm dialog ──────────────────────────────────────────── */}
      <Dialog
        open={!!deleteConfirmId}
        onClose={() => setDeleteConfirmId(null)}
        maxWidth="xs"
        fullWidth
      >
        <DialogTitle>Delete coupon?</DialogTitle>
        <DialogContent>
          <Typography variant="body2">
            This will permanently delete the coupon. Existing redemptions are
            not affected.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button size="small" onClick={() => setDeleteConfirmId(null)}>
            Cancel
          </Button>
          <Button
            size="small"
            color="error"
            variant="contained"
            onClick={() => deleteConfirmId && handleDelete(deleteConfirmId)}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default AdminCouponsTab;