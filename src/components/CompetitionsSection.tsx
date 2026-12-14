"use client";

import { useEffect, useRef, useState } from "react";
import {
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Code2,
  ImagePlus,
  Images,
  Plus,
  Trash2,
  Trophy,
  Upload,
  X,
} from "lucide-react";
import { portfolioData, type Competition } from "@/data/portfolio";
import { useLanguage } from "@/components/LanguageProvider";

const STORAGE_KEY = "portfolio_custom_competitions_v2";

interface CustomCompetition extends Competition {
  isCustom?: boolean;
}

function compressImage(file: File, maxWidth = 1200, quality = 0.82): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Cannot read file"));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Invalid image"));
      img.onload = () => {
        const scale = Math.min(1, maxWidth / img.width);
        const width = Math.round(img.width * scale);
        const height = Math.round(img.height * scale);
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(reader.result as string);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });
}

export function CompetitionsSection() {
  const { locale, t } = useLanguage();
  const [customItems, setCustomItems] = useState<CustomCompetition[]>([]);
  const [canEdit, setCanEdit] = useState(process.env.NODE_ENV !== "production");
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<CustomCompetition | null>(null);
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const openDetails = (item: CustomCompetition, photoIdx = 0) => {
    setSelectedItem(item);
    setActivePhotoIndex(photoIdx);
  };

  const getPhotos = (item: CustomCompetition): string[] => {
    if (item.images && item.images.length > 0) return item.images;
    if (item.image) return [item.image];
    return [];
  };

  // Form states
  const [title, setTitle] = useState("");
  const [organizer, setOrganizer] = useState("");
  const [date, setDate] = useState("");
  const [award, setAward] = useState("");
  const [role, setRole] = useState("");
  const [description, setDescription] = useState("");
  const [tagsInput, setTagsInput] = useState("");
  const [imagePreview, setImagePreview] = useState<string | undefined>(undefined);
  const [imageError, setImageError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Trong bản deploy production, nút "+ Thêm cuộc thi" tự ẩn với nhà tuyển dụng.
    // Chủ portfolio vẫn có thể mở bằng cách thêm ?edit=1 vào URL (VD: yoursite.vercel.app/?edit=1).
    const params = new URLSearchParams(window.location.search);
    if (params.get("edit") === "1") {
      setCanEdit(true);
    }

    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as CustomCompetition[];
        if (Array.isArray(parsed)) {
          setCustomItems(parsed);
        }
      }
    } catch {
      // ignore
    }
  }, []);

  const saveCustomItems = (next: CustomCompetition[]) => {
    setCustomItems(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      setImageError(
        locale === "vi"
          ? "Bộ nhớ trình duyệt đã đầy. Hãy chọn ảnh nhỏ hơn hoặc xóa bớt mục cũ."
          : "Browser storage is full. Please use a smaller image or remove older items."
      );
    }
  };

  const handleFileChange = async (file: File | undefined) => {
    if (!file) return;
    setImageError(null);
    if (!file.type.startsWith("image/")) {
      setImageError(
        locale === "vi"
          ? "Vui lòng chọn file hình ảnh (JPG, PNG, WebP...)."
          : "Please select an image file (JPG, PNG, WebP...)."
      );
      return;
    }
    try {
      const compressed = await compressImage(file);
      setImagePreview(compressed);
    } catch {
      setImageError(
        locale === "vi"
          ? "Không thể xử lý ảnh này. Vui lòng thử ảnh khác."
          : "Could not process this image. Please try another file."
      );
    }
  };

  const resetForm = () => {
    setTitle("");
    setOrganizer("");
    setDate("");
    setAward("");
    setRole("");
    setDescription("");
    setTagsInput("");
    setImagePreview(undefined);
    setImageError(null);
  };

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanTitle = title.trim();
    const cleanOrg = organizer.trim() || "Cuộc thi / Sự kiện";
    const cleanAward = award.trim() || "Tham gia";
    const cleanRole = role.trim() || "Backend Developer";
    const cleanDesc = description.trim();

    const newItem: CustomCompetition = {
      id: `custom-${Date.now()}`,
      title: { vi: cleanTitle, en: cleanTitle },
      organizer: { vi: cleanOrg, en: cleanOrg },
      date: date.trim() || "2026",
      award: { vi: cleanAward, en: cleanAward },
      role: { vi: cleanRole, en: cleanRole },
      description: { vi: cleanDesc, en: cleanDesc },
      image: imagePreview,
      tags: tagsInput
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
      isCustom: true,
    };

    saveCustomItems([newItem, ...customItems]);
    resetForm();
    setIsAddOpen(false);
  };

  const handleDeleteCustom = (id: string) => {
    const next = customItems.filter((item) => item.id !== id);
    saveCustomItems(next);
    if (selectedItem?.id === id) setSelectedItem(null);
  };

  const handleCopySnippet = async (item: CustomCompetition) => {
    const slug = item.title.vi
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

    const snippet = `{
  id: "${slug || item.id}",
  title: {
    vi: ${JSON.stringify(item.title.vi)},
    en: ${JSON.stringify(item.title.en)},
  },
  organizer: {
    vi: ${JSON.stringify(item.organizer.vi)},
    en: ${JSON.stringify(item.organizer.en)},
  },
  date: ${JSON.stringify(item.date)},
  award: {
    vi: ${JSON.stringify(item.award?.vi ?? "")},
    en: ${JSON.stringify(item.award?.en ?? "")},
  },
  role: {
    vi: ${JSON.stringify(item.role?.vi ?? "")},
    en: ${JSON.stringify(item.role?.en ?? "")},
  },
  description: {
    vi: ${JSON.stringify(item.description.vi)},
    en: ${JSON.stringify(item.description.en)},
  },
  image: "/competitions/${slug || "anh-cuoc-thi"}.jpg",
  tags: ${JSON.stringify(item.tags ?? [])},
},`;

    try {
      await navigator.clipboard.writeText(snippet);
      setCopiedId(item.id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // ignore
    }
  };

  const allCompetitions: CustomCompetition[] = [
    ...customItems,
    ...portfolioData.competitions,
  ];

  return (
    <section
      id="cuoc-thi"
      className="scroll-mt-24 border-t border-zinc-200/80 py-20 dark:border-zinc-800/80"
    >
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
            {locale === "vi" ? "04 / Cuộc thi & Hoạt động" : "04 / Competitions & Events"}
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-50">
            {locale === "vi" ? "Cuộc thi đã tham gia" : "Competitions Participated"}
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            {locale === "vi"
              ? "Những cuộc thi học thuật, lập trình và hoạt động công nghệ đã tham gia cùng hình ảnh và trải nghiệm thực tế."
              : "Academic contests, hackathons, and tech competitions participated in, with photos and key takeaways."}
          </p>
        </div>

        {canEdit && (
          <button
            type="button"
            onClick={() => setIsAddOpen(true)}
            className="inline-flex w-fit items-center gap-2 rounded-xl bg-zinc-900 px-4 py-2.5 text-xs font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
          >
            <Plus className="h-4 w-4" />
            {locale === "vi" ? "Thêm cuộc thi & ảnh" : "Add Competition & Photo"}
          </button>
        )}
      </div>

      {/* Cards Grid */}
      {allCompetitions.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-zinc-300 bg-white/60 p-8 text-center dark:border-zinc-800 dark:bg-zinc-900/30">
          <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
            {locale === "vi"
              ? "Chưa có cuộc thi nào được thêm."
              : "No competitions added yet."}
          </p>
          {canEdit && (
            <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
              {locale === "vi"
                ? "Bấm \"+ Thêm cuộc thi & ảnh\" ở góc phải để thêm cuộc thi và ảnh của bạn."
                : "Click \"+ Add Competition & Photo\" above to add your competitions."}
            </p>
          )}
        </div>
      ) : (
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {allCompetitions.map((item) => {
          const photos = getPhotos(item);
          const coverPhoto = photos[0];
          return (
          <article
            key={item.id}
            className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-200/90 bg-white transition-all duration-200 hover:border-zinc-300 hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:border-zinc-800 dark:bg-zinc-900/50 dark:hover:border-zinc-700"
          >
            {/* Cover Photo Area */}
            <button
              type="button"
              onClick={() => openDetails(item, 0)}
              className="relative aspect-[16/10] w-full overflow-hidden border-b border-zinc-100 bg-zinc-100 text-left dark:border-zinc-800 dark:bg-zinc-900"
            >
              {coverPhoto ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={coverPhoto}
                  alt={t(item.title)}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-zinc-100 via-zinc-50 to-zinc-200/70 p-6 text-center dark:from-zinc-900 dark:via-zinc-900 dark:to-zinc-800/80">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-500 shadow-xs dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-400">
                    <Trophy className="h-5 w-5" />
                  </div>
                  <p className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                    {locale === "vi"
                      ? "Đặt ảnh vào public/competitions/ hoặc dùng nút Thêm khi chạy local"
                      : "Place photo in public/competitions/ or use Add in local dev mode"}
                  </p>
                </div>
              )}

              {item.award && (
                <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-zinc-200/80 bg-white/95 px-3 py-1 text-[11px] font-medium text-zinc-900 shadow-xs backdrop-blur-sm dark:border-zinc-700 dark:bg-zinc-900/90 dark:text-zinc-100">
                  <Trophy className="h-3 w-3 text-amber-500" />
                  {t(item.award)}
                </span>
              )}

              {photos.length > 1 && (
                <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-full bg-zinc-950/75 px-2.5 py-1 font-mono text-[11px] font-medium text-white backdrop-blur-xs">
                  <Images className="h-3 w-3" />
                  {photos.length} {locale === "vi" ? "ảnh" : "photos"}
                </span>
              )}
            </button>

            {/* Thumbnail Strip when multiple photos */}
            {photos.length > 1 && (
              <div className="grid grid-cols-4 gap-1.5 border-b border-zinc-100 bg-zinc-50/70 p-2 dark:border-zinc-800 dark:bg-zinc-950/50">
                {photos.slice(0, 4).map((photoUrl, idx) => (
                  <button
                    key={photoUrl}
                    type="button"
                    onClick={() => openDetails(item, idx)}
                    className="relative aspect-[16/10] overflow-hidden rounded-lg border border-zinc-200/80 transition-opacity hover:opacity-85 dark:border-zinc-800"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={photoUrl}
                      alt={`${t(item.title)} ${idx + 1}`}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}

            {/* Content */}
            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                  <span className="truncate font-medium">{t(item.organizer)}</span>
                  {item.date && (
                    <span className="inline-flex shrink-0 items-center gap-1 font-mono">
                      <Calendar className="h-3 w-3" />
                      {item.date}
                    </span>
                  )}
                </div>

                <h3 className="mt-2.5 text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
                  <button
                    type="button"
                    onClick={() => openDetails(item, 0)}
                    className="text-left transition-colors hover:text-zinc-600 dark:hover:text-zinc-300"
                  >
                    {t(item.title)}
                  </button>
                </h3>

                {item.role && (
                  <p className="mt-1 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    {locale === "vi" ? "Vai trò: " : "Role: "}
                    {t(item.role)}
                  </p>
                )}

                <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                  {t(item.description)}
                </p>
              </div>

              <div className="mt-5 border-t border-zinc-100 pt-4 dark:border-zinc-800/80">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {(item.tags ?? []).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-zinc-100 px-2 py-0.5 font-mono text-[11px] text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => openDetails(item, 0)}
                      className="text-xs font-medium text-zinc-700 underline-offset-4 hover:underline dark:text-zinc-300"
                    >
                      {locale === "vi" ? "Xem chi tiết" : "Details"}
                    </button>

                    {canEdit && item.isCustom && (
                      <>
                        <button
                          type="button"
                          onClick={() => handleCopySnippet(item)}
                          title="Copy snippet for src/data/portfolio.ts"
                          className="inline-flex items-center gap-1 rounded-md border border-zinc-200 px-2 py-1 text-[11px] font-medium text-zinc-600 transition-colors hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
                        >
                          {copiedId === item.id ? (
                            <>
                              <Check className="h-3 w-3 text-emerald-500" />
                              {locale === "vi" ? "Đã chép" : "Copied"}
                            </>
                          ) : (
                            <>
                              <Code2 className="h-3 w-3" />
                              Copy code
                            </>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteCustom(item.id)}
                          aria-label="Delete"
                          className="rounded-md p-1 text-zinc-400 transition-colors hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/40 dark:hover:text-red-400"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </article>
          );
        })}
      </div>
      )}

      {/* ================= ADD COMPETITION MODAL ================= */}
      {isAddOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
        >
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-zinc-200 bg-white p-6 shadow-2xl dark:border-zinc-800 dark:bg-zinc-950">
            <div className="flex items-center justify-between gap-4 border-b border-zinc-100 pb-4 dark:border-zinc-800">
              <div>
                <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                  {locale === "vi" ? "Thêm cuộc thi đã tham gia" : "Add Competition"}
                </h3>
                <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                  {locale === "vi"
                    ? "Tải ảnh từ máy để xem trước và xuất code dán vào portfolio.ts."
                    : "Upload a photo to preview and copy the snippet into portfolio.ts."}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsAddOpen(false)}
                aria-label="Close"
                className="rounded-lg p-1.5 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleAddSubmit} className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                  {locale === "vi" ? "Ảnh kỷ niệm / Giấy chứng nhận" : "Photo / Certificate"}
                </label>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleFileChange(e.target.files?.[0])}
                  className="hidden"
                />

                {imagePreview ? (
                  <div className="relative mt-2 overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={imagePreview}
                      alt="Preview"
                      className="max-h-56 w-full object-cover"
                    />
                    <div className="absolute top-2 right-2 flex gap-1.5">
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="rounded-lg bg-zinc-900/80 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-xs hover:bg-zinc-900"
                      >
                        {locale === "vi" ? "Đổi ảnh" : "Change"}
                      </button>
                      <button
                        type="button"
                        onClick={() => setImagePreview(undefined)}
                        className="rounded-lg bg-zinc-900/80 p-1.5 text-white backdrop-blur-xs hover:bg-red-600"
                        aria-label="Remove image"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                      e.preventDefault();
                      handleFileChange(e.dataTransfer.files?.[0]);
                    }}
                    className="mt-2 flex w-full flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-zinc-300 bg-zinc-50/70 px-4 py-8 text-center transition-colors hover:border-zinc-400 hover:bg-zinc-100/70 dark:border-zinc-700 dark:bg-zinc-900/50 dark:hover:border-zinc-600"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-600 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                      <ImagePlus className="h-5 w-5" />
                    </div>
                    <div className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
                      {locale === "vi"
                        ? "Bấm để chọn ảnh hoặc kéo thả vào đây"
                        : "Click to select or drag & drop an image"}
                    </div>
                  </button>
                )}

                {imageError && (
                  <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">{imageError}</p>
                )}
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                    {locale === "vi" ? "Tên cuộc thi *" : "Competition Name *"}
                  </label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="VD: Hackathon Sinh viên Đà Nẵng 2025"
                    className="mt-1 w-full rounded-lg border border-zinc-200 bg-zinc-50/50 px-3 py-2 text-sm text-zinc-900 outline-none focus:border-zinc-400 focus:bg-white dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                    {locale === "vi" ? "Đơn vị tổ chức" : "Organizer"}
                  </label>
                  <input
                    type="text"
                    value={organizer}
                    onChange={(e) => setOrganizer(e.target.value)}
                    placeholder="VD: Đại học Đông Á"
                    className="mt-1 w-full rounded-lg border border-zinc-200 bg-zinc-50/50 px-3 py-2 text-sm text-zinc-900 outline-none focus:border-zinc-400 focus:bg-white dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                    {locale === "vi" ? "Thời gian" : "Date"}
                  </label>
                  <input
                    type="text"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    placeholder="VD: 11/2025"
                    className="mt-1 w-full rounded-lg border border-zinc-200 bg-zinc-50/50 px-3 py-2 text-sm text-zinc-900 outline-none focus:border-zinc-400 focus:bg-white dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                    {locale === "vi" ? "Kết quả / Giải thưởng" : "Award / Result"}
                  </label>
                  <input
                    type="text"
                    value={award}
                    onChange={(e) => setAward(e.target.value)}
                    placeholder="VD: Top 10 / Tham gia"
                    className="mt-1 w-full rounded-lg border border-zinc-200 bg-zinc-50/50 px-3 py-2 text-sm text-zinc-900 outline-none focus:border-zinc-400 focus:bg-white dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                    {locale === "vi" ? "Vai trò của bạn" : "Your Role"}
                  </label>
                  <input
                    type="text"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    placeholder="VD: Backend Developer"
                    className="mt-1 w-full rounded-lg border border-zinc-200 bg-zinc-50/50 px-3 py-2 text-sm text-zinc-900 outline-none focus:border-zinc-400 focus:bg-white dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                    {locale === "vi" ? "Nội dung / Trải nghiệm *" : "Description *"}
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Mô tả bài toán, phần bạn phụ trách và bài học rút ra..."
                    className="mt-1 w-full resize-none rounded-lg border border-zinc-200 bg-zinc-50/50 px-3 py-2 text-sm text-zinc-900 outline-none focus:border-zinc-400 focus:bg-white dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                    {locale === "vi" ? "Thẻ gắn (cách nhau bằng dấu phẩy)" : "Tags (comma-separated)"}
                  </label>
                  <input
                    type="text"
                    value={tagsInput}
                    onChange={(e) => setTagsInput(e.target.value)}
                    placeholder="VD: Java, Spring Boot, Hackathon"
                    className="mt-1 w-full rounded-lg border border-zinc-200 bg-zinc-50/50 px-3 py-2 text-sm text-zinc-900 outline-none focus:border-zinc-400 focus:bg-white dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
                  />
                </div>
              </div>

              <div className="rounded-lg bg-zinc-50 px-3.5 py-2.5 text-[11px] leading-relaxed text-zinc-500 dark:bg-zinc-900 dark:text-zinc-400">
                {locale === "vi"
                  ? "Khi deploy lên Vercel, nút Thêm sẽ tự ẩn với nhà tuyển dụng. Để lưu vĩnh viễn, bấm Copy code rồi dán vào src/data/portfolio.ts và bỏ ảnh vào public/competitions/."
                  : "In production on Vercel, the Add button is automatically hidden from recruiters. To persist permanently, click Copy code, paste into src/data/portfolio.ts, and add the photo under public/competitions/."}
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddOpen(false)}
                  className="rounded-lg border border-zinc-200 px-4 py-2 text-xs font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-900"
                >
                  {locale === "vi" ? "Hủy" : "Cancel"}
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-4 py-2 text-xs font-medium text-white hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
                >
                  <Upload className="h-3.5 w-3.5" />
                  {locale === "vi" ? "Lưu cuộc thi" : "Save"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ================= DETAIL LIGHTBOX MODAL ================= */}
      {selectedItem && (() => {
        const modalPhotos = getPhotos(selectedItem);
        const currentPhoto = modalPhotos[activePhotoIndex] ?? modalPhotos[0];
        return (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/75 p-4 backdrop-blur-xs"
          onClick={() => setSelectedItem(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-950"
            onClick={(e) => e.stopPropagation()}
          >
            {currentPhoto && (
              <div className="relative bg-zinc-950">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={currentPhoto}
                  alt={t(selectedItem.title)}
                  className="max-h-[460px] w-full object-contain"
                />

                {modalPhotos.length > 1 && (
                  <>
                    <button
                      type="button"
                      aria-label="Previous photo"
                      onClick={() =>
                        setActivePhotoIndex(
                          (activePhotoIndex - 1 + modalPhotos.length) % modalPhotos.length
                        )
                      }
                      className="absolute top-1/2 left-3 -translate-y-1/2 rounded-full bg-zinc-950/70 p-2 text-white backdrop-blur-xs transition-colors hover:bg-zinc-900"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next photo"
                      onClick={() =>
                        setActivePhotoIndex((activePhotoIndex + 1) % modalPhotos.length)
                      }
                      className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full bg-zinc-950/70 p-2 text-white backdrop-blur-xs transition-colors hover:bg-zinc-900"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                    <div className="flex items-center justify-center gap-2 bg-zinc-900/90 px-4 py-2.5">
                      {modalPhotos.map((url, idx) => (
                        <button
                          key={url}
                          type="button"
                          onClick={() => setActivePhotoIndex(idx)}
                          className={`h-12 w-16 overflow-hidden rounded-md border-2 transition-all ${
                            idx === activePhotoIndex
                              ? "border-white opacity-100"
                              : "border-transparent opacity-55 hover:opacity-90"
                          }`}
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={url}
                            alt={`${t(selectedItem.title)} ${idx + 1}`}
                            className="h-full w-full object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>
            )}

            <div className="p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  {selectedItem.award && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-medium text-zinc-800 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200">
                      <Trophy className="h-3.5 w-3.5 text-amber-500" />
                      {t(selectedItem.award)}
                    </span>
                  )}
                  <h3 className="mt-3 text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
                    {t(selectedItem.title)}
                  </h3>
                  <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                    {t(selectedItem.organizer)}
                    {selectedItem.date ? ` · ${selectedItem.date}` : ""}
                    {selectedItem.role
                      ? ` · ${locale === "vi" ? "Vai trò: " : "Role: "}${t(selectedItem.role)}`
                      : ""}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedItem(null)}
                  aria-label="Close"
                  className="rounded-lg p-1.5 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                {t(selectedItem.description)}
              </p>

              {(selectedItem.tags ?? []).length > 0 && (
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {selectedItem.tags?.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-zinc-100 px-2.5 py-1 font-mono text-xs text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
        );
      })()}
    </section>
  );
}
