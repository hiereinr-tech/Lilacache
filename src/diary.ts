import { createClient } from "@supabase/supabase-js";
import {
    CUTOUT_LETTER_MAP,
    DECOR_CARDS,
    DESIGNED_NOTES,
    EMOJI_STICKERS,
    PHOTO_FRAMES,
    SCRAPBOOK_STICKERS,
    TORN_PAPER_SCRAPS,
    type StickerAsset
} from "./scrapbookAssets";

declare const Quill: any;

const SUPABASE_URL = "https://ggkknmndpdndkaxzddiw.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_AA7KikzjqGlaw3y1UZgvcA_FKk0vzCz";
const MEDIA_BUCKET = "lilacache-media";

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

interface CoverMeta {
    title: string;
    subtitle: string;
    style: string;
    sticker: string;
    showPlaque?: boolean;
    items?: ScrapItem[];
    doodleDataUrl?: string;
}

interface TodoTask {
    text: string;
    done: boolean;
}

interface ScrapItem {
    id?: string;
    type:
        | "sticker"
        | "img-sticker"
        | "paper-scrap"
        | "cutout-word"
        | "note"
        | "decor-card"
        | "lined-card"
        | "todo-card"
        | "calendar-card"
        | "cutout";
    x: number;
    y: number;
    rotate: number;
    scale: number;
    zIndex?: number;
    value?: string;
    src?: string;
    width?: number;
    text?: string;
    variants?: number[];
    noteStyle?: string;
    cardPresetId?: string;
    cardFields?: Record<string, string>;
    photoSrc?: string;
    frameId?: string;
    photos?: string[];
    cardTitle?: string;
    tasks?: TodoTask[];
    calYear?: number;
    calMonth?: number;
    calMarked?: number[];
    caption?: string;
    decor?: string;
}

interface ScrapPage {
    id: string;
    label: string;
    paper: string;
    items: ScrapItem[];
    doodleDataUrl: string;
}

interface ScrapMeta {
    heading: string;
    paper: string;
    items: ScrapItem[];
    doodleDataUrl: string;
    pages?: ScrapPage[];
    activePageIndex?: number;
}

interface DiaryEntryRecord {
    content: string;
    mood: string;
    updated_at: string;
}

type DoodleBrushTool = "pen" | "marker" | "highlighter" | "crayon" | "chalk" | "glow";
type DoodleTool = DoodleBrushTool | "eraser";

const NOTE_STYLES = DESIGNED_NOTES.map((n) => n.id);
const POLAROID_DECORS = ["tape", "ribbon", "clip", "none"];
const PHOTO_FRAME_IDS = PHOTO_FRAMES.map((f) => f.id);

export function initLilacacheApp() {
    const lockScreen = document.getElementById("lock-screen")!;
    const appContainer = document.getElementById("app")!;
    const archivesSection = document.getElementById("archives-section")!;
    const userEmailBadge = document.getElementById("user-email-badge")!;

    const tabLogin = document.getElementById("tab-login")!;
    const tabSignup = document.getElementById("tab-signup")!;
    const authSubtitle = document.getElementById("auth-subtitle")!;
    const authForm = document.getElementById("auth-form") as HTMLFormElement;
    const authEmail = document.getElementById("auth-email") as HTMLInputElement;
    const authPassword = document.getElementById("auth-password") as HTMLInputElement;
    const authSubmitBtn = document.getElementById("auth-submit-btn") as HTMLButtonElement;
    const lockError = document.getElementById("lock-error")!;
    const logoutButton = document.getElementById("logout-button")!;

    // Cover customizer & compact bar elements
    const compactCoverTitleLabel = document.getElementById("compact-cover-title-label")!;
    const previewCoverDate = document.getElementById("preview-cover-date")!;
    const coverTitleInput = document.getElementById("cover-title-input") as HTMLInputElement;
    const coverSubInput = document.getElementById("cover-sub-input") as HTMLInputElement;
    const coverStyleSelect = document.getElementById("cover-style-select") as HTMLSelectElement;
    const coverStickerSelect = document.getElementById("cover-sticker-select") as HTMLSelectElement;
    const coverShowPlaqueCheckbox = document.getElementById("cover-show-plaque-checkbox") as HTMLInputElement;

    // Big Scrapbook Studio elements
    const scrapbookModal = document.getElementById("scrapbook-modal")!;
    const scrapbookDateLabel = document.getElementById("scrapbook-date-label")!;
    const scrapbookSaveStatus = document.getElementById("scrapbook-save-status")!;
    const scrapbookPageTabsEl = document.getElementById("scrapbook-page-tabs")!;
    const addScrapbookPageBtn = document.getElementById("add-scrapbook-page-btn") as HTMLButtonElement;
    const removeScrapbookPageBtn = document.getElementById("remove-scrapbook-page-btn") as HTMLButtonElement;
    const pageLayoutGroup = document.getElementById("page-layout-group")!;
    const pageStoryPanel = document.getElementById("page-story-panel")!;
    const coverSettingsPanel = document.getElementById("cover-settings-panel")!;
    const scrapbookBookWrap = document.getElementById("scrapbook-book-wrap")!;
    const coverPlaqueOverlay = document.getElementById("cover-plaque-overlay")!;
    const studioCoverDate = document.getElementById("studio-cover-date")!;
    const studioCoverSticker = document.getElementById("studio-cover-sticker")!;
    const studioCoverTitle = document.getElementById("studio-cover-title")!;
    const studioCoverSub = document.getElementById("studio-cover-sub")!;
    const scrapbookHeadingInput = document.getElementById("scrapbook-heading-input") as HTMLInputElement;
    const scrapbookPaperSelect = document.getElementById("scrapbook-paper-select") as HTMLSelectElement;
    const scrapbookSpread = document.getElementById("scrapbook-spread")!;
    const scrapbookItemsLayer = document.getElementById("scrapbook-items-layer")!;
    const bookFlipLeaf = document.getElementById("book-flip-leaf")!;
    const doodleCanvas = document.getElementById("scrapbook-doodle-canvas") as HTMLCanvasElement;
    const doodleToolSelect = document.getElementById("doodle-tool-select") as HTMLSelectElement;
    const doodleEraserBtn = document.getElementById("doodle-eraser-btn") as HTMLButtonElement;
    const doodleSizeInput = document.getElementById("doodle-size-input") as HTMLInputElement;
    const doodleSizeLabel = document.getElementById("doodle-size-label");
    const doodleColorInput = document.getElementById("doodle-color-input") as HTMLInputElement;
    const scrapbookUndoBtn = document.getElementById("scrapbook-undo-btn") as HTMLButtonElement;
    const scrapbookRedoBtn = document.getElementById("scrapbook-redo-btn") as HTMLButtonElement;
    const toggleDoodleBtn = document.getElementById("toggle-doodle-btn")!;
    const clearDoodleBtn = document.getElementById("clear-doodle-btn")!;
    const clearSpreadItemsBtn = document.getElementById("clear-spread-items-btn")!;
    const addCutoutTextBtn = document.getElementById("add-cutout-text-btn")!;
    const addLinedCardBtn = document.getElementById("add-lined-card-btn")!;
    const addTodoCardBtn = document.getElementById("add-todo-card-btn")!;
    const addCalendarCardBtn = document.getElementById("add-calendar-card-btn")!;
    const photoCutoutInput = document.getElementById("scrapbook-photo-cutout-input") as HTMLInputElement;
    const addArchivePhotoBtn = document.getElementById("add-archive-photo-btn")!;
    const archivePickerModal = document.getElementById("archive-picker-modal")!;
    const closeArchivePickerBtn = document.getElementById("close-archive-picker-btn")!;
    const archivePickerGrid = document.getElementById("archive-picker-grid")!;
    const pickerDevicePhotoInput = document.getElementById("picker-device-photo-input") as HTMLInputElement;
    let activePhotoPickCallback: ((url: string) => void) | null = null;
    let openPhotoPickerModalFn: ((onPick: (url: string) => void) => void) | null = null;
    function openPhotoPickerModal(onPick: (url: string) => void) {
        if (openPhotoPickerModalFn) openPhotoPickerModalFn(onPick);
    }
    const cutoutWordInput = document.getElementById("cutout-word-input") as HTMLInputElement;
    const addCutoutWordBtn = document.getElementById("add-cutout-word-btn")!;

    let authMode: "login" | "signup" = "login";
    let currentUser: any = null;
    let entries: Record<string, DiaryEntryRecord> = {};
    let archivePhotoUrls: string[] = [];
    let currentDateKey = formatDateKey(new Date());
    let calendarViewDate = new Date();
    let selectedMood = "happy";
    let appInitialized = false;
    let loadSavedMusicFn: (() => Promise<void>) | null = null;
    let resetMusicPlayerFn: (() => void) | null = null;

    let currentCoverMeta: CoverMeta = {
        title: "My Day",
        subtitle: "Little moments & memories",
        style: "cover-minimal-pink",
        sticker: "🎀",
        showPlaque: true,
        items: [],
        doodleDataUrl: ""
    };

    let currentScrapMeta: ScrapMeta = {
        heading: "",
        paper: "paper-grid",
        items: [],
        doodleDataUrl: "",
        pages: [{ id: "p1", label: "Page 1", paper: "paper-grid", items: [], doodleDataUrl: "" }],
        activePageIndex: 0
    };

    interface StudioSnapshot {
        editorMode: "cover" | "page";
        cover: CoverMeta;
        scrap: ScrapMeta;
    }

    const MAX_UNDO_HISTORY = 40;
    let undoStack: StudioSnapshot[] = [];
    let redoStack: StudioSnapshot[] = [];
    let isApplyingHistory = false;
    let preDoodleSnapshot: StudioSnapshot | null = null;
    let preFocusEditSnapshot: StudioSnapshot | null = null;

    let editorMode: "cover" | "page" = "page";
    let activeScrapItemEl: HTMLElement | null = null;
    let isDoodleMode = false;
    let isDrawing = false;
    let activeDoodleTool: DoodleTool = "pen";
    let lastDoodleBrush: DoodleBrushTool = "pen";
    let currentStrokePoints: { x: number; y: number }[] = [];
    let currentStrokeSeed = 1;
    let bookFlipCleanupTimer: ReturnType<typeof setTimeout> | null = null;
    let rotateHudEl: HTMLDivElement | null = null;
    let nextZIndex = 10;
    const doodleCtx = doodleCanvas.getContext("2d")!;
    const strokeBaseCanvas = document.createElement("canvas");
    const strokeBaseCtx = strokeBaseCanvas.getContext("2d")!;

    const quill = new Quill("#editor-container", {
        theme: "snow",
        placeholder: "Write your thoughts for today..."
    });

    const scrapbookQuill = new Quill("#scrapbook-quill-container", {
        theme: "snow",
        placeholder: "Write your full journal story here..."
    });

    // --- POPULATE STICKER, TORN PAPER & LETTER TRAYS ---
    function initScrapbookTrays() {
        const imgTray = document.getElementById("image-sticker-tray")!;
        const emojiTray = document.getElementById("sticker-tray")!;
        const paperTray = document.getElementById("torn-paper-tray")!;
        const letterTray = document.getElementById("letter-picker-tray")!;

        imgTray.innerHTML = "";
        SCRAPBOOK_STICKERS.forEach((asset) => {
            imgTray.appendChild(makeAssetButton(asset, "img-sticker"));
        });

        emojiTray.innerHTML = "";
        EMOJI_STICKERS.forEach((emoji) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "sticker-preset";
            btn.dataset.sticker = emoji;
            btn.textContent = emoji;
            btn.addEventListener("click", () => {
                pushUndoSnapshot(captureStudioSnapshot());
                setDoodleMode(false);
                createScrapItemElement({
                    type: "sticker",
                    value: emoji,
                    x: 90 + Math.random() * 180,
                    y: 90 + Math.random() * 140,
                    rotate: Math.round((Math.random() - 0.5) * 20),
                    scale: 1,
                    zIndex: nextZIndex++
                });
            });
            emojiTray.appendChild(btn);
        });

        paperTray.innerHTML = "";
        TORN_PAPER_SCRAPS.forEach((asset) => {
            paperTray.appendChild(makeAssetButton(asset, "paper-scrap"));
        });

        // Designed Sticky Notes & ID Cards tray
        const designedNoteTray = document.getElementById("designed-note-tray");
        if (designedNoteTray) {
            designedNoteTray.innerHTML = "";
            DESIGNED_NOTES.filter((n) => n.thumbSrc).forEach((preset) => {
                const btn = document.createElement("button");
                btn.type = "button";
                btn.className = "img-sticker-btn";
                btn.title = `Add ${preset.label} Note`;
                btn.innerHTML = `<img src="${preset.thumbSrc}" alt="${escapeHtml(preset.label)}"><span>${escapeHtml(preset.label)}</span>`;
                btn.addEventListener("click", () => {
                    pushUndoSnapshot(captureStudioSnapshot());
                    setDoodleMode(false);
                    createScrapItemElement({
                        type: "note",
                        noteStyle: preset.id,
                        text: "Write a cute note...",
                        x: 110 + Math.random() * 170,
                        y: 70 + Math.random() * 130,
                        rotate: Math.round((Math.random() - 0.5) * 8),
                        scale: 1,
                        zIndex: nextZIndex++
                    });
                });
                designedNoteTray.appendChild(btn);
            });

            DECOR_CARDS.forEach((cardPreset) => {
                const btn = document.createElement("button");
                btn.type = "button";
                btn.className = "img-sticker-btn";
                btn.title = `Add editable ${cardPreset.label}`;
                btn.innerHTML = `<img src="${cardPreset.src}" alt="${escapeHtml(cardPreset.label)}"><span>${escapeHtml(cardPreset.label)}</span>`;
                btn.addEventListener("click", () => {
                    pushUndoSnapshot(captureStudioSnapshot());
                    setDoodleMode(false);
                    createScrapItemElement({
                        type: "decor-card",
                        cardPresetId: cardPreset.id,
                        cardFields: {},
                        photoSrc: "",
                        x: 100 + Math.random() * 150,
                        y: 70 + Math.random() * 130,
                        rotate: Math.round((Math.random() - 0.5) * 6),
                        scale: 1,
                        zIndex: nextZIndex++
                    });
                });
                designedNoteTray.appendChild(btn);
            });
        }

        // Photo Frames tray
        const photoFrameTray = document.getElementById("photo-frame-tray");
        if (photoFrameTray) {
            photoFrameTray.innerHTML = "";
            PHOTO_FRAMES.filter((f) => f.src).forEach((frame) => {
                const btn = document.createElement("button");
                btn.type = "button";
                btn.className = "img-sticker-btn";
                btn.title = `Add ${frame.label} Frame`;
                btn.innerHTML = `<img src="${frame.src}" alt="${escapeHtml(frame.label)}"><span>${escapeHtml(frame.label)}</span>`;
                btn.addEventListener("click", () => {
                    pushUndoSnapshot(captureStudioSnapshot());
                    setDoodleMode(false);
                    createScrapItemElement({
                        type: "cutout",
                        frameId: frame.id,
                        photos: [],
                        src: "",
                        caption: "",
                        decor: "none",
                        x: 150 + Math.random() * 160,
                        y: 65 + Math.random() * 120,
                        rotate: Math.round((Math.random() - 0.5) * 10),
                        scale: 1,
                        zIndex: nextZIndex++
                    });
                });
                photoFrameTray.appendChild(btn);
            });
        }

        letterTray.innerHTML = "";
        Object.keys(CUTOUT_LETTER_MAP).forEach((ch) => {
            const variants = CUTOUT_LETTER_MAP[ch];
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "letter-tray-btn";
            btn.title = `Add cutout letter ${ch}`;
            const img = document.createElement("img");
            img.src = variants[0];
            img.alt = ch;
            btn.appendChild(img);
            btn.addEventListener("click", () => {
                pushUndoSnapshot(captureStudioSnapshot());
                setDoodleMode(false);
                createScrapItemElement({
                    type: "cutout-word",
                    text: ch,
                    variants: [0],
                    x: 120 + Math.random() * 160,
                    y: 90 + Math.random() * 140,
                    rotate: Math.round((Math.random() - 0.5) * 12),
                    scale: 1,
                    zIndex: nextZIndex++
                });
            });
            letterTray.appendChild(btn);
        });

        // Toolbox tabs switching
        document.querySelectorAll(".toolbox-tab").forEach((tabBtn) => {
            tabBtn.addEventListener("click", () => {
                const target = (tabBtn as HTMLElement).dataset.tab;
                document.querySelectorAll(".toolbox-tab").forEach((t) => t.classList.remove("active"));
                tabBtn.classList.add("active");
                document.querySelectorAll(".subbar-panel").forEach((panel) => {
                    panel.classList.toggle("active", (panel as HTMLElement).dataset.panel === target);
                });
            });
        });
    }

    function makeAssetButton(asset: StickerAsset, itemType: "img-sticker" | "paper-scrap") {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "img-sticker-btn";
        btn.title = `Add ${asset.label}`;
        btn.innerHTML = `<img src="${asset.src}" alt="${escapeHtml(asset.label)}"><span>${escapeHtml(asset.label)}</span>`;
        btn.addEventListener("click", () => {
            pushUndoSnapshot(captureStudioSnapshot());
            setDoodleMode(false);
            const isPaper = itemType === "paper-scrap";
            createScrapItemElement({
                type: itemType,
                src: asset.src,
                width: asset.defaultWidth,
                x: (isPaper ? 40 : 120) + Math.random() * 180,
                y: (isPaper ? 40 : 90) + Math.random() * 140,
                rotate: Math.round((Math.random() - 0.5) * (isPaper ? 8 : 18)),
                scale: 1,
                zIndex: isPaper ? 2 : nextZIndex++
            });
        });
        return btn;
    }

    function makeDefaultPages(paper = "paper-grid", items: ScrapItem[] = [], doodleDataUrl = ""): ScrapPage[] {
        return [
            {
                id: "p1",
                label: "Page 1",
                paper,
                items,
                doodleDataUrl
            }
        ];
    }

    function ensureScrapPages(): ScrapPage[] {
        if (!currentScrapMeta.pages || currentScrapMeta.pages.length === 0) {
            currentScrapMeta.pages = makeDefaultPages(
                currentScrapMeta.paper || "paper-grid",
                currentScrapMeta.items || [],
                currentScrapMeta.doodleDataUrl || ""
            );
            currentScrapMeta.activePageIndex = 0;
        }
        const maxIdx = currentScrapMeta.pages.length - 1;
        const curIdx = currentScrapMeta.activePageIndex ?? 0;
        currentScrapMeta.activePageIndex = Math.max(0, Math.min(maxIdx, curIdx));
        return currentScrapMeta.pages;
    }

    // --- PACK / UNPACK SCRAPBOOK DATA INSIDE HTML ---
    function packContent(htmlContent: string, coverMeta: CoverMeta, scrapMeta: ScrapMeta) {
        const pages =
            scrapMeta.pages && scrapMeta.pages.length > 0
                ? scrapMeta.pages
                : makeDefaultPages(scrapMeta.paper || "paper-grid", scrapMeta.items || [], scrapMeta.doodleDataUrl || "");
        const normalizedScrap: ScrapMeta = {
            ...scrapMeta,
            paper: pages[0].paper,
            items: pages[0].items,
            doodleDataUrl: pages[0].doodleDataUrl,
            pages,
            activePageIndex: scrapMeta.activePageIndex ?? 0
        };
        const payload = JSON.stringify({
            v: 3,
            cover: coverMeta,
            scrap: normalizedScrap
        });
        const encoded = btoa(unescape(encodeURIComponent(payload)));
        return `${htmlContent}<!--LILACACHE_META:${encoded}-->`;
    }

    function unpackContent(rawContent: string, dateKey: string): { html: string; cover: CoverMeta; scrap: ScrapMeta } {
        const defaultCover: CoverMeta = {
            title: `Entry ${dateKey}`,
            subtitle: "Scrapbook & notes",
            style: "cover-minimal-pink",
            sticker: "🎀",
            showPlaque: true,
            items: [],
            doodleDataUrl: ""
        };
        const defaultScrap: ScrapMeta = {
            heading: "",
            paper: "paper-grid",
            items: [],
            doodleDataUrl: "",
            pages: makeDefaultPages(),
            activePageIndex: 0
        };

        if (!rawContent) {
            return { html: "", cover: defaultCover, scrap: defaultScrap };
        }

        const markerRegex = /<!--LILACACHE_META:([A-Za-z0-9+/=]+)-->/;
        const match = rawContent.match(markerRegex);
        if (!match) {
            return { html: rawContent, cover: defaultCover, scrap: defaultScrap };
        }

        const cleanHtml = rawContent.replace(markerRegex, "");
        try {
            const jsonStr = decodeURIComponent(escape(atob(match[1])));
            const parsed = JSON.parse(jsonStr);
            const rawCover = parsed.cover || {};
            const cover: CoverMeta = {
                ...defaultCover,
                ...rawCover,
                showPlaque: rawCover.showPlaque !== false,
                items: Array.isArray(rawCover.items) ? rawCover.items : [],
                doodleDataUrl: rawCover.doodleDataUrl || ""
            };
            const rawScrap = parsed.scrap || {};
            const rawPages: ScrapPage[] =
                Array.isArray(rawScrap.pages) && rawScrap.pages.length > 0
                    ? rawScrap.pages.map((p: any, idx: number) => ({
                          id: p.id || `p${idx + 1}`,
                          label: p.label || `Page ${idx + 1}`,
                          paper: p.paper || "paper-grid",
                          items: Array.isArray(p.items) ? p.items : [],
                          doodleDataUrl: p.doodleDataUrl || ""
                      }))
                    : makeDefaultPages(
                          rawScrap.paper || "paper-grid",
                          Array.isArray(rawScrap.items) ? rawScrap.items : [],
                          rawScrap.doodleDataUrl || ""
                      );

            return {
                html: cleanHtml,
                cover,
                scrap: {
                    ...defaultScrap,
                    ...rawScrap,
                    pages: rawPages,
                    activePageIndex: Math.max(
                        0,
                        Math.min(rawPages.length - 1, Number(rawScrap.activePageIndex || 0))
                    )
                }
            };
        } catch {
            return { html: cleanHtml, cover: defaultCover, scrap: defaultScrap };
        }
    }

    // --- COVER CUSTOMIZER SYNC ---
    function syncCoverInputsFromState(dateKey: string) {
        previewCoverDate.textContent = dateKey;
        compactCoverTitleLabel.textContent = (currentCoverMeta.title || "").trim() || "My Day";
        coverTitleInput.value = currentCoverMeta.title || "";
        coverSubInput.value = currentCoverMeta.subtitle || "";
        coverStyleSelect.value = currentCoverMeta.style || "cover-minimal-pink";
        coverStickerSelect.value = currentCoverMeta.sticker || "🎀";
        coverShowPlaqueCheckbox.checked = currentCoverMeta.showPlaque !== false;
        if (editorMode === "cover" && scrapbookModal.classList.contains("open")) {
            applyCoverStyleClass(currentCoverMeta.style || "cover-minimal-pink");
            renderStudioCoverPlaque();
        }
    }

    function renderStudioCoverPlaque() {
        const visible = currentCoverMeta.showPlaque !== false;
        coverPlaqueOverlay.style.display = visible ? "flex" : "none";
        studioCoverDate.textContent = currentDateKey;
        studioCoverSticker.textContent = currentCoverMeta.sticker || "🎀";
        studioCoverTitle.textContent = (currentCoverMeta.title || "").trim() || "Untitled Cover";
        studioCoverSub.textContent = (currentCoverMeta.subtitle || "").trim() || " ";
    }

    function updateCoverFieldsFromInputs() {
        currentCoverMeta = {
            ...currentCoverMeta,
            title: coverTitleInput.value,
            subtitle: coverSubInput.value,
            style: coverStyleSelect.value,
            sticker: coverStickerSelect.value,
            showPlaque: coverShowPlaqueCheckbox.checked
        };
        compactCoverTitleLabel.textContent = (currentCoverMeta.title || "").trim() || "My Day";
        if (editorMode === "cover" && scrapbookModal.classList.contains("open")) {
            applyCoverStyleClass(currentCoverMeta.style || "cover-minimal-pink");
            renderStudioCoverPlaque();
        }
    }

    [coverTitleInput, coverSubInput, coverStyleSelect, coverStickerSelect, coverShowPlaqueCheckbox].forEach((input) => {
        input.addEventListener("input", updateCoverFieldsFromInputs);
        input.addEventListener("change", () => {
            updateCoverFieldsFromInputs();
            if (
                input === coverStyleSelect ||
                input === coverStickerSelect ||
                input === coverShowPlaqueCheckbox
            ) {
                if (preFocusEditSnapshot) {
                    const after = captureStudioSnapshot();
                    if (JSON.stringify(after) !== JSON.stringify(preFocusEditSnapshot)) {
                        pushUndoSnapshot(preFocusEditSnapshot);
                    }
                    preFocusEditSnapshot = after;
                }
            }
        });
    });

    // --- BIG SCRAPBOOK STUDIO ---
    function resizeDoodleCanvasPreserve() {
        const rect = scrapbookSpread.getBoundingClientRect();
        if (!rect.width || !rect.height) return;

        const tempCanvas = document.createElement("canvas");
        tempCanvas.width = doodleCanvas.width || 1;
        tempCanvas.height = doodleCanvas.height || 1;
        const tempCtx = tempCanvas.getContext("2d")!;
        if (doodleCanvas.width && doodleCanvas.height) {
            tempCtx.drawImage(doodleCanvas, 0, 0);
        }

        doodleCanvas.width = Math.round(rect.width);
        doodleCanvas.height = Math.round(rect.height);
        doodleCtx.lineCap = "round";
        doodleCtx.lineJoin = "round";

        if (tempCanvas.width > 1 && tempCanvas.height > 1) {
            doodleCtx.drawImage(tempCanvas, 0, 0, doodleCanvas.width, doodleCanvas.height);
        }
    }

    function loadDoodleIntoCanvas(dataUrl: string) {
        resizeDoodleCanvasPreserve();
        doodleCtx.clearRect(0, 0, doodleCanvas.width, doodleCanvas.height);
        if (!dataUrl) return;
        const img = new Image();
        img.onload = () => {
            doodleCtx.drawImage(img, 0, 0, doodleCanvas.width, doodleCanvas.height);
        };
        img.src = dataUrl;
    }

    function clearScrapbookItemsDOM() {
        scrapbookItemsLayer.innerHTML = "";
        activeScrapItemEl = null;
        nextZIndex = 10;
    }

    function renderCutoutWordLetters(container: HTMLElement, text: string, variants: number[]) {
        container.innerHTML = "";
        const chars = Array.from(text);
        chars.forEach((ch, idx) => {
            const upper = ch.toUpperCase();
            if (upper === " ") {
                const sp = document.createElement("span");
                sp.className = "cutout-letter-space";
                container.appendChild(sp);
                return;
            }
            const pool = CUTOUT_LETTER_MAP[upper];
            if (pool && pool.length > 0) {
                const vIdx = (variants[idx] ?? idx) % pool.length;
                variants[idx] = vIdx;
                const img = document.createElement("img");
                img.className = "cutout-letter-tile";
                img.src = pool[vIdx];
                img.alt = upper;
                img.title = "Click letter to switch cutout style";
                img.draggable = false;
                img.addEventListener("click", (e) => {
                    e.stopPropagation();
                    pushUndoSnapshot(captureStudioSnapshot());
                    const curV = variants[idx] ?? vIdx;
                    const nextV = (curV + 1) % pool.length;
                    variants[idx] = nextV;
                    img.src = pool[nextV];
                    const parentWord = container.closest(".scrap-item") as HTMLElement | null;
                    if (parentWord) {
                        parentWord.dataset.variants = JSON.stringify(variants);
                    }
                });
                container.appendChild(img);
            } else {
                const fallback = document.createElement("span");
                fallback.style.fontWeight = "900";
                fallback.style.fontSize = "28px";
                fallback.style.padding = "2px 6px";
                fallback.style.background = "#fff";
                fallback.style.borderRadius = "4px";
                fallback.style.boxShadow = "0 2px 4px rgba(0,0,0,0.18)";
                fallback.textContent = ch;
                container.appendChild(fallback);
            }
        });
    }

    function buildMiniCalGrid(cardEl: HTMLElement, year: number, month: number, marked: number[]) {
        const titleEl = cardEl.querySelector(".mini-cal-title")!;
        const gridEl = cardEl.querySelector(".mini-cal-grid")!;
        titleEl.textContent = new Date(year, month).toLocaleDateString("en-US", {
            month: "short",
            year: "numeric"
        });
        gridEl.innerHTML = "";
        ["S", "M", "T", "W", "T", "F", "S"].forEach((d) => {
            const h = document.createElement("div");
            h.className = "mini-cal-dow";
            h.textContent = d;
            gridEl.appendChild(h);
        });
        const firstDay = new Date(year, month, 1).getDay();
        const totalDays = new Date(year, month + 1, 0).getDate();
        for (let i = 0; i < firstDay; i++) {
            gridEl.appendChild(document.createElement("div"));
        }
        for (let d = 1; d <= totalDays; d++) {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "mini-cal-day" + (marked.includes(d) ? " marked" : "");
            btn.textContent = String(d);
            btn.addEventListener("click", (e) => {
                e.stopPropagation();
                pushUndoSnapshot(captureStudioSnapshot());
                const idx = marked.indexOf(d);
                if (idx >= 0) marked.splice(idx, 1);
                else marked.push(d);
                btn.classList.toggle("marked");
                cardEl.dataset.calMarked = JSON.stringify(marked);
            });
            gridEl.appendChild(btn);
        }
        cardEl.dataset.calYear = String(year);
        cardEl.dataset.calMonth = String(month);
        cardEl.dataset.calMarked = JSON.stringify(marked);
    }

    function createScrapItemElement(itemData: ScrapItem) {
        const el = document.createElement("div");
        el.className = `scrap-item scrap-${itemData.type}`;
        el.style.left = `${itemData.x ?? 40}px`;
        el.style.top = `${itemData.y ?? 40}px`;
        const scale = itemData.scale ?? 1;
        const rotate = itemData.rotate ?? 0;
        const z = itemData.zIndex ?? nextZIndex++;
        if (z >= nextZIndex) nextZIndex = z + 1;
        el.style.zIndex = String(z);
        el.style.transform = `rotate(${rotate}deg) scale(${scale})`;
        el.dataset.type = itemData.type;
        el.dataset.rotate = String(rotate);
        el.dataset.scale = String(scale);
        el.dataset.zIndex = String(z);

        const controls = document.createElement("div");
        controls.className = "scrap-item-controls";

        const makeCtrlBtn = (label: string, title: string, onClick: () => void, extraClass = "") => {
            const b = document.createElement("button");
            b.type = "button";
            b.className = `scrap-mini-action ${extraClass}`.trim();
            b.title = title;
            b.textContent = label;
            b.addEventListener("click", (e) => {
                e.stopPropagation();
                onClick();
            });
            return b;
        };

        if (itemData.type === "sticker") {
            el.dataset.value = itemData.value || "🎀";
            const span = document.createElement("span");
            span.textContent = itemData.value || "🎀";
            el.appendChild(span);
        } else if (itemData.type === "img-sticker" || itemData.type === "paper-scrap") {
            const w = itemData.width || 110;
            el.dataset.src = itemData.src || "";
            el.dataset.width = String(w);
            el.style.width = `${w}px`;
            const img = document.createElement("img");
            img.src = itemData.src || "";
            img.alt = itemData.type === "paper-scrap" ? "Torn collage paper" : "Scrapbook sticker";
            el.appendChild(img);
        } else if (itemData.type === "cutout-word") {
            const wordText = itemData.text || "Journaling";
            const variants = itemData.variants ? [...itemData.variants] : Array.from(wordText).map((_, i) => i % 4);
            el.dataset.text = wordText;
            el.dataset.variants = JSON.stringify(variants);

            const lettersWrap = document.createElement("div");
            lettersWrap.className = "cutout-word-letters";
            renderCutoutWordLetters(lettersWrap, wordText, variants);
            el.appendChild(lettersWrap);

            const openWordEditor = () => {
                if (el.querySelector(".cutout-word-inline-editor")) return;
                const pop = document.createElement("div");
                pop.className = "cutout-word-inline-editor";
                const inp = document.createElement("input");
                inp.type = "text";
                inp.maxLength = 26;
                inp.value = el.dataset.text || "";
                const okBtn = document.createElement("button");
                okBtn.type = "button";
                okBtn.textContent = "Apply";
                const applyWord = () => {
                    const nextTxt = inp.value.trim() || "Note";
                    if (nextTxt !== (el.dataset.text || "")) {
                        pushUndoSnapshot(captureStudioSnapshot());
                    }
                    const nextVars = Array.from(nextTxt).map((_, i) => variants[i] ?? i % 4);
                    el.dataset.text = nextTxt;
                    el.dataset.variants = JSON.stringify(nextVars);
                    renderCutoutWordLetters(lettersWrap, nextTxt, nextVars);
                    pop.remove();
                };
                okBtn.addEventListener("click", (ev) => {
                    ev.stopPropagation();
                    applyWord();
                });
                inp.addEventListener("keydown", (ev) => {
                    if (ev.key === "Enter") {
                        ev.preventDefault();
                        applyWord();
                    }
                    if (ev.key === "Escape") pop.remove();
                });
                pop.addEventListener("pointerdown", (ev) => ev.stopPropagation());
                pop.appendChild(inp);
                pop.appendChild(okBtn);
                el.appendChild(pop);
                inp.focus();
                inp.select();
            };

            controls.appendChild(makeCtrlBtn("✎", "Edit cutout text", openWordEditor));
        } else if (itemData.type === "note") {
            const noteStyle = itemData.noteStyle || "butter";
            el.dataset.noteStyle = noteStyle;
            const noteDiv = document.createElement("div");
            noteDiv.className = "scrap-note-text";
            noteDiv.contentEditable = "true";
            noteDiv.textContent = itemData.text || "Write a cute note...";
            el.appendChild(noteDiv);
            applyNoteStyleToElement(el, noteDiv, noteStyle);

            controls.appendChild(
                makeCtrlBtn("🎨", "Change note design / color", () => {
                    pushUndoSnapshot(captureStudioSnapshot());
                    const cur = el.dataset.noteStyle || "butter";
                    const next = NOTE_STYLES[(NOTE_STYLES.indexOf(cur) + 1) % NOTE_STYLES.length];
                    el.dataset.noteStyle = next;
                    applyNoteStyleToElement(el, noteDiv, next);
                })
            );
        } else if (itemData.type === "decor-card") {
            const preset = DECOR_CARDS.find((c) => c.id === itemData.cardPresetId) || DECOR_CARDS[0];
            el.dataset.cardPresetId = preset.id;
            el.dataset.photoSrc = itemData.photoSrc || "";
            el.style.width = `${preset.defaultWidth}px`;

            const bgImg = document.createElement("img");
            bgImg.className = "scrap-decor-card-bg";
            bgImg.src = preset.src;
            bgImg.alt = preset.label;
            el.appendChild(bgImg);

            const photoSlot = document.createElement("div");
            photoSlot.className = "decor-card-photo-slot" + (itemData.photoSrc ? " has-photo" : "");
            photoSlot.style.left = `${preset.photoBox.leftPct}%`;
            photoSlot.style.top = `${preset.photoBox.topPct}%`;
            photoSlot.style.width = `${preset.photoBox.widthPct}%`;
            photoSlot.style.height = `${preset.photoBox.heightPct}%`;
            photoSlot.title = "Click to add or change ID photo";

            const renderDecorPhoto = (srcUrl: string) => {
                el.dataset.photoSrc = srcUrl;
                photoSlot.innerHTML = "";
                photoSlot.classList.toggle("has-photo", Boolean(srcUrl));
                if (srcUrl) {
                    const pImg = document.createElement("img");
                    pImg.src = srcUrl;
                    pImg.alt = "ID Photo";
                    photoSlot.appendChild(pImg);
                } else {
                    const hint = document.createElement("span");
                    hint.className = "decor-card-photo-hint";
                    hint.textContent = "+ Photo";
                    photoSlot.appendChild(hint);
                }
            };
            renderDecorPhoto(itemData.photoSrc || "");

            photoSlot.addEventListener("click", (ev) => {
                ev.stopPropagation();
                if (el.dataset.justDragged === "1") return;
                openPhotoPickerModal((pickedUrl) => {
                    pushUndoSnapshot(captureStudioSnapshot());
                    renderDecorPhoto(pickedUrl);
                });
            });
            el.appendChild(photoSlot);

            const fieldsData = itemData.cardFields || {};
            preset.fields.forEach((f) => {
                const fieldEl = document.createElement("div");
                fieldEl.className = "decor-card-field";
                fieldEl.contentEditable = "true";
                fieldEl.dataset.fieldKey = f.key;
                fieldEl.dataset.placeholder = f.placeholder;
                fieldEl.style.left = `${f.leftPct}%`;
                fieldEl.style.top = `${f.topPct}%`;
                fieldEl.style.width = `${f.widthPct}%`;
                fieldEl.style.fontSize = `${f.fontSizePx ?? 10}px`;
                fieldEl.textContent = fieldsData[f.key] || "";
                el.appendChild(fieldEl);
            });

            controls.appendChild(
                makeCtrlBtn("📷", "Change ID photo", () => {
                    openPhotoPickerModal((pickedUrl) => {
                        pushUndoSnapshot(captureStudioSnapshot());
                        renderDecorPhoto(pickedUrl);
                    });
                })
            );
        } else if (itemData.type === "lined-card") {
            const tape = document.createElement("div");
            tape.className = "lined-card-tape";
            tape.contentEditable = "true";
            tape.textContent = itemData.cardTitle || "My Feeling";

            const body = document.createElement("div");
            body.className = "lined-card-body";
            body.contentEditable = "true";
            body.textContent = itemData.text || "Write your journal reflection here...";

            el.appendChild(tape);
            el.appendChild(body);
        } else if (itemData.type === "todo-card") {
            const titleDiv = document.createElement("div");
            titleDiv.className = "todo-card-title";
            titleDiv.contentEditable = "true";
            titleDiv.textContent = itemData.cardTitle || "To Do List";
            el.appendChild(titleDiv);

            const listEl = document.createElement("div");
            listEl.className = "todo-card-list";
            el.appendChild(listEl);

            const addTaskRow = (task: TodoTask) => {
                const row = document.createElement("div");
                row.className = "todo-card-row";

                const starBtn = document.createElement("button");
                starBtn.type = "button";
                starBtn.className = "todo-star-btn";
                starBtn.textContent = task.done ? "★" : "☆";

                const textSpan = document.createElement("span");
                textSpan.className = "todo-row-text" + (task.done ? " done" : "");
                textSpan.contentEditable = "true";
                textSpan.textContent = task.text;

                starBtn.addEventListener("click", (e) => {
                    e.stopPropagation();
                    pushUndoSnapshot(captureStudioSnapshot());
                    const isNowDone = !textSpan.classList.contains("done");
                    textSpan.classList.toggle("done", isNowDone);
                    starBtn.textContent = isNowDone ? "★" : "☆";
                });

                const rmBtn = document.createElement("button");
                rmBtn.type = "button";
                rmBtn.className = "todo-row-del";
                rmBtn.textContent = "×";
                rmBtn.title = "Remove task";
                rmBtn.addEventListener("click", (e) => {
                    e.stopPropagation();
                    pushUndoSnapshot(captureStudioSnapshot());
                    row.remove();
                });

                row.appendChild(starBtn);
                row.appendChild(textSpan);
                row.appendChild(rmBtn);
                listEl.appendChild(row);
            };

            (itemData.tasks && itemData.tasks.length
                ? itemData.tasks
                : [{ text: "Write today's diary", done: false }]
            ).forEach(addTaskRow);

            const addRowBtn = document.createElement("button");
            addRowBtn.type = "button";
            addRowBtn.className = "todo-add-btn";
            addRowBtn.textContent = "+ Add Task";
            addRowBtn.addEventListener("click", (e) => {
                e.stopPropagation();
                pushUndoSnapshot(captureStudioSnapshot());
                addTaskRow({ text: "New task...", done: false });
            });
            el.appendChild(addRowBtn);
        } else if (itemData.type === "calendar-card") {
            let y = itemData.calYear ?? new Date().getFullYear();
            let m = itemData.calMonth ?? new Date().getMonth();
            const marked = itemData.calMarked ? [...itemData.calMarked] : [new Date().getDate()];

            const header = document.createElement("div");
            header.className = "mini-cal-header";
            const prev = document.createElement("button");
            prev.type = "button";
            prev.textContent = "‹";
            const title = document.createElement("span");
            title.className = "mini-cal-title";
            const next = document.createElement("button");
            next.type = "button";
            next.textContent = "›";
            header.appendChild(prev);
            header.appendChild(title);
            header.appendChild(next);

            const grid = document.createElement("div");
            grid.className = "mini-cal-grid";
            el.appendChild(header);
            el.appendChild(grid);

            buildMiniCalGrid(el, y, m, marked);

            prev.addEventListener("click", (e) => {
                e.stopPropagation();
                pushUndoSnapshot(captureStudioSnapshot());
                m--;
                if (m < 0) {
                    m = 11;
                    y--;
                }
                buildMiniCalGrid(el, y, m, marked);
            });
            next.addEventListener("click", (e) => {
                e.stopPropagation();
                pushUndoSnapshot(captureStudioSnapshot());
                m++;
                if (m > 11) {
                    m = 0;
                    y++;
                }
                buildMiniCalGrid(el, y, m, marked);
            });
        } else if (itemData.type === "cutout") {
            const initialPhotos =
                itemData.photos && itemData.photos.length
                    ? [...itemData.photos]
                    : itemData.src
                    ? [itemData.src]
                    : [];
            el.dataset.frameId = itemData.frameId || "classic";
            el.dataset.photos = JSON.stringify(initialPhotos);
            el.dataset.src = initialPhotos[0] || "";
            el.dataset.decor = itemData.decor || "tape";
            el.dataset.caption = itemData.caption ?? "Memories ♡";

            const bodyContainer = document.createElement("div");
            bodyContainer.className = "scrap-cutout-body";
            el.appendChild(bodyContainer);
            renderCutoutFrameIntoElement(el, bodyContainer);

            controls.appendChild(
                makeCtrlBtn("📷", "Add or replace photo in frame", () => {
                    const framePreset = PHOTO_FRAMES.find((f) => f.id === (el.dataset.frameId || "classic")) || PHOTO_FRAMES[0];
                    let photos: string[] = [];
                    try {
                        photos = JSON.parse(el.dataset.photos || "[]");
                    } catch {
                        photos = [];
                    }
                    let targetSlot = framePreset.slots.findIndex((_, i) => !photos[i]);
                    if (targetSlot < 0) targetSlot = 0;
                    openPhotoPickerModal((picked) => {
                        pushUndoSnapshot(captureStudioSnapshot());
                        photos[targetSlot] = picked;
                        el.dataset.photos = JSON.stringify(photos);
                        el.dataset.src = photos[0] || picked;
                        renderCutoutFrameIntoElement(el, bodyContainer);
                    });
                })
            );
            controls.appendChild(
                makeCtrlBtn("🖼", "Switch Polaroid / Y2K photo frame", () => {
                    pushUndoSnapshot(captureStudioSnapshot());
                    const curFrame = el.dataset.frameId || "classic";
                    const nextFrame =
                        PHOTO_FRAME_IDS[(PHOTO_FRAME_IDS.indexOf(curFrame) + 1) % PHOTO_FRAME_IDS.length];
                    const curCap = el.querySelector(".scrap-cutout-caption")?.textContent;
                    if (typeof curCap === "string") el.dataset.caption = curCap;
                    el.dataset.frameId = nextFrame;
                    renderCutoutFrameIntoElement(el, bodyContainer);
                })
            );
            controls.appendChild(
                makeCtrlBtn("🎀", "Switch classic tape/ribbon decor", () => {
                    pushUndoSnapshot(captureStudioSnapshot());
                    const cur = el.dataset.decor || "tape";
                    const next = POLAROID_DECORS[(POLAROID_DECORS.indexOf(cur) + 1) % POLAROID_DECORS.length];
                    el.dataset.decor = next;
                    if ((el.dataset.frameId || "classic") === "classic") {
                        POLAROID_DECORS.forEach((d) => el.classList.remove(`decor-${d}`));
                        if (next !== "none") el.classList.add(`decor-${next}`);
                    }
                })
            );
        }

        // Standard layer, transform & delete controls
        controls.appendChild(
            makeCtrlBtn("⬇", "Send backward", () => {
                pushUndoSnapshot(captureStudioSnapshot());
                const curZ = Number(el.dataset.zIndex || 7);
                const nextZ = Math.max(1, curZ - 1);
                el.dataset.zIndex = String(nextZ);
                el.style.zIndex = String(nextZ);
            })
        );
        controls.appendChild(
            makeCtrlBtn("⬆", "Bring forward", () => {
                pushUndoSnapshot(captureStudioSnapshot());
                const nextZ = nextZIndex++;
                el.dataset.zIndex = String(nextZ);
                el.style.zIndex = String(nextZ);
            })
        );
        const showRotateHud = (targetEl: HTMLElement, deg: number) => {
            if (!rotateHudEl) {
                rotateHudEl = document.createElement("div");
                rotateHudEl.className = "scrap-rotate-hud";
                document.body.appendChild(rotateHudEl);
            }
            const r = targetEl.getBoundingClientRect();
            rotateHudEl.style.left = `${r.left + r.width / 2}px`;
            rotateHudEl.style.top = `${Math.max(24, r.top - 10)}px`;
            rotateHudEl.textContent = `↻ ${Math.round(deg)}°`;
        };
        const hideRotateHud = () => {
            if (rotateHudEl) {
                rotateHudEl.remove();
                rotateHudEl = null;
            }
        };

        const rotateCtrlBtn = makeCtrlBtn("↻", "Tap or hold to rotate", () => {});
        let btnHoldTimer: ReturnType<typeof setTimeout> | null = null;
        let btnSpinInterval: ReturnType<typeof setInterval> | null = null;
        let btnPreHoldSnap: StudioSnapshot | null = null;
        let didHoldRotateBtn = false;

        rotateCtrlBtn.addEventListener("pointerdown", (e) => {
            e.stopPropagation();
            didHoldRotateBtn = false;
            btnPreHoldSnap = captureStudioSnapshot();
            btnHoldTimer = setTimeout(() => {
                didHoldRotateBtn = true;
                el.classList.add("rotating-active");
                btnSpinInterval = setInterval(() => {
                    const nextRot = (Number(el.dataset.rotate || 0) + 3) % 360;
                    el.dataset.rotate = String(nextRot);
                    applyItemTransform(el);
                    showRotateHud(el, nextRot);
                }, 30);
            }, 220);
        });
        const stopRotateBtnHold = () => {
            if (btnHoldTimer) {
                clearTimeout(btnHoldTimer);
                btnHoldTimer = null;
            }
            if (btnSpinInterval) {
                clearInterval(btnSpinInterval);
                btnSpinInterval = null;
            }
            el.classList.remove("rotating-active");
            hideRotateHud();
            if (didHoldRotateBtn && btnPreHoldSnap) {
                pushUndoSnapshot(btnPreHoldSnap);
            }
            btnPreHoldSnap = null;
        };
        rotateCtrlBtn.addEventListener("pointerup", stopRotateBtnHold);
        rotateCtrlBtn.addEventListener("pointercancel", stopRotateBtnHold);
        rotateCtrlBtn.addEventListener("pointerleave", stopRotateBtnHold);
        rotateCtrlBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            if (didHoldRotateBtn) {
                didHoldRotateBtn = false;
                return;
            }
            pushUndoSnapshot(captureStudioSnapshot());
            const nextRot = (Number(el.dataset.rotate || 0) + 12) % 360;
            el.dataset.rotate = String(nextRot);
            applyItemTransform(el);
        });
        controls.appendChild(rotateCtrlBtn);

        controls.appendChild(
            makeCtrlBtn("−", "Smaller", () => {
                pushUndoSnapshot(captureStudioSnapshot());
                const curScale = Number(el.dataset.scale || 1);
                const nextScale = Math.max(0.45, Number((curScale - 0.15).toFixed(2)));
                el.dataset.scale = String(nextScale);
                applyItemTransform(el);
            })
        );
        controls.appendChild(
            makeCtrlBtn("+", "Larger", () => {
                pushUndoSnapshot(captureStudioSnapshot());
                const curScale = Number(el.dataset.scale || 1);
                const nextScale = Math.min(2.2, Number((curScale + 0.15).toFixed(2)));
                el.dataset.scale = String(nextScale);
                applyItemTransform(el);
            })
        );
        controls.appendChild(
            makeCtrlBtn("×", "Remove", () => {
                pushUndoSnapshot(captureStudioSnapshot());
                el.remove();
            }, "del-btn")
        );

        el.appendChild(controls);

        el.addEventListener("pointerdown", (e) => {
            if (isDoodleMode) return;
            const target = e.target as HTMLElement;
            if (target.closest(".scrap-mini-action") || target.closest("button")) return;
            if (target.isContentEditable && document.activeElement === target) return;

            setActiveScrapItem(el);

            const preDragSnap = captureStudioSnapshot();
            let didMove = false;
            let isLongPressRotating = false;
            let didRotateByHold = false;
            let manualAngleMode = false;
            const startX = e.clientX;
            const startY = e.clientY;
            const origLeft = parseFloat(el.style.left) || 0;
            const origTop = parseFloat(el.style.top) || 0;
            const spreadRect = scrapbookItemsLayer.getBoundingClientRect();

            let startCenterX = 0;
            let startCenterY = 0;
            let startPointerAngle = 0;
            let startRotateDeg = Number(el.dataset.rotate || 0);
            let autoSpinInterval: ReturnType<typeof setInterval> | null = null;

            const longPressTimer = setTimeout(() => {
                if (didMove) return;
                isLongPressRotating = true;
                didRotateByHold = true;
                if (document.activeElement instanceof HTMLElement && el.contains(document.activeElement)) {
                    document.activeElement.blur();
                }
                window.getSelection()?.removeAllRanges();
                el.classList.add("rotating-active");
                const r = el.getBoundingClientRect();
                startCenterX = r.left + r.width / 2;
                startCenterY = r.top + r.height / 2;
                startRotateDeg = Number(el.dataset.rotate || 0);
                startPointerAngle = (Math.atan2(startY - startCenterY, startX - startCenterX) * 180) / Math.PI;
                showRotateHud(el, startRotateDeg);

                autoSpinInterval = setInterval(() => {
                    if (!isLongPressRotating || manualAngleMode) return;
                    const nextRot = (Number(el.dataset.rotate || 0) + 3) % 360;
                    el.dataset.rotate = String(nextRot);
                    applyItemTransform(el);
                    showRotateHud(el, nextRot);
                }, 38);
            }, 380);

            const onMove = (moveEvent: PointerEvent) => {
                const dx = moveEvent.clientX - startX;
                const dy = moveEvent.clientY - startY;

                if (isLongPressRotating) {
                    if (!manualAngleMode && Math.hypot(dx, dy) > 10) {
                        manualAngleMode = true;
                        if (autoSpinInterval) {
                            clearInterval(autoSpinInterval);
                            autoSpinInterval = null;
                        }
                        startRotateDeg = Number(el.dataset.rotate || 0);
                        startPointerAngle =
                            (Math.atan2(moveEvent.clientY - startCenterY, moveEvent.clientX - startCenterX) * 180) /
                            Math.PI;
                    }
                    if (manualAngleMode) {
                        const curAngle =
                            (Math.atan2(moveEvent.clientY - startCenterY, moveEvent.clientX - startCenterX) * 180) /
                            Math.PI;
                        const nextRot = ((Math.round(startRotateDeg + (curAngle - startPointerAngle)) % 360) + 360) % 360;
                        el.dataset.rotate = String(nextRot);
                        applyItemTransform(el);
                        showRotateHud(el, nextRot);
                    }
                    return;
                }

                if (!didMove && Math.abs(dx) <= 6 && Math.abs(dy) <= 6) return;
                didMove = true;
                clearTimeout(longPressTimer);
                const maxX = Math.max(0, spreadRect.width - 40);
                const maxY = Math.max(0, spreadRect.height - 40);
                const nextLeft = Math.max(-40, Math.min(maxX, origLeft + dx));
                const nextTop = Math.max(-40, Math.min(maxY, origTop + dy));
                el.style.left = `${nextLeft}px`;
                el.style.top = `${nextTop}px`;
            };

            const onUp = () => {
                clearTimeout(longPressTimer);
                if (autoSpinInterval) {
                    clearInterval(autoSpinInterval);
                    autoSpinInterval = null;
                }
                window.removeEventListener("pointermove", onMove);
                window.removeEventListener("pointerup", onUp);
                window.removeEventListener("pointercancel", onUp);
                el.classList.remove("rotating-active");
                hideRotateHud();

                if (didMove || didRotateByHold) {
                    el.dataset.justDragged = "1";
                    setTimeout(() => {
                        el.dataset.justDragged = "";
                    }, 100);
                    pushUndoSnapshot(preDragSnap);
                }
            };

            window.addEventListener("pointermove", onMove);
            window.addEventListener("pointerup", onUp);
            window.addEventListener("pointercancel", onUp);
        });

        scrapbookItemsLayer.appendChild(el);
        setActiveScrapItem(el);
    }

    function applyNoteStyleToElement(el: HTMLElement, noteDiv: HTMLElement, noteStyle: string) {
        NOTE_STYLES.forEach((s) => el.classList.remove(`note-${s}`));
        el.classList.remove("has-design");
        el.style.width = "";
        el.style.height = "";
        el.style.backgroundImage = "";
        noteDiv.style.top = "";
        noteDiv.style.right = "";
        noteDiv.style.bottom = "";
        noteDiv.style.left = "";
        noteDiv.style.color = "";

        const preset = DESIGNED_NOTES.find((n) => n.id === noteStyle);
        if (preset && preset.bgSrc) {
            el.classList.add("has-design");
            el.style.width = `${preset.defaultWidth}px`;
            el.style.height = `${preset.defaultHeight}px`;
            el.style.backgroundImage = `url("${preset.bgSrc}")`;
            noteDiv.style.top = `${preset.insets.top}%`;
            noteDiv.style.right = `${preset.insets.right}%`;
            noteDiv.style.bottom = `${preset.insets.bottom}%`;
            noteDiv.style.left = `${preset.insets.left}%`;
            noteDiv.style.color = preset.textColor;
        } else if (noteStyle !== "butter") {
            el.classList.add(`note-${noteStyle}`);
        }
    }

    function renderCutoutFrameIntoElement(el: HTMLElement, bodyContainer: HTMLElement) {
        const frameId = el.dataset.frameId || "classic";
        const framePreset = PHOTO_FRAMES.find((f) => f.id === frameId) || PHOTO_FRAMES[0];
        let photos: string[] = [];
        try {
            photos = JSON.parse(el.dataset.photos || "[]");
        } catch {
            photos = [];
        }
        if (photos.length === 0 && el.dataset.src) {
            photos = [el.dataset.src];
        }

        bodyContainer.innerHTML = "";
        POLAROID_DECORS.forEach((d) => el.classList.remove(`decor-${d}`));
        el.classList.remove("has-frame");
        el.style.width = "";

        if (!framePreset.src) {
            const decor = el.dataset.decor || "tape";
            if (decor !== "none") el.classList.add(`decor-${decor}`);
            const photoUrl = photos[0] || "";
            if (photoUrl) {
                const img = document.createElement("img");
                img.src = photoUrl;
                img.alt = "Photo cutout";
                img.style.cursor = "pointer";
                img.addEventListener("click", (ev) => {
                    ev.stopPropagation();
                    if (el.dataset.justDragged === "1") return;
                    openPhotoPickerModal((picked) => {
                        pushUndoSnapshot(captureStudioSnapshot());
                        photos[0] = picked;
                        el.dataset.photos = JSON.stringify(photos);
                        el.dataset.src = picked;
                        renderCutoutFrameIntoElement(el, bodyContainer);
                    });
                });
                bodyContainer.appendChild(img);
            } else {
                const emptySlot = document.createElement("div");
                emptySlot.className = "scrap-frame-slot classic-empty-slot";
                emptySlot.innerHTML = `<div class="scrap-frame-slot-placeholder"><i class='bx bx-image-add'></i><span>Add Photo</span></div>`;
                emptySlot.addEventListener("click", (ev) => {
                    ev.stopPropagation();
                    if (el.dataset.justDragged === "1") return;
                    openPhotoPickerModal((picked) => {
                        pushUndoSnapshot(captureStudioSnapshot());
                        photos[0] = picked;
                        el.dataset.photos = JSON.stringify(photos);
                        el.dataset.src = picked;
                        renderCutoutFrameIntoElement(el, bodyContainer);
                    });
                });
                bodyContainer.appendChild(emptySlot);
            }
            const cap = document.createElement("div");
            cap.className = "scrap-cutout-caption";
            cap.contentEditable = "true";
            cap.textContent = el.dataset.caption ?? "Memories ♡";
            bodyContainer.appendChild(cap);
            return;
        }

        el.classList.add("has-frame");
        el.style.width = `${framePreset.defaultWidth}px`;

        const stage = document.createElement("div");
        stage.className = "scrap-frame-stage";
        stage.style.aspectRatio = `${framePreset.aspectW} / ${framePreset.aspectH}`;

        framePreset.slots.forEach((slot, idx) => {
            const slotPhoto = photos[idx] || "";
            const slotEl = document.createElement("div");
            slotEl.className = "scrap-frame-slot" + (slotPhoto ? " has-photo" : "");
            slotEl.style.left = `${slot.leftPct}%`;
            slotEl.style.top = `${slot.topPct}%`;
            slotEl.style.width = `${slot.widthPct}%`;
            slotEl.style.height = `${slot.heightPct}%`;
            slotEl.title = "Click to choose or upload photo";

            if (slotPhoto) {
                const pImg = document.createElement("img");
                pImg.className = "scrap-frame-slot-img";
                pImg.src = slotPhoto;
                pImg.alt = `Photo ${idx + 1}`;
                slotEl.appendChild(pImg);
            } else {
                const ph = document.createElement("div");
                ph.className = "scrap-frame-slot-placeholder";
                ph.innerHTML = `<i class='bx bx-image-add'></i><span>Add Photo</span>`;
                slotEl.appendChild(ph);
            }

            slotEl.addEventListener("click", (ev) => {
                ev.stopPropagation();
                if (el.dataset.justDragged === "1") return;
                openPhotoPickerModal((picked) => {
                    pushUndoSnapshot(captureStudioSnapshot());
                    photos[idx] = picked;
                    el.dataset.photos = JSON.stringify(photos);
                    el.dataset.src = photos[0] || picked;
                    renderCutoutFrameIntoElement(el, bodyContainer);
                });
            });

            stage.appendChild(slotEl);
        });

        const overlayImg = document.createElement("img");
        overlayImg.className = "scrap-frame-overlay";
        overlayImg.src = framePreset.src;
        overlayImg.alt = framePreset.label;
        stage.appendChild(overlayImg);

        bodyContainer.appendChild(stage);

        if (framePreset.hasCaption) {
            const cap = document.createElement("div");
            cap.className = "scrap-cutout-caption";
            cap.contentEditable = "true";
            cap.textContent = el.dataset.caption ?? "";
            bodyContainer.appendChild(cap);
        }
    }

    function applyItemTransform(el: HTMLElement) {
        const rot = Number(el.dataset.rotate || 0);
        const scale = Number(el.dataset.scale || 1);
        el.style.transform = `rotate(${rot}deg) scale(${scale})`;
    }

    function setActiveScrapItem(el: HTMLElement | null) {
        if (activeScrapItemEl && activeScrapItemEl !== el) {
            activeScrapItemEl.classList.remove("active-item");
        }
        activeScrapItemEl = el;
        if (el) el.classList.add("active-item");
    }

    function isCanvasBlank(canvas: HTMLCanvasElement): boolean {
        if (!canvas.width || !canvas.height) return true;
        const ctx = canvas.getContext("2d");
        if (!ctx) return true;
        const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
        for (let i = 3; i < data.length; i += 4) {
            if (data[i] !== 0) return false;
        }
        return true;
    }

    function serializeItemsFromDOM(): ScrapItem[] {
        const items: ScrapItem[] = [];
        scrapbookItemsLayer.querySelectorAll<HTMLElement>(".scrap-item").forEach((el) => {
            const type = el.dataset.type as ScrapItem["type"];
            const base: ScrapItem = {
                type,
                x: parseFloat(el.style.left) || 40,
                y: parseFloat(el.style.top) || 40,
                rotate: Number(el.dataset.rotate || 0),
                scale: Number(el.dataset.scale || 1),
                zIndex: Number(el.dataset.zIndex || 7)
            };

            if (type === "sticker") {
                base.value = el.dataset.value || "🎀";
            } else if (type === "img-sticker" || type === "paper-scrap") {
                base.src = el.dataset.src || "";
                base.width = Number(el.dataset.width || 110);
            } else if (type === "cutout-word") {
                base.text = el.dataset.text || "Note";
                try {
                    base.variants = JSON.parse(el.dataset.variants || "[]");
                } catch {
                    base.variants = [];
                }
            } else if (type === "note") {
                const noteText = el.querySelector(".scrap-note-text");
                base.text = noteText ? noteText.textContent || "" : "";
                base.noteStyle = el.dataset.noteStyle || "butter";
            } else if (type === "decor-card") {
                base.cardPresetId = el.dataset.cardPresetId || "vintage_id";
                base.photoSrc = el.dataset.photoSrc || "";
                const cardFields: Record<string, string> = {};
                el.querySelectorAll<HTMLElement>(".decor-card-field").forEach((fEl) => {
                    const key = fEl.dataset.fieldKey || "";
                    if (key) cardFields[key] = fEl.textContent || "";
                });
                base.cardFields = cardFields;
            } else if (type === "lined-card") {
                const tEl = el.querySelector(".lined-card-tape");
                const bEl = el.querySelector(".lined-card-body");
                base.cardTitle = tEl ? tEl.textContent || "" : "My Feeling";
                base.text = bEl ? bEl.textContent || "" : "";
            } else if (type === "todo-card") {
                const tEl = el.querySelector(".todo-card-title");
                base.cardTitle = tEl ? tEl.textContent || "" : "To Do List";
                const tasks: TodoTask[] = [];
                el.querySelectorAll(".todo-card-row").forEach((row) => {
                    const txt = row.querySelector(".todo-row-text");
                    tasks.push({
                        text: txt?.textContent || "",
                        done: Boolean(txt?.classList.contains("done"))
                    });
                });
                base.tasks = tasks;
            } else if (type === "calendar-card") {
                base.calYear = Number(el.dataset.calYear || new Date().getFullYear());
                base.calMonth = Number(el.dataset.calMonth || new Date().getMonth());
                try {
                    base.calMarked = JSON.parse(el.dataset.calMarked || "[]");
                } catch {
                    base.calMarked = [];
                }
            } else if (type === "cutout") {
                base.frameId = el.dataset.frameId || "classic";
                try {
                    base.photos = JSON.parse(el.dataset.photos || "[]");
                } catch {
                    base.photos = [];
                }
                base.src = base.photos?.[0] || el.dataset.src || "";
                const cap = el.querySelector(".scrap-cutout-caption");
                base.caption = cap ? cap.textContent || "" : el.dataset.caption || "Memories ♡";
                base.decor = el.dataset.decor || "tape";
            }
            items.push(base);
        });
        return items;
    }

    function persistActiveStudioCanvas() {
        if (!scrapbookModal.classList.contains("open")) return;
        const items = serializeItemsFromDOM();
        const doodle = isCanvasBlank(doodleCanvas) ? "" : doodleCanvas.toDataURL("image/png");

        if (editorMode === "cover") {
            currentCoverMeta = {
                ...currentCoverMeta,
                title: coverTitleInput.value,
                subtitle: coverSubInput.value,
                style: coverStyleSelect.value,
                sticker: coverStickerSelect.value,
                showPlaque: coverShowPlaqueCheckbox.checked,
                items,
                doodleDataUrl: doodle
            };
        } else {
            const pages = ensureScrapPages();
            const activeIdx = currentScrapMeta.activePageIndex ?? 0;
            pages[activeIdx] = {
                ...pages[activeIdx],
                paper: scrapbookPaperSelect.value || "paper-grid",
                items,
                doodleDataUrl: doodle
            };
            currentScrapMeta.heading = scrapbookHeadingInput.value.trim();
            currentScrapMeta.paper = pages[0].paper;
            currentScrapMeta.items = pages[0].items;
            currentScrapMeta.doodleDataUrl = pages[0].doodleDataUrl;
            const sbHtml = scrapbookQuill.root.innerHTML;
            quill.root.innerHTML = sbHtml;
        }
    }

    function updateUndoRedoButtons() {
        scrapbookUndoBtn.disabled = undoStack.length === 0;
        scrapbookRedoBtn.disabled = redoStack.length === 0;
    }

    function resetStudioHistory() {
        undoStack = [];
        redoStack = [];
        preDoodleSnapshot = null;
        preFocusEditSnapshot = null;
        updateUndoRedoButtons();
    }

    function captureStudioSnapshot(): StudioSnapshot {
        persistActiveStudioCanvas();
        return {
            editorMode,
            cover: JSON.parse(JSON.stringify(currentCoverMeta)),
            scrap: JSON.parse(JSON.stringify(currentScrapMeta))
        };
    }

    function pushUndoSnapshot(snapshot?: StudioSnapshot) {
        if (isApplyingHistory || !scrapbookModal.classList.contains("open")) return;
        const snap = snapshot ?? captureStudioSnapshot();
        const top = undoStack[undoStack.length - 1];
        if (top && JSON.stringify(top) === JSON.stringify(snap)) return;
        undoStack.push(snap);
        if (undoStack.length > MAX_UNDO_HISTORY) undoStack.shift();
        redoStack = [];
        updateUndoRedoButtons();
    }

    function applyStudioSnapshot(snap: StudioSnapshot) {
        isApplyingHistory = true;
        try {
            currentCoverMeta = JSON.parse(JSON.stringify(snap.cover));
            currentScrapMeta = JSON.parse(JSON.stringify(snap.scrap));
            scrapbookHeadingInput.value = currentScrapMeta.heading || "";
            syncCoverInputsFromState(currentDateKey);
            switchStudioView(snap.editorMode, currentScrapMeta.activePageIndex ?? 0, true);
        } finally {
            isApplyingHistory = false;
            updateUndoRedoButtons();
        }
    }

    function performUndo() {
        if (undoStack.length === 0) return;
        const current = captureStudioSnapshot();
        const prev = undoStack.pop()!;
        redoStack.push(current);
        applyStudioSnapshot(prev);
        scrapbookSaveStatus.textContent = "Undid change";
    }

    function performRedo() {
        if (redoStack.length === 0) return;
        const current = captureStudioSnapshot();
        const next = redoStack.pop()!;
        undoStack.push(current);
        applyStudioSnapshot(next);
        scrapbookSaveStatus.textContent = "Redid change";
    }

    function renderPageTabsBar() {
        const pages = ensureScrapPages();
        const activeIdx = currentScrapMeta.activePageIndex ?? 0;
        scrapbookPageTabsEl.innerHTML = "";

        const coverTab = document.createElement("button");
        coverTab.type = "button";
        coverTab.className = "pagebar-tab" + (editorMode === "cover" ? " active" : "");
        coverTab.innerHTML = "<i class='bx bxs-book'></i> Cover";
        coverTab.addEventListener("click", () => {
            if (editorMode !== "cover") {
                switchStudioView("cover");
            }
        });
        scrapbookPageTabsEl.appendChild(coverTab);

        pages.forEach((page, idx) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "pagebar-tab" + (editorMode === "page" && idx === activeIdx ? " active" : "");
            btn.textContent = page.label || `Page ${idx + 1}`;
            btn.title = "Click to switch page · Double-click to rename";

            btn.addEventListener("click", () => {
                if (editorMode !== "page" || idx !== activeIdx) {
                    switchStudioView("page", idx);
                }
            });

            btn.addEventListener("dblclick", (e) => {
                e.stopPropagation();
                const beforeSnap = captureStudioSnapshot();
                btn.contentEditable = "true";
                btn.focus();
                const range = document.createRange();
                range.selectNodeContents(btn);
                const sel = window.getSelection();
                sel?.removeAllRanges();
                sel?.addRange(range);

                const finishRename = () => {
                    btn.contentEditable = "false";
                    const clean = (btn.textContent || "").trim().slice(0, 18) || `Page ${idx + 1}`;
                    if (page.label !== clean) {
                        pushUndoSnapshot(beforeSnap);
                    }
                    page.label = clean;
                    btn.textContent = clean;
                    btn.removeEventListener("blur", finishRename);
                };
                btn.addEventListener("blur", finishRename);
                btn.addEventListener("keydown", (ev) => {
                    if (ev.key === "Enter") {
                        ev.preventDefault();
                        btn.blur();
                    }
                });
            });

            scrapbookPageTabsEl.appendChild(btn);
        });

        const canRemove = editorMode === "page" && pages.length > 1;
        removeScrapbookPageBtn.classList.toggle("is-muted", !canRemove);
        removeScrapbookPageBtn.title =
            editorMode === "cover"
                ? "Switch to a page tab to remove it"
                : pages.length <= 1
                ? "At least 1 page is required"
                : "Remove active page";
    }

    function triggerBookFlipAnimation(
        prevMode: "cover" | "page",
        prevIdx: number,
        nextMode: "cover" | "page",
        nextIdx: number,
        outgoingSpreadCls: string,
        outgoingItemsHTML: string,
        outgoingDoodleUrl: string,
        outgoingPlaqueDisplay: string,
        outgoingPlaqueHTML: string
    ) {
        if (bookFlipCleanupTimer) {
            clearTimeout(bookFlipCleanupTimer);
            bookFlipCleanupTimer = null;
        }
        bookFlipLeaf.className = "book-flip-leaf";
        bookFlipLeaf.innerHTML = "";
        ALL_SPREAD_SURFACE_CLASSES.forEach((c) => bookFlipLeaf.classList.remove(c));
        bookFlipLeaf.classList.add(outgoingSpreadCls);

        if (outgoingPlaqueDisplay !== "none") {
            const plaque = document.createElement("div");
            plaque.className = "cover-plaque-overlay";
            plaque.style.display = outgoingPlaqueDisplay;
            plaque.innerHTML = outgoingPlaqueHTML;
            bookFlipLeaf.appendChild(plaque);
        }

        const itemsLayer = document.createElement("div");
        itemsLayer.className = "scrapbook-items-layer flip-items-layer";
        itemsLayer.innerHTML = outgoingItemsHTML;
        itemsLayer.querySelectorAll(".active-item").forEach((el) => el.classList.remove("active-item"));
        itemsLayer.querySelectorAll(".scrap-item-controls").forEach((el) => el.remove());
        bookFlipLeaf.appendChild(itemsLayer);

        if (outgoingDoodleUrl) {
            const doodleImg = document.createElement("img");
            doodleImg.className = "flip-doodle-img";
            doodleImg.src = outgoingDoodleUrl;
            bookFlipLeaf.appendChild(doodleImg);
        }

        scrapbookSpread.classList.remove("page-turn-settling");
        void bookFlipLeaf.offsetWidth;

        if (prevMode === "cover" && nextMode === "page") {
            bookFlipLeaf.classList.add("flip-cover-open");
        } else if (prevMode === "page" && nextMode === "cover") {
            bookFlipLeaf.classList.add("flip-cover-close");
        } else {
            const goingForward = nextIdx >= prevIdx;
            bookFlipLeaf.classList.add(goingForward ? "flip-forward" : "flip-backward");
        }
        scrapbookSpread.classList.add("page-turn-settling");

        bookFlipCleanupTimer = setTimeout(() => {
            bookFlipLeaf.className = "book-flip-leaf";
            bookFlipLeaf.innerHTML = "";
            scrapbookSpread.classList.remove("page-turn-settling");
            bookFlipCleanupTimer = null;
        }, 560);
    }

    function switchStudioView(nextMode: "cover" | "page", pageIdx?: number, skipPersist = false, animateFlip = true) {
        if (!skipPersist && scrapbookModal.classList.contains("open")) {
            persistActiveStudioCanvas();
        }

        const prevMode = editorMode;
        const prevIdx = currentScrapMeta.activePageIndex ?? 0;

        let outgoingSpreadCls = "paper-grid";
        if (prevMode === "cover") {
            outgoingSpreadCls = currentCoverMeta.style || "cover-minimal-pink";
        } else {
            const pages = ensureScrapPages();
            outgoingSpreadCls = pages[prevIdx]?.paper || "paper-grid";
        }
        const outgoingItemsHTML = scrapbookItemsLayer.innerHTML;
        const outgoingDoodleUrl = isCanvasBlank(doodleCanvas) ? "" : doodleCanvas.toDataURL("image/png");
        const outgoingPlaqueDisplay = coverPlaqueOverlay.style.display;
        const outgoingPlaqueHTML = coverPlaqueOverlay.innerHTML;

        setDoodleMode(false);
        setActiveScrapItem(null);
        const pages = ensureScrapPages();
        editorMode = nextMode;

        pageStoryPanel.style.display = nextMode === "page" ? "flex" : "none";
        coverSettingsPanel.style.display = nextMode === "cover" ? "flex" : "none";
        pageLayoutGroup.style.display = nextMode === "page" ? "flex" : "none";
        scrapbookBookWrap.classList.toggle("cover-mode", nextMode === "cover");

        clearScrapbookItemsDOM();

        let targetIdx = prevIdx;
        if (nextMode === "cover") {
            applyCoverStyleClass(currentCoverMeta.style || "cover-minimal-pink");
            renderStudioCoverPlaque();
            (currentCoverMeta.items || []).forEach((item) => createScrapItemElement(item));
            renderPageTabsBar();
            requestAnimationFrame(() => {
                loadDoodleIntoCanvas(currentCoverMeta.doodleDataUrl || "");
            });
        } else {
            targetIdx =
                typeof pageIdx === "number"
                    ? Math.max(0, Math.min(pages.length - 1, pageIdx))
                    : Math.max(0, Math.min(pages.length - 1, currentScrapMeta.activePageIndex ?? 0));
            currentScrapMeta.activePageIndex = targetIdx;
            const page = pages[targetIdx];

            coverPlaqueOverlay.style.display = "none";
            scrapbookPaperSelect.value = page.paper || "paper-grid";
            applyPaperClass(scrapbookPaperSelect.value);

            page.items.forEach((item) => createScrapItemElement(item));
            renderPageTabsBar();
            requestAnimationFrame(() => {
                loadDoodleIntoCanvas(page.doodleDataUrl || "");
            });
        }

        if (animateFlip && scrapbookModal.classList.contains("open") && (prevMode !== nextMode || prevIdx !== targetIdx)) {
            triggerBookFlipAnimation(
                prevMode,
                prevIdx,
                nextMode,
                targetIdx,
                outgoingSpreadCls,
                outgoingItemsHTML,
                outgoingDoodleUrl,
                outgoingPlaqueDisplay,
                outgoingPlaqueHTML
            );
        }
    }

    function openScrapbookModal(initialMode: "cover" | "page" = "page") {
        scrapbookDateLabel.textContent = currentDateKey;
        scrapbookSaveStatus.textContent = "";
        scrapbookHeadingInput.value = currentScrapMeta.heading || "";
        syncCoverInputsFromState(currentDateKey);

        const mainHtml = quill.root.innerHTML;
        scrapbookQuill.root.innerHTML = mainHtml === "<p><br></p>" ? "" : mainHtml;

        ensureScrapPages();

        scrapbookModal.classList.add("open");
        scrapbookModal.setAttribute("aria-hidden", "false");

        resetStudioHistory();
        switchStudioView(initialMode, currentScrapMeta.activePageIndex ?? 0, true, false);
    }

    function closeScrapbookModal() {
        setDoodleMode(false);
        scrapbookModal.classList.remove("open");
        scrapbookModal.setAttribute("aria-hidden", "true");
    }

    const ALL_SPREAD_SURFACE_CLASSES = [
        "paper-grid",
        "paper-lined",
        "paper-dots",
        "paper-pastel",
        "paper-cream-grid",
        "cover-minimal-pink",
        "cover-pink-bow",
        "cover-checkerboard",
        "cover-clouds",
        "cover-pink-swirls",
        "cover-blush",
        "cover-butterfly",
        "cover-black-waves",
        "cover-quote"
    ];

    function applyPaperClass(paperCls: string) {
        ALL_SPREAD_SURFACE_CLASSES.forEach((c) => scrapbookSpread.classList.remove(c));
        scrapbookSpread.classList.add(paperCls || "paper-grid");
    }

    function applyCoverStyleClass(styleCls: string) {
        ALL_SPREAD_SURFACE_CLASSES.forEach((c) => scrapbookSpread.classList.remove(c));
        scrapbookSpread.classList.add(styleCls || "cover-minimal-pink");
    }

    function syncDoodleToolButtons() {
        const isEraser = activeDoodleTool === "eraser";
        doodleEraserBtn.classList.toggle("active", isDoodleMode && isEraser);
        toggleDoodleBtn.classList.toggle("active", isDoodleMode && !isEraser);
        doodleCanvas.classList.toggle("drawing-active", isDoodleMode);
        doodleCanvas.classList.toggle("eraser-active", isDoodleMode && isEraser);
    }

    function setDoodleMode(enabled: boolean) {
        isDoodleMode = enabled;
        syncDoodleToolButtons();
        if (enabled) setActiveScrapItem(null);
    }

    // --- EXPORT SCRAPBOOK SPREAD OR COVER TO PNG ---
    async function exportSpreadAsPng() {
        setActiveScrapItem(null);
        const isCover = editorMode === "cover";
        const rect = scrapbookSpread.getBoundingClientRect();
        const W = isCover ? Math.round(rect.width) || 430 : Math.max(820, Math.round(rect.width));
        const H = isCover ? Math.round(rect.height) || 550 : Math.max(540, Math.round(rect.height));
        const scale = 2;
        const canvas = document.createElement("canvas");
        canvas.width = W * scale;
        canvas.height = H * scale;
        const ctx = canvas.getContext("2d")!;
        ctx.scale(scale, scale);

        if (isCover) {
            const coverStyle = currentCoverMeta.style || "cover-minimal-pink";
            const coverBgMap: Record<string, [string, string]> = {
                "cover-minimal-pink": ["#ffd6f0", "#f5b8ec"],
                "cover-pink-bow": ["#ffe8f6", "#ffd6ef"],
                "cover-checkerboard": ["#fff0fa", "#ffe0f5"],
                "cover-clouds": ["#fce4f8", "#e8c7f7"],
                "cover-pink-swirls": ["#f5b8ec", "#ffe3f8"],
                "cover-blush": ["#ffd9e8", "#f3c4f5"],
                "cover-butterfly": ["#e7c6ff", "#ffc8dd"],
                "cover-black-waves": ["#231426", "#472d48"],
                "cover-quote": ["#fff5fc", "#f0d4f5"]
            };
            const [c1, c2] = coverBgMap[coverStyle] || coverBgMap["cover-minimal-pink"];
            const grad = ctx.createLinearGradient(0, 0, W, H);
            grad.addColorStop(0, c1);
            grad.addColorStop(1, c2);
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, W, H);

            if (coverStyle === "cover-checkerboard") {
                ctx.fillStyle = "#2d1b2e";
                for (let x = 0; x < W; x += 24) {
                    for (let y = 0; y < H; y += 24) {
                        if (((x / 24) + (y / 24)) % 2 === 0) {
                            ctx.fillRect(x, y, 24, 24);
                        }
                    }
                }
            }

            if (currentCoverMeta.showPlaque !== false) {
                const pw = 240;
                const ph = 154;
                const px = W * 0.52 - pw / 2;
                const py = H * 0.5 - ph / 2;
                ctx.fillStyle = "rgba(255,255,255,0.88)";
                ctx.beginPath();
                ctx.roundRect(px, py, pw, ph, 16);
                ctx.fill();
                ctx.fillStyle = "#472d48";
                ctx.textAlign = "center";
                ctx.font = "bold 12px sans-serif";
                ctx.fillText(currentDateKey, W * 0.52, py + 28);
                ctx.font = "34px sans-serif";
                ctx.fillText(currentCoverMeta.sticker || "🎀", W * 0.52, py + 70);
                ctx.font = "bold 20px sans-serif";
                ctx.fillText((currentCoverMeta.title || "").trim() || "Untitled Cover", W * 0.52, py + 106);
                ctx.font = "13px sans-serif";
                ctx.fillText((currentCoverMeta.subtitle || "").trim() || "", W * 0.52, py + 128);
                ctx.textAlign = "left";
            }
        } else {
            // Background color by paper type
            const paper = scrapbookPaperSelect.value;
            const bgColors: Record<string, string> = {
                "paper-grid": "#fff8fd",
                "paper-lined": "#fff9fc",
                "paper-dots": "#fdf6ff",
                "paper-pastel": "#ffe8f7",
                "paper-cream-grid": "#fcfaf4"
            };
            ctx.fillStyle = bgColors[paper] || "#fff8fd";
            ctx.fillRect(0, 0, W, H);

            if (paper === "paper-grid" || paper === "paper-cream-grid") {
                ctx.strokeStyle = paper === "paper-cream-grid" ? "rgba(120,105,95,0.14)" : "rgba(199,101,191,0.16)";
                ctx.lineWidth = 1;
                const step = paper === "paper-cream-grid" ? 22 : 24;
                for (let x = 0; x <= W; x += step) {
                    ctx.beginPath();
                    ctx.moveTo(x, 0);
                    ctx.lineTo(x, H);
                    ctx.stroke();
                }
                for (let y = 0; y <= H; y += step) {
                    ctx.beginPath();
                    ctx.moveTo(0, y);
                    ctx.lineTo(W, y);
                    ctx.stroke();
                }
            } else if (paper === "paper-lined") {
                ctx.strokeStyle = "rgba(199,101,191,0.28)";
                for (let y = 27; y <= H; y += 28) {
                    ctx.beginPath();
                    ctx.moveTo(0, y);
                    ctx.lineTo(W, y);
                    ctx.stroke();
                }
            } else if (paper === "paper-dots") {
                ctx.fillStyle = "rgba(199,101,191,0.35)";
                for (let x = 10; x < W; x += 20) {
                    for (let y = 10; y < H; y += 20) {
                        ctx.beginPath();
                        ctx.arc(x, y, 1.4, 0, Math.PI * 2);
                        ctx.fill();
                    }
                }
            }
        }

        const loadImg = (src: string) =>
            new Promise<HTMLImageElement | null>((resolve) => {
                const img = new Image();
                img.crossOrigin = "anonymous";
                img.onload = () => resolve(img);
                img.onerror = () => resolve(null);
                img.src = src;
            });

        // Sort items by zIndex
        const itemsDom = Array.from(scrapbookItemsLayer.querySelectorAll<HTMLElement>(".scrap-item")).sort(
            (a, b) => Number(a.dataset.zIndex || 7) - Number(b.dataset.zIndex || 7)
        );

        for (const el of itemsDom) {
            const left = parseFloat(el.style.left) || 0;
            const top = parseFloat(el.style.top) || 0;
            const rot = (Number(el.dataset.rotate || 0) * Math.PI) / 180;
            const sc = Number(el.dataset.scale || 1);
            const w = el.offsetWidth;
            const h = el.offsetHeight;

            ctx.save();
            ctx.translate(left + w / 2, top + h / 2);
            ctx.rotate(rot);
            ctx.scale(sc, sc);
            ctx.translate(-w / 2, -h / 2);

            const type = el.dataset.type;
            if (type === "img-sticker" || type === "paper-scrap") {
                const img = await loadImg(el.dataset.src || "");
                if (img) ctx.drawImage(img, 0, 0, w, h);
            } else if (type === "sticker") {
                ctx.font = "44px sans-serif";
                ctx.textBaseline = "top";
                ctx.fillText(el.dataset.value || "🎀", 4, 4);
            } else if (type === "cutout-word") {
                const imgs = Array.from(el.querySelectorAll<HTMLImageElement>(".cutout-letter-tile"));
                let cx = 4;
                for (const tile of imgs) {
                    const loaded = await loadImg(tile.src);
                    const tw = tile.offsetWidth || 32;
                    const th = tile.offsetHeight || 44;
                    if (loaded) ctx.drawImage(loaded, cx, 4, tw, th);
                    cx += tw + 2;
                }
            } else if (type === "note") {
                const styleId = el.dataset.noteStyle || "butter";
                const preset = DESIGNED_NOTES.find((n) => n.id === styleId);
                const txt = el.querySelector(".scrap-note-text")?.textContent || "";
                if (preset && preset.bgSrc) {
                    const bgImg = await loadImg(preset.bgSrc);
                    if (bgImg) ctx.drawImage(bgImg, 0, 0, w, h);
                    ctx.fillStyle = preset.textColor || "#3a233b";
                    ctx.font = "600 11.5px sans-serif";
                    const tx = (preset.insets.left / 100) * w;
                    const ty = (preset.insets.top / 100) * h + 12;
                    const maxW = Math.max(40, w * ((100 - preset.insets.left - preset.insets.right) / 100));
                    wrapCanvasText(ctx, txt, tx, ty, maxW, 16);
                } else {
                    const bgMap: Record<string, string> = {
                        butter: "#fff9d6",
                        pink: "#ffd9ec",
                        lilac: "#f0dcff",
                        mint: "#dcfce7",
                        torn: "#fffef9"
                    };
                    ctx.fillStyle = bgMap[styleId] || "#fff9d6";
                    ctx.fillRect(0, 0, w, h);
                    ctx.strokeStyle = "rgba(0,0,0,0.12)";
                    ctx.strokeRect(0, 0, w, h);
                    ctx.fillStyle = "#3a233b";
                    ctx.font = "600 13px sans-serif";
                    wrapCanvasText(ctx, txt, 12, 16, w - 24, 18);
                }
            } else if (type === "decor-card") {
                const preset = DECOR_CARDS.find((c) => c.id === el.dataset.cardPresetId) || DECOR_CARDS[0];
                const bgImg = await loadImg(preset.src);
                if (bgImg) ctx.drawImage(bgImg, 0, 0, w, h);
                const pSrc = el.dataset.photoSrc || "";
                if (pSrc) {
                    const pImg = await loadImg(pSrc);
                    if (pImg) {
                        const px = (preset.photoBox.leftPct / 100) * w;
                        const py = (preset.photoBox.topPct / 100) * h;
                        const pw = (preset.photoBox.widthPct / 100) * w;
                        const ph = (preset.photoBox.heightPct / 100) * h;
                        drawImageCover(ctx, pImg, px, py, pw, ph);
                    }
                }
                ctx.fillStyle = "#3a233b";
                el.querySelectorAll<HTMLElement>(".decor-card-field").forEach((fEl) => {
                    const val = fEl.textContent || "";
                    if (!val) return;
                    const fx = (parseFloat(fEl.style.left) / 100) * w;
                    const fy = (parseFloat(fEl.style.top) / 100) * h + 9;
                    ctx.font = `700 ${parseInt(fEl.style.fontSize || "10", 10)}px sans-serif`;
                    ctx.fillText(val, fx, fy);
                });
            } else if (type === "lined-card" || type === "todo-card" || type === "calendar-card") {
                ctx.fillStyle = type === "todo-card" ? "#ffe1f0" : "#fffef9";
                ctx.fillRect(0, 0, w, h);
                ctx.strokeStyle = "rgba(0,0,0,0.15)";
                ctx.strokeRect(0, 0, w, h);
                ctx.fillStyle = "#362538";
                ctx.font = "bold 12px sans-serif";
                const headerTxt =
                    el.querySelector(".lined-card-tape, .todo-card-title, .mini-cal-title")?.textContent || "";
                ctx.fillText(headerTxt, 10, 18);
                ctx.font = "11px sans-serif";
                if (type === "lined-card") {
                    const bodyTxt = el.querySelector(".lined-card-body")?.textContent || "";
                    wrapCanvasText(ctx, bodyTxt, 10, 38, w - 20, 18);
                } else if (type === "todo-card") {
                    let ty = 38;
                    el.querySelectorAll(".todo-card-row").forEach((r) => {
                        const s = r.querySelector(".todo-star-btn")?.textContent || "☆";
                        const t = r.querySelector(".todo-row-text")?.textContent || "";
                        ctx.fillText(`${s} ${t}`, 10, ty);
                        ty += 20;
                    });
                }
            } else if (type === "cutout") {
                const frameId = el.dataset.frameId || "classic";
                const framePreset = PHOTO_FRAMES.find((f) => f.id === frameId) || PHOTO_FRAMES[0];
                let photos: string[] = [];
                try {
                    photos = JSON.parse(el.dataset.photos || "[]");
                } catch {
                    photos = [];
                }
                if (photos.length === 0 && el.dataset.src) photos = [el.dataset.src];

                if (!framePreset.src) {
                    ctx.fillStyle = "#ffffff";
                    ctx.fillRect(0, 0, w, h);
                    ctx.strokeStyle = "#e6e6e6";
                    ctx.strokeRect(0, 0, w, h);
                    const img = photos[0] ? await loadImg(photos[0]) : null;
                    if (img) drawImageCover(ctx, img, 8, 8, w - 16, 135);
                    ctx.fillStyle = "#472d48";
                    ctx.font = "bold 11px sans-serif";
                    ctx.textAlign = "center";
                    const cap = el.querySelector(".scrap-cutout-caption")?.textContent || "";
                    ctx.fillText(cap, w / 2, h - 10);
                } else {
                    for (let idx = 0; idx < framePreset.slots.length; idx++) {
                        const slot = framePreset.slots[idx];
                        const sx = (slot.leftPct / 100) * w;
                        const sy = (slot.topPct / 100) * h;
                        const sw = (slot.widthPct / 100) * w;
                        const sh = (slot.heightPct / 100) * h;
                        ctx.fillStyle = "#faf5fa";
                        ctx.fillRect(sx, sy, sw, sh);
                        if (photos[idx]) {
                            const pImg = await loadImg(photos[idx]);
                            if (pImg) drawImageCover(ctx, pImg, sx, sy, sw, sh);
                        }
                    }
                    const frameImg = await loadImg(framePreset.src);
                    if (frameImg) ctx.drawImage(frameImg, 0, 0, w, h);
                    const cap = el.querySelector(".scrap-cutout-caption")?.textContent || "";
                    if (cap) {
                        ctx.fillStyle = "#472d48";
                        ctx.font = "bold 10px sans-serif";
                        ctx.textAlign = "center";
                        ctx.fillText(cap, w / 2, h * 0.92);
                    }
                }
            }

            ctx.restore();
        }

        // Draw doodle layer
        if (doodleCanvas.width && doodleCanvas.height) {
            ctx.drawImage(doodleCanvas, 0, 0, W, H);
        }

        // Spiral rings (left edge in cover mode, center in spread mode)
        const spineX = isCover ? 10 : W / 2 - 15;
        for (let y = 16; y < H - 16; y += 26) {
            ctx.fillStyle = "rgba(45,27,46,0.55)";
            ctx.beginPath();
            ctx.arc(spineX + 2, y + 4, 2.8, 0, Math.PI * 2);
            ctx.arc(spineX + 22, y + 4, 2.8, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = "#d9d9e0";
            ctx.fillRect(spineX, y, isCover ? 24 : 30, 7);
            ctx.fillStyle = "#8d8a96";
            ctx.fillRect(spineX, y + 5, isCover ? 24 : 30, 3);
        }

        const link = document.createElement("a");
        link.download = isCover
            ? `lilacache-cover-${currentDateKey}.png`
            : `lilacache-${currentDateKey}-page${(currentScrapMeta.activePageIndex ?? 0) + 1}.png`;
        link.href = canvas.toDataURL("image/png");
        link.click();
    }

    function drawImageCover(
        ctx: CanvasRenderingContext2D,
        img: HTMLImageElement,
        dx: number,
        dy: number,
        dw: number,
        dh: number
    ) {
        const iw = img.naturalWidth || img.width || dw;
        const ih = img.naturalHeight || img.height || dh;
        const scale = Math.max(dw / iw, dh / ih);
        const sw = dw / scale;
        const sh = dh / scale;
        const sx = (iw - sw) / 2;
        const sy = (ih - sh) / 2;
        ctx.save();
        ctx.beginPath();
        ctx.rect(dx, dy, dw, dh);
        ctx.clip();
        ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
        ctx.restore();
    }

    function wrapCanvasText(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, maxW: number, lineH: number) {
        const lines = text.split("\n");
        let curY = y;
        for (const para of lines) {
            const words = para.split(" ");
            let line = "";
            for (const word of words) {
                const test = line ? `${line} ${word}` : word;
                if (ctx.measureText(test).width > maxW && line) {
                    ctx.fillText(line, x, curY);
                    line = word;
                    curY += lineH;
                } else {
                    line = test;
                }
            }
            ctx.fillText(line, x, curY);
            curY += lineH;
        }
    }

    // --- AUTH TABS ---
    tabLogin.addEventListener("click", () => {
        authMode = "login";
        tabLogin.classList.add("active");
        tabSignup.classList.remove("active");
        authSubtitle.textContent = "Log in to access your Digital Diary";
        authSubmitBtn.innerHTML = "<i class='bx bx-log-in'></i> Log In";
        lockError.textContent = "";
    });

    tabSignup.addEventListener("click", () => {
        authMode = "signup";
        tabSignup.classList.add("active");
        tabLogin.classList.remove("active");
        authSubtitle.textContent = "Create a new account to save your entries and archives";
        authSubmitBtn.innerHTML = "<i class='bx bx-user-plus'></i> Sign Up";
        lockError.textContent = "";
    });

    authForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        lockError.textContent = "";
        const email = authEmail.value.trim();
        const password = authPassword.value;

        authSubmitBtn.disabled = true;

        try {
            if (authMode === "signup") {
                const { data, error } = await supabase.auth.signUp({ email, password });
                if (error) throw error;

                if (!data.session) {
                    lockError.style.color = "#2f855a";
                    lockError.textContent = "Sign up successful! Check your email to confirm your account, then log in.";
                }
            } else {
                const { error } = await supabase.auth.signInWithPassword({ email, password });
                if (error) throw error;
                lockError.style.color = "#e53e3e";
            }
        } catch (err: any) {
            lockError.style.color = "#e53e3e";
            lockError.textContent = err.message || "Authentication failed.";
        } finally {
            authSubmitBtn.disabled = false;
        }
    });

    logoutButton.addEventListener("click", async () => {
        if (resetMusicPlayerFn) resetMusicPlayerFn();
        await supabase.auth.signOut();
    });

    supabase.auth.onAuthStateChange(async (_event, session) => {
        if (session?.user) {
            currentUser = session.user;
            userEmailBadge.textContent = currentUser.email;
            lockScreen.classList.add("hidden");
            appContainer.style.display = "flex";
            archivesSection.style.display = "block";
            authForm.reset();
            lockError.textContent = "";

            if (!appInitialized) {
                initScrapbookTrays();
                bindUIEvents();
                initMusicPlayer();
                appInitialized = true;
            }

            await Promise.all([
                loadAllEntries(),
                loadMediaGallery(),
                loadSavedMusicFn ? loadSavedMusicFn() : Promise.resolve()
            ]);
            loadEntryForDate(currentDateKey);
            renderCalendar();
            renderEntriesList(searchInput.value.trim());
        } else {
            currentUser = null;
            entries = {};
            archivePhotoUrls = [];
            if (resetMusicPlayerFn) resetMusicPlayerFn();
            userEmailBadge.textContent = "";
            appContainer.style.display = "none";
            archivesSection.style.display = "none";
            lockScreen.classList.remove("hidden");
        }
    });

    // --- THEME TOGGLE ---
    const themeToggle = document.getElementById("theme-toggle")!;
    const themeIcon = document.getElementById("theme-icon")!;
    const savedTheme = localStorage.getItem("diary_theme") || "light";

    document.documentElement.setAttribute("data-theme", savedTheme);
    updateThemeIcon(savedTheme);

    themeToggle.addEventListener("click", () => {
        const currentTheme = document.documentElement.getAttribute("data-theme");
        const newTheme = currentTheme === "light" ? "dark" : "light";
        document.documentElement.setAttribute("data-theme", newTheme);
        localStorage.setItem("diary_theme", newTheme);
        updateThemeIcon(newTheme);
    });

    function updateThemeIcon(theme: string) {
        themeIcon.className = theme === "dark" ? "bx bx-sun" : "bx bx-moon";
    }

    // --- LOAD ENTRIES FROM SUPABASE ---
    async function loadAllEntries() {
        const { data, error } = await supabase
            .from("diary_entries")
            .select("entry_date, content, mood, updated_at")
            .eq("user_id", currentUser.id)
            .order("entry_date", { ascending: false });

        if (error) {
            console.error("Supabase diary_entries error:", error);
            alert("Database error loading entries: " + error.message);
            return;
        }

        entries = {};
        for (const row of data || []) {
            entries[row.entry_date] = {
                content: row.content,
                mood: row.mood || "happy",
                updated_at: row.updated_at
            };
        }
    }

    const moodButtons = document.querySelectorAll<HTMLButtonElement>(".mode-options button");
    const selectedModeText = document.getElementById("selected-mode-text")!;
    const entriesListContainer = document.getElementById("entries-list")!;
    const entryCountSpan = document.getElementById("entry-count")!;
    const searchInput = document.getElementById("search-input") as HTMLInputElement;

    async function saveCurrentEntryToSupabase(fromScrapbook = false) {
        if (!currentUser) return false;

        if (fromScrapbook || scrapbookModal.classList.contains("open")) {
            if (fromScrapbook) scrapbookSaveStatus.textContent = "Saving...";
            persistActiveStudioCanvas();
            if (currentScrapMeta.heading && !coverTitleInput.value.trim()) {
                currentCoverMeta.title = currentScrapMeta.heading;
                coverTitleInput.value = currentScrapMeta.heading;
            }
            syncCoverInputsFromState(currentDateKey);
        }

        const pages = ensureScrapPages();
        const baseHtml = quill.root.innerHTML;
        const plainText = quill.getText().trim();
        const hasCoverDecor =
            (currentCoverMeta.items && currentCoverMeta.items.length > 0) ||
            Boolean(currentCoverMeta.doodleDataUrl);
        const hasPageExtras = pages.some(
            (p) => (p.items && p.items.length > 0) || Boolean(p.doodleDataUrl)
        );
        const hasScrapExtras =
            Boolean(currentScrapMeta.heading) ||
            pages.length > 1 ||
            hasPageExtras ||
            hasCoverDecor;

        if (!plainText && !hasScrapExtras) {
            if (fromScrapbook) {
                scrapbookSaveStatus.textContent = "Add text or stickers before saving";
            } else {
                const saveBtn = document.getElementById("save-entry-button") as HTMLButtonElement | null;
                if (saveBtn) {
                    const orig = saveBtn.innerHTML;
                    saveBtn.textContent = "Entry is empty";
                    setTimeout(() => {
                        saveBtn.innerHTML = orig;
                    }, 2200);
                }
            }
            return false;
        }

        currentCoverMeta = {
            ...currentCoverMeta,
            title: coverTitleInput.value.trim() || `Entry ${currentDateKey}`,
            subtitle: coverSubInput.value.trim() || "Scrapbook & notes",
            style: coverStyleSelect.value,
            sticker: coverStickerSelect.value,
            showPlaque: coverShowPlaqueCheckbox.checked
        };
        compactCoverTitleLabel.textContent = currentCoverMeta.title;

        const packedContent = packContent(baseHtml, currentCoverMeta, currentScrapMeta);

        const { error } = await supabase
            .from("diary_entries")
            .upsert(
                {
                    user_id: currentUser.id,
                    entry_date: currentDateKey,
                    content: packedContent,
                    mood: selectedMood,
                    updated_at: new Date().toISOString()
                },
                { onConflict: "user_id,entry_date" }
            );

        if (error) {
            if (fromScrapbook) scrapbookSaveStatus.textContent = "Save failed: " + error.message;
            else console.error("Failed to save entry:", error.message);
            return false;
        }

        entries[currentDateKey] = {
            content: packedContent,
            mood: selectedMood,
            updated_at: new Date().toISOString()
        };

        renderEntriesList(searchInput.value.trim());
        renderCalendar();
        if (fromScrapbook) {
            scrapbookSaveStatus.textContent = "Saved ✓";
        } else {
            const saveBtn = document.getElementById("save-entry-button") as HTMLButtonElement | null;
            if (saveBtn) {
                const orig = saveBtn.innerHTML;
                saveBtn.innerHTML = "<i class='bx bx-check'></i> Saved!";
                setTimeout(() => {
                    saveBtn.innerHTML = orig;
                }, 2000);
            }
        }
        return true;
    }

    function bindUIEvents() {
        // Mood tracker buttons
        moodButtons.forEach((button) => {
            button.addEventListener("click", () => {
                moodButtons.forEach((item) => item.classList.remove("selected"));
                button.classList.add("selected");
                selectedMood = button.getAttribute("data-mode") || "happy";
                selectedModeText.textContent = button.getAttribute("title") || "";
            });
        });

        // Open Big Scrapbook Modal (Cover Mode vs Page Mode)
        document.getElementById("open-cover-editor-btn")!.addEventListener("click", () => openScrapbookModal("cover"));
        document.getElementById("open-scrapbook-btn")!.addEventListener("click", () => openScrapbookModal("page"));
        document.getElementById("open-scrapbook-btn-secondary")!.addEventListener("click", () => openScrapbookModal("page"));

        // Undo & Redo buttons + keyboard shortcuts + focus edit tracking
        scrapbookUndoBtn.addEventListener("click", performUndo);
        scrapbookRedoBtn.addEventListener("click", performRedo);

        scrapbookModal.addEventListener("focusin", (e) => {
            if (isApplyingHistory) return;
            const target = e.target as HTMLElement;
            if (
                target === coverTitleInput ||
                target === coverSubInput ||
                target === coverStyleSelect ||
                target === coverStickerSelect ||
                target === coverShowPlaqueCheckbox ||
                target === scrapbookHeadingInput ||
                target === scrapbookPaperSelect ||
                (target.isContentEditable && Boolean(target.closest("#scrapbook-items-layer")))
            ) {
                preFocusEditSnapshot = captureStudioSnapshot();
            }
        });

        scrapbookModal.addEventListener("focusout", () => {
            if (!preFocusEditSnapshot || isApplyingHistory) return;
            const after = captureStudioSnapshot();
            if (JSON.stringify(after) !== JSON.stringify(preFocusEditSnapshot)) {
                pushUndoSnapshot(preFocusEditSnapshot);
            }
            preFocusEditSnapshot = null;
        });

        window.addEventListener("keydown", (e) => {
            if (!scrapbookModal.classList.contains("open")) return;
            if (!(e.ctrlKey || e.metaKey)) return;
            const active = document.activeElement as HTMLElement | null;
            if (
                active &&
                (active.tagName === "INPUT" ||
                    active.tagName === "TEXTAREA" ||
                    active.tagName === "SELECT" ||
                    active.isContentEditable ||
                    Boolean(active.closest(".ql-editor")))
            ) {
                return;
            }
            const key = e.key.toLowerCase();
            if (key === "z" && !e.shiftKey) {
                e.preventDefault();
                performUndo();
            } else if (key === "y" || (key === "z" && e.shiftKey)) {
                e.preventDefault();
                performRedo();
            }
        });

        // Add & Remove Scrapbook Pages
        addScrapbookPageBtn.addEventListener("click", () => {
            pushUndoSnapshot(captureStudioSnapshot());
            persistActiveStudioCanvas();
            const pages = ensureScrapPages();
            const newIdx = pages.length;
            pages.push({
                id: `p${Date.now()}`,
                label: `Page ${newIdx + 1}`,
                paper: scrapbookPaperSelect.value || "paper-grid",
                items: [],
                doodleDataUrl: ""
            });
            switchStudioView("page", newIdx, true);
            scrapbookSaveStatus.textContent = `Added Page ${newIdx + 1}`;
        });

        removeScrapbookPageBtn.addEventListener("click", () => {
            const pages = ensureScrapPages();
            if (editorMode === "cover") {
                scrapbookSaveStatus.textContent = "Switch to a page tab to remove it";
                return;
            }
            if (pages.length <= 1) {
                scrapbookSaveStatus.textContent = "At least 1 page is required";
                return;
            }
            pushUndoSnapshot(captureStudioSnapshot());
            persistActiveStudioCanvas();
            const curIdx = currentScrapMeta.activePageIndex ?? 0;
            const removedLabel = pages[curIdx]?.label || `Page ${curIdx + 1}`;
            pages.splice(curIdx, 1);
            const nextIdx = Math.min(curIdx, pages.length - 1);
            switchStudioView("page", nextIdx, true);
            scrapbookSaveStatus.textContent = `Removed ${removedLabel} · Undo available`;
        });

        // Scrapbook Save, Export & Exit
        document.getElementById("scrapbook-save-btn")!.addEventListener("click", async () => {
            await saveCurrentEntryToSupabase(true);
        });
        document.getElementById("scrapbook-export-btn")!.addEventListener("click", exportSpreadAsPng);
        document.getElementById("scrapbook-exit-btn")!.addEventListener("click", () => {
            persistActiveStudioCanvas();
            syncCoverInputsFromState(currentDateKey);
            closeScrapbookModal();
        });

        // Paper layout selector
        scrapbookPaperSelect.addEventListener("change", () => {
            if (editorMode === "page") {
                applyPaperClass(scrapbookPaperSelect.value);
                const pages = ensureScrapPages();
                const idx = currentScrapMeta.activePageIndex ?? 0;
                pages[idx].paper = scrapbookPaperSelect.value;
                if (preFocusEditSnapshot) {
                    const after = captureStudioSnapshot();
                    if (JSON.stringify(after) !== JSON.stringify(preFocusEditSnapshot)) {
                        pushUndoSnapshot(preFocusEditSnapshot);
                    }
                    preFocusEditSnapshot = after;
                }
            }
        });

        // Cutout Word builder
        const handleAddCutoutWord = () => {
            const raw = cutoutWordInput.value.trim();
            if (!raw) return;
            pushUndoSnapshot(captureStudioSnapshot());
            setDoodleMode(false);
            createScrapItemElement({
                type: "cutout-word",
                text: raw,
                variants: Array.from(raw).map((_, i) => (i + Math.floor(Math.random() * 4)) % 4),
                x: 110 + Math.random() * 140,
                y: 60 + Math.random() * 120,
                rotate: Math.round((Math.random() - 0.5) * 10),
                scale: 0.9,
                zIndex: nextZIndex++
            });
            cutoutWordInput.value = "";
        };
        addCutoutWordBtn.addEventListener("click", handleAddCutoutWord);
        cutoutWordInput.addEventListener("keydown", (e) => {
            if (e.key === "Enter") {
                e.preventDefault();
                handleAddCutoutWord();
            }
        });

        // Cards & Note presets
        addCutoutTextBtn.addEventListener("click", () => {
            pushUndoSnapshot(captureStudioSnapshot());
            setDoodleMode(false);
            createScrapItemElement({
                type: "note",
                noteStyle: "butter",
                text: "Cute note...",
                x: 90 + Math.random() * 140,
                y: 90 + Math.random() * 140,
                rotate: Math.round((Math.random() - 0.5) * 10),
                scale: 1,
                zIndex: nextZIndex++
            });
        });

        addLinedCardBtn.addEventListener("click", () => {
            pushUndoSnapshot(captureStudioSnapshot());
            setDoodleMode(false);
            createScrapItemElement({
                type: "lined-card",
                cardTitle: "My Feeling",
                text: "Write your reflection here...",
                x: 60 + Math.random() * 140,
                y: 120 + Math.random() * 120,
                rotate: 0,
                scale: 1,
                zIndex: nextZIndex++
            });
        });

        addTodoCardBtn.addEventListener("click", () => {
            pushUndoSnapshot(captureStudioSnapshot());
            setDoodleMode(false);
            createScrapItemElement({
                type: "todo-card",
                cardTitle: "To Do List",
                tasks: [
                    { text: "First task", done: false },
                    { text: "Second task", done: false }
                ],
                x: 210 + Math.random() * 120,
                y: 110 + Math.random() * 120,
                rotate: Math.round((Math.random() - 0.5) * 8),
                scale: 1,
                zIndex: nextZIndex++
            });
        });

        addCalendarCardBtn.addEventListener("click", () => {
            pushUndoSnapshot(captureStudioSnapshot());
            setDoodleMode(false);
            const dt = new Date(`${currentDateKey}T00:00:00`);
            createScrapItemElement({
                type: "calendar-card",
                calYear: isNaN(dt.getTime()) ? new Date().getFullYear() : dt.getFullYear(),
                calMonth: isNaN(dt.getTime()) ? new Date().getMonth() : dt.getMonth(),
                calMarked: [isNaN(dt.getTime()) ? new Date().getDate() : dt.getDate()],
                x: 40 + Math.random() * 120,
                y: 70 + Math.random() * 100,
                rotate: -3,
                scale: 1,
                zIndex: nextZIndex++
            });
        });

        // Unified Photo Picker modal helper (serves Frame slots, ID cards & From My Archives)
        openPhotoPickerModalFn = (onPick: (url: string) => void) => {
            activePhotoPickCallback = onPick;
            archivePickerGrid.innerHTML = "";
            if (archivePhotoUrls.length === 0) {
                archivePickerGrid.innerHTML = `<div class="memory-empty" style="grid-column:1/-1">No Archive photos yet — click "Upload from Device" above or upload in My Archives!</div>`;
            } else {
                archivePhotoUrls.forEach((url) => {
                    const btn = document.createElement("button");
                    btn.type = "button";
                    btn.className = "archive-pick-item";
                    btn.innerHTML = `<img src="${url}" alt="Archive photo">`;
                    btn.addEventListener("click", () => {
                        archivePickerModal.classList.remove("open");
                        const cb = activePhotoPickCallback;
                        activePhotoPickCallback = null;
                        if (cb) cb(url);
                    });
                    archivePickerGrid.appendChild(btn);
                });
            }
            archivePickerModal.classList.add("open");
        };

        pickerDevicePhotoInput.addEventListener("change", (e) => {
            const file = (e.target as HTMLInputElement).files?.[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = () => {
                const dataUrl = String(reader.result || "");
                archivePickerModal.classList.remove("open");
                const cb = activePhotoPickCallback;
                activePhotoPickCallback = null;
                if (cb) cb(dataUrl);
            };
            reader.readAsDataURL(file);
            (e.target as HTMLInputElement).value = "";
        });

        // Add photo cutout from device
        photoCutoutInput.addEventListener("change", (e) => {
            const file = (e.target as HTMLInputElement).files?.[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = () => {
                pushUndoSnapshot(captureStudioSnapshot());
                setDoodleMode(false);
                createScrapItemElement({
                    type: "cutout",
                    frameId: "classic",
                    photos: [String(reader.result || "")],
                    src: String(reader.result || ""),
                    caption: "My Memories ♡",
                    decor: "tape",
                    x: 180 + Math.random() * 140,
                    y: 80 + Math.random() * 120,
                    rotate: Math.round((Math.random() - 0.5) * 14),
                    scale: 1,
                    zIndex: nextZIndex++
                });
            };
            reader.readAsDataURL(file);
            (e.target as HTMLInputElement).value = "";
        });

        // Add photo from Archives
        addArchivePhotoBtn.addEventListener("click", () => {
            openPhotoPickerModal((url) => {
                pushUndoSnapshot(captureStudioSnapshot());
                setDoodleMode(false);
                createScrapItemElement({
                    type: "cutout",
                    frameId: "classic",
                    photos: [url],
                    src: url,
                    caption: currentDateKey,
                    decor: "ribbon",
                    x: 380 + Math.random() * 140,
                    y: 70 + Math.random() * 120,
                    rotate: Math.round((Math.random() - 0.5) * 14),
                    scale: 1,
                    zIndex: nextZIndex++
                });
            });
        });
        closeArchivePickerBtn.addEventListener("click", () => {
            activePhotoPickCallback = null;
            archivePickerModal.classList.remove("open");
        });
        archivePickerModal.addEventListener("click", (e) => {
            if (e.target === archivePickerModal) {
                activePhotoPickCallback = null;
                archivePickerModal.classList.remove("open");
            }
        });

        // Clear items & Deselect on empty spread click
        clearSpreadItemsBtn.addEventListener("click", () => {
            const hasItems = scrapbookItemsLayer.querySelectorAll(".scrap-item").length > 0;
            if (!hasItems) {
                scrapbookSaveStatus.textContent = "No items to clear";
                return;
            }
            pushUndoSnapshot(captureStudioSnapshot());
            clearScrapbookItemsDOM();
            if (editorMode === "cover") {
                currentCoverMeta.items = [];
            } else {
                const pages = ensureScrapPages();
                const idx = currentScrapMeta.activePageIndex ?? 0;
                pages[idx].items = [];
            }
            scrapbookSaveStatus.textContent = "Items cleared · Undo available";
        });

        scrapbookItemsLayer.addEventListener("pointerdown", (e) => {
            if (e.target === scrapbookItemsLayer) {
                setActiveScrapItem(null);
            }
        });

        // Doodle controls (Markers + Eraser)
        toggleDoodleBtn.addEventListener("click", () => {
            if (isDoodleMode && activeDoodleTool === "eraser") {
                activeDoodleTool = lastDoodleBrush;
                syncDoodleToolButtons();
            } else {
                if (!isDoodleMode && activeDoodleTool === "eraser") {
                    activeDoodleTool = lastDoodleBrush;
                }
                setDoodleMode(!isDoodleMode);
            }
        });

        const syncDoodleSizeLabel = () => {
            if (doodleSizeLabel) {
                doodleSizeLabel.textContent = `${doodleSizeInput.value || 4}px`;
            }
        };
        syncDoodleSizeLabel();
        doodleSizeInput.addEventListener("input", syncDoodleSizeLabel);

        doodleToolSelect.addEventListener("change", () => {
            const picked = (doodleToolSelect.value || "pen") as DoodleBrushTool;
            lastDoodleBrush = picked;
            activeDoodleTool = picked;
            setDoodleMode(true);
        });

        doodleEraserBtn.addEventListener("click", () => {
            if (isDoodleMode && activeDoodleTool === "eraser") {
                activeDoodleTool = lastDoodleBrush;
                syncDoodleToolButtons();
            } else {
                activeDoodleTool = "eraser";
                setDoodleMode(true);
            }
        });

        clearDoodleBtn.addEventListener("click", () => {
            const wasBlank = isCanvasBlank(doodleCanvas);
            if (!wasBlank) {
                pushUndoSnapshot(captureStudioSnapshot());
            }
            isDrawing = false;
            doodleCtx.save();
            doodleCtx.setTransform(1, 0, 0, 1, 0, 0);
            doodleCtx.globalCompositeOperation = "source-over";
            doodleCtx.globalAlpha = 1;
            doodleCtx.shadowBlur = 0;
            doodleCtx.clearRect(0, 0, doodleCanvas.width, doodleCanvas.height);
            doodleCtx.restore();
            if (editorMode === "cover") {
                currentCoverMeta.doodleDataUrl = "";
            } else {
                const pages = ensureScrapPages();
                const idx = currentScrapMeta.activePageIndex ?? 0;
                pages[idx].doodleDataUrl = "";
            }
            scrapbookSaveStatus.textContent = wasBlank ? "No doodles to clear" : "Doodles cleared · Undo available";
        });

        const getCanvasPos = (e: PointerEvent) => {
            const rect = doodleCanvas.getBoundingClientRect();
            const w = rect.width || 1;
            const h = rect.height || 1;
            return {
                x: ((e.clientX - rect.left) / w) * doodleCanvas.width,
                y: ((e.clientY - rect.top) / h) * doodleCanvas.height
            };
        };

        const drawStrokePathSmooth = (ctx: CanvasRenderingContext2D, pts: { x: number; y: number }[]) => {
            ctx.beginPath();
            if (pts.length === 1) {
                ctx.moveTo(pts[0].x, pts[0].y);
                ctx.lineTo(pts[0].x + 0.01, pts[0].y + 0.01);
            } else if (pts.length === 2) {
                ctx.moveTo(pts[0].x, pts[0].y);
                ctx.lineTo(pts[1].x, pts[1].y);
            } else {
                ctx.moveTo(pts[0].x, pts[0].y);
                for (let i = 1; i < pts.length - 1; i++) {
                    const mx = (pts[i].x + pts[i + 1].x) / 2;
                    const my = (pts[i].y + pts[i + 1].y) / 2;
                    ctx.quadraticCurveTo(pts[i].x, pts[i].y, mx, my);
                }
                const last = pts[pts.length - 1];
                ctx.lineTo(last.x, last.y);
            }
            ctx.stroke();
        };

        const drawTexturedBrushSegment = (
            mode: "crayon" | "chalk",
            p1: { x: number; y: number },
            p2: { x: number; y: number }
        ) => {
            const color = doodleColorInput.value || "#c710a0";
            const baseSize = Math.max(1, Number(doodleSizeInput.value || 4));
            const nextRand = () => {
                currentStrokeSeed = (currentStrokeSeed * 1664525 + 1013904223) >>> 0;
                return currentStrokeSeed / 4294967296;
            };

            doodleCtx.save();
            doodleCtx.setTransform(1, 0, 0, 1, 0, 0);
            doodleCtx.globalCompositeOperation = "source-over";
            doodleCtx.fillStyle = color;
            doodleCtx.strokeStyle = color;
            doodleCtx.lineCap = "round";
            doodleCtx.lineJoin = "round";

            if (mode === "crayon") {
                // Rich waxy core + dense wax paper-tooth grain
                doodleCtx.globalAlpha = 0.56;
                doodleCtx.lineWidth = Math.max(3.5, baseSize * 1.45);
                doodleCtx.beginPath();
                doodleCtx.moveTo(p1.x, p1.y);
                doodleCtx.lineTo(p2.x + 0.01, p2.y + 0.01);
                doodleCtx.stroke();

                const radius = Math.max(3.5, baseSize * 1.15);
                const dist = Math.hypot(p2.x - p1.x, p2.y - p1.y);
                const steps = Math.max(1, Math.ceil(dist / 2));
                const grainCount = Math.min(26, Math.max(12, Math.round(baseSize * 2.2)));
                for (let s = 0; s < steps; s++) {
                    const t = steps === 1 ? 0 : s / steps;
                    const cx = p1.x + (p2.x - p1.x) * t;
                    const cy = p1.y + (p2.y - p1.y) * t;
                    for (let g = 0; g < grainCount; g++) {
                        const ang = nextRand() * Math.PI * 2;
                        const rad = Math.sqrt(nextRand()) * radius;
                        doodleCtx.globalAlpha = 0.42 + nextRand() * 0.46;
                        const dotSz = Math.max(1.4, baseSize * 0.25 + nextRand() * 1.8);
                        doodleCtx.fillRect(
                            cx + Math.cos(ang) * rad - dotSz * 0.5,
                            cy + Math.sin(ang) * rad - dotSz * 0.5,
                            dotSz,
                            dotSz
                        );
                    }
                }
            } else {
                // Soft powdery matte chalk core + fine dust speckles
                doodleCtx.globalAlpha = 0.28;
                doodleCtx.shadowColor = color;
                doodleCtx.shadowBlur = 2.5;
                doodleCtx.lineWidth = Math.max(4.5, baseSize * 1.75);
                doodleCtx.beginPath();
                doodleCtx.moveTo(p1.x, p1.y);
                doodleCtx.lineTo(p2.x + 0.01, p2.y + 0.01);
                doodleCtx.stroke();

                doodleCtx.shadowBlur = 0;
                const radius = Math.max(4.5, baseSize * 1.45);
                const dist = Math.hypot(p2.x - p1.x, p2.y - p1.y);
                const steps = Math.max(1, Math.ceil(dist / 2));
                const dustCount = Math.min(34, Math.max(16, Math.round(baseSize * 2.8)));
                for (let s = 0; s < steps; s++) {
                    const t = steps === 1 ? 0 : s / steps;
                    const cx = p1.x + (p2.x - p1.x) * t;
                    const cy = p1.y + (p2.y - p1.y) * t;
                    for (let g = 0; g < dustCount; g++) {
                        const ang = nextRand() * Math.PI * 2;
                        const rad = Math.pow(nextRand(), 0.72) * radius;
                        doodleCtx.globalAlpha = 0.26 + nextRand() * 0.5;
                        const dotSz = 1.1 + nextRand() * Math.max(1.6, baseSize * 0.24);
                        doodleCtx.beginPath();
                        doodleCtx.arc(cx + Math.cos(ang) * rad, cy + Math.sin(ang) * rad, dotSz * 0.5, 0, Math.PI * 2);
                        doodleCtx.fill();
                    }
                }
            }

            doodleCtx.restore();
        };

        const renderActiveDoodleStroke = () => {
            if (currentStrokePoints.length === 0) return;
            doodleCtx.save();
            doodleCtx.setTransform(1, 0, 0, 1, 0, 0);
            doodleCtx.globalCompositeOperation = "source-over";
            doodleCtx.globalAlpha = 1;
            doodleCtx.shadowBlur = 0;
            doodleCtx.clearRect(0, 0, doodleCanvas.width, doodleCanvas.height);
            doodleCtx.drawImage(strokeBaseCanvas, 0, 0);

            const color = doodleColorInput.value || "#c710a0";
            const baseSize = Math.max(1, Number(doodleSizeInput.value || 4));

            if (activeDoodleTool === "eraser") {
                doodleCtx.globalCompositeOperation = "destination-out";
                doodleCtx.strokeStyle = "rgba(0,0,0,1)";
                doodleCtx.lineWidth = Math.max(8, baseSize * 2.4);
                doodleCtx.lineCap = "round";
                doodleCtx.lineJoin = "round";
                drawStrokePathSmooth(doodleCtx, currentStrokePoints);
            } else if (activeDoodleTool === "highlighter") {
                doodleCtx.globalAlpha = 0.36;
                doodleCtx.strokeStyle = color;
                doodleCtx.lineWidth = Math.max(10, baseSize * 3.2);
                doodleCtx.lineCap = "butt";
                doodleCtx.lineJoin = "round";
                drawStrokePathSmooth(doodleCtx, currentStrokePoints);
            } else if (activeDoodleTool === "marker") {
                doodleCtx.globalAlpha = 0.92;
                doodleCtx.strokeStyle = color;
                doodleCtx.lineWidth = Math.max(5, baseSize * 2.0);
                doodleCtx.lineCap = "round";
                doodleCtx.lineJoin = "round";
                drawStrokePathSmooth(doodleCtx, currentStrokePoints);
            } else if (activeDoodleTool === "glow") {
                doodleCtx.globalAlpha = 0.95;
                doodleCtx.strokeStyle = color;
                doodleCtx.lineWidth = Math.max(2.5, baseSize * 1.15);
                doodleCtx.lineCap = "round";
                doodleCtx.lineJoin = "round";
                doodleCtx.shadowColor = color;
                doodleCtx.shadowBlur = Math.max(10, baseSize * 2.4);
                drawStrokePathSmooth(doodleCtx, currentStrokePoints);
            } else {
                doodleCtx.globalAlpha = 1;
                doodleCtx.strokeStyle = color;
                doodleCtx.lineWidth = baseSize;
                doodleCtx.lineCap = "round";
                doodleCtx.lineJoin = "round";
                drawStrokePathSmooth(doodleCtx, currentStrokePoints);
            }
            doodleCtx.restore();
        };

        doodleCanvas.addEventListener("pointerdown", (e) => {
            if (!isDoodleMode) return;
            const spreadRect = scrapbookSpread.getBoundingClientRect();
            if (
                spreadRect.width > 10 &&
                spreadRect.height > 10 &&
                (Math.abs(doodleCanvas.width - Math.round(spreadRect.width)) > 1 ||
                    Math.abs(doodleCanvas.height - Math.round(spreadRect.height)) > 1)
            ) {
                resizeDoodleCanvasPreserve();
            }
            try {
                doodleCanvas.setPointerCapture(e.pointerId);
            } catch {
                // Ignore if pointer capture is unsupported
            }
            preDoodleSnapshot = captureStudioSnapshot();
            isDrawing = true;
            currentStrokeSeed = (Date.now() & 0xffffff) || 1;
            const pos = getCanvasPos(e);
            currentStrokePoints = [pos];
            if (activeDoodleTool === "crayon" || activeDoodleTool === "chalk") {
                drawTexturedBrushSegment(activeDoodleTool, pos, pos);
            } else {
                strokeBaseCanvas.width = doodleCanvas.width || 1;
                strokeBaseCanvas.height = doodleCanvas.height || 1;
                strokeBaseCtx.clearRect(0, 0, strokeBaseCanvas.width, strokeBaseCanvas.height);
                strokeBaseCtx.drawImage(doodleCanvas, 0, 0);
                renderActiveDoodleStroke();
            }
        });

        doodleCanvas.addEventListener("pointermove", (e) => {
            if (!isDoodleMode || !isDrawing) return;
            const pos = getCanvasPos(e);
            const prev = currentStrokePoints[currentStrokePoints.length - 1] || pos;
            currentStrokePoints.push(pos);
            if (activeDoodleTool === "crayon" || activeDoodleTool === "chalk") {
                drawTexturedBrushSegment(activeDoodleTool, prev, pos);
            } else {
                renderActiveDoodleStroke();
            }
        });

        const finishDoodleStroke = () => {
            if (isDrawing) {
                isDrawing = false;
                currentStrokePoints = [];
                if (preDoodleSnapshot) {
                    pushUndoSnapshot(preDoodleSnapshot);
                    preDoodleSnapshot = null;
                }
            }
        };

        window.addEventListener("pointerup", finishDoodleStroke);
        window.addEventListener("pointercancel", finishDoodleStroke);

        if (typeof ResizeObserver !== "undefined") {
            const spreadObserver = new ResizeObserver(() => {
                if (scrapbookModal.classList.contains("open") && !isDrawing) {
                    const r = scrapbookSpread.getBoundingClientRect();
                    if (
                        r.width > 10 &&
                        r.height > 10 &&
                        (Math.abs(doodleCanvas.width - Math.round(r.width)) > 1 ||
                            Math.abs(doodleCanvas.height - Math.round(r.height)) > 1)
                    ) {
                        resizeDoodleCanvasPreserve();
                    }
                }
            });
            spreadObserver.observe(scrapbookSpread);
        }

        window.addEventListener("resize", () => {
            if (scrapbookModal.classList.contains("open")) {
                resizeDoodleCanvasPreserve();
            }
        });

        // Save Entry from main view
        document.getElementById("save-entry-button")!.addEventListener("click", async () => {
            await saveCurrentEntryToSupabase(false);
        });

        // Delete Entry (two-click inline confirm so iframe never blocks it)
        const deleteEntryBtn = document.getElementById("delete-entry-button") as HTMLButtonElement;
        let deleteEntryConfirmTimer: any = null;
        deleteEntryBtn.addEventListener("click", async () => {
            if (!currentUser || !entries[currentDateKey]) {
                return;
            }

            if (deleteEntryBtn.dataset.confirmPending !== "1") {
                deleteEntryBtn.dataset.confirmPending = "1";
                deleteEntryBtn.innerHTML = "<i class='bx bx-check'></i> Confirm Delete?";
                clearTimeout(deleteEntryConfirmTimer);
                deleteEntryConfirmTimer = setTimeout(() => {
                    deleteEntryBtn.dataset.confirmPending = "";
                    deleteEntryBtn.innerHTML = "<i class='bx bx-trash'></i> Delete";
                }, 3200);
                return;
            }

            clearTimeout(deleteEntryConfirmTimer);
            deleteEntryBtn.dataset.confirmPending = "";
            deleteEntryBtn.innerHTML = "<i class='bx bx-trash'></i> Delete";

            const { error } = await supabase
                .from("diary_entries")
                .delete()
                .eq("user_id", currentUser.id)
                .eq("entry_date", currentDateKey);

            if (error) {
                console.error("Failed to delete entry:", error.message);
                return;
            }

            delete entries[currentDateKey];
            quill.setText("");
            currentCoverMeta = {
                title: "My Day",
                subtitle: "Little moments & memories",
                style: "cover-minimal-pink",
                sticker: "🎀",
                showPlaque: true,
                items: [],
                doodleDataUrl: ""
            };
            currentScrapMeta = {
                heading: "",
                paper: "paper-grid",
                items: [],
                doodleDataUrl: "",
                pages: makeDefaultPages(),
                activePageIndex: 0
            };
            syncCoverInputsFromState(currentDateKey);
            renderEntriesList(searchInput.value.trim());
            renderCalendar();
        });

        // Search
        searchInput.addEventListener("input", () => {
            renderEntriesList(searchInput.value.trim());
        });

        // Calendar Navigation
        document.getElementById("prev-month")!.addEventListener("click", () => {
            calendarViewDate.setMonth(calendarViewDate.getMonth() - 1);
            renderCalendar();
        });

        document.getElementById("next-month")!.addEventListener("click", () => {
            calendarViewDate.setMonth(calendarViewDate.getMonth() + 1);
            renderCalendar();
        });

        // Photo & Video Uploads
        (document.getElementById("photoUpload") as HTMLInputElement).addEventListener("change", (e) => {
            const input = e.target as HTMLInputElement;
            handleMediaUpload(input.files, "photos");
            input.value = "";
        });

        (document.getElementById("videoUpload") as HTMLInputElement).addEventListener("change", (e) => {
            const input = e.target as HTMLInputElement;
            handleMediaUpload(input.files, "videos");
            input.value = "";
        });

        // Lightbox Viewer
        const viewer = document.getElementById("memoryViewer")!;
        const viewerClose = document.getElementById("memoryViewerClose")!;
        viewerClose.addEventListener("click", () => {
            viewer.classList.remove("open");
            viewer.setAttribute("aria-hidden", "true");
            document.getElementById("memoryViewerContent")!.innerHTML = "";
        });
        viewer.addEventListener("click", (e) => {
            if (e.target === viewer) viewerClose.click();
        });
    }

    // --- MUSIC PLAYER (BUILT-IN AMBIENT + PERSISTENT SUPABASE MUSIC) ---
    function initMusicPlayer() {
        const audio = document.getElementById("bg-music-audio") as HTMLAudioElement;
        const playBtn = document.getElementById("music-play-btn")!;
        const playIcon = document.getElementById("music-play-icon")!;
        const prevBtn = document.getElementById("music-prev-btn")!;
        const nextBtn = document.getElementById("music-next-btn")!;
        const uploadInput = document.getElementById("music-upload-input") as HTMLInputElement;
        const trackTitle = document.getElementById("music-track-title")!;
        const trackSource = document.getElementById("music-track-source")!;
        const eqBars = document.getElementById("music-eq-bars")!;
        const currentTimeEl = document.getElementById("music-current-time")!;
        const durationEl = document.getElementById("music-duration")!;
        const scrubber = document.getElementById("music-scrubber")!;
        const scrubberFill = document.getElementById("music-scrubber-fill")!;
        const openPlaylistBtn = document.getElementById("open-playlist-btn")!;
        const closePlaylistBtn = document.getElementById("close-playlist-btn")!;
        const playlistModal = document.getElementById("playlist-modal")!;
        const playlistList = document.getElementById("playlist-list")!;

        interface TrackItem {
            title: string;
            source: string;
            builtin: boolean;
            url?: string;
            storagePath?: string;
        }

        const builtinTrack: TrackItem = {
            title: "Lilac Rain & Warm Pads",
            source: "Soft Ambient • Built-in",
            builtin: true
        };

        let playlist: TrackItem[] = [builtinTrack];
        let currentTrackIndex = 0;
        let isPlaying = false;
        let audioCtx: AudioContext | null = null;
        let ambientInterval: any = null;
        let builtinSeconds = 0;
        let builtinTimer: any = null;

        function formatTime(sec: number) {
            if (!isFinite(sec) || sec < 0) return "0:00";
            const m = Math.floor(sec / 60);
            const s = Math.floor(sec % 60);
            return `${m}:${String(s).padStart(2, "0")}`;
        }

        function stopBuiltinAmbient() {
            if (ambientInterval) {
                clearInterval(ambientInterval);
                ambientInterval = null;
            }
            if (builtinTimer) {
                clearInterval(builtinTimer);
                builtinTimer = null;
            }
        }

        function startBuiltinAmbient() {
            stopBuiltinAmbient();
            if (!audioCtx) {
                const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
                audioCtx = new AudioCtx();
            }
            if (audioCtx.state === "suspended") audioCtx.resume();

            const chords = [
                [261.63, 329.63, 392.0, 493.88],
                [220.0, 261.63, 329.63, 392.0],
                [174.61, 220.0, 261.63, 349.23],
                [196.0, 246.94, 293.66, 392.0]
            ];
            let step = 0;

            const playPadChord = () => {
                if (!isPlaying || !audioCtx) return;
                const now = audioCtx.currentTime;
                const notes = chords[step % chords.length];
                step++;
                notes.forEach((freq) => {
                    if (!audioCtx) return;
                    const osc = audioCtx.createOscillator();
                    const gain = audioCtx.createGain();
                    osc.type = "sine";
                    osc.frequency.setValueAtTime(freq, now);
                    gain.gain.setValueAtTime(0.0001, now);
                    gain.gain.exponentialRampToValueAtTime(0.025, now + 0.8);
                    gain.gain.exponentialRampToValueAtTime(0.0001, now + 3.8);
                    osc.connect(gain);
                    gain.connect(audioCtx.destination);
                    osc.start(now);
                    osc.stop(now + 4.0);
                });
            };

            playPadChord();
            ambientInterval = setInterval(playPadChord, 4000);
            durationEl.textContent = "∞";

            builtinTimer = setInterval(() => {
                builtinSeconds++;
                currentTimeEl.textContent = formatTime(builtinSeconds);
                scrubberFill.style.width = `${(builtinSeconds % 60) * (100 / 60)}%`;
            }, 1000);
        }

        function updatePlayUI(playing: boolean) {
            isPlaying = playing;
            playIcon.className = playing ? "bx bx-pause" : "bx bx-play";
            eqBars.classList.toggle("playing", playing);
        }

        function loadTrack(index: number, autoPlay = false) {
            currentTrackIndex = ((index % playlist.length) + playlist.length) % playlist.length;
            const track = playlist[currentTrackIndex];
            trackTitle.textContent = track.title;
            trackSource.textContent = track.source;
            scrubberFill.style.width = "0%";
            currentTimeEl.textContent = "0:00";

            stopBuiltinAmbient();
            audio.pause();
            audio.removeAttribute("src");

            if (track.builtin) {
                durationEl.textContent = "∞";
                if (autoPlay) {
                    updatePlayUI(true);
                    startBuiltinAmbient();
                } else {
                    updatePlayUI(false);
                }
            } else if (track.url) {
                audio.src = track.url;
                durationEl.textContent = "0:00";
                if (autoPlay) {
                    audio.play().then(() => updatePlayUI(true)).catch(() => updatePlayUI(false));
                } else {
                    updatePlayUI(false);
                }
            }
            renderPlaylist();
        }

        function renderPlaylist() {
            playlistList.innerHTML = "";
            playlist.forEach((track, idx) => {
                const li = document.createElement("li");
                li.className = "playlist-item" + (idx === currentTrackIndex ? " active" : "");

                const span = document.createElement("span");
                span.textContent = track.title;
                span.style.flex = "1";
                span.style.cursor = "pointer";
                span.addEventListener("click", () => {
                    loadTrack(idx, true);
                    playlistModal.classList.remove("open");
                });

                li.appendChild(span);

                if (!track.builtin && track.storagePath) {
                    const delBtn = document.createElement("button");
                    delBtn.type = "button";
                    delBtn.title = "Remove song";
                    delBtn.innerHTML = "<i class='bx bx-trash'></i>";
                    delBtn.style.background = "none";
                    delBtn.style.border = "none";
                    delBtn.style.cursor = "pointer";
                    delBtn.style.color = "inherit";
                    delBtn.addEventListener("click", async (e) => {
                        e.stopPropagation();
                        if (!currentUser) return;
                        if (delBtn.dataset.confirmPending !== "1") {
                            delBtn.dataset.confirmPending = "1";
                            delBtn.textContent = "Confirm?";
                            delBtn.style.fontSize = "11px";
                            setTimeout(() => {
                                if (delBtn.isConnected) {
                                    delBtn.dataset.confirmPending = "";
                                    delBtn.innerHTML = "<i class='bx bx-trash'></i>";
                                }
                            }, 3000);
                            return;
                        }
                        const { error } = await supabase.storage
                            .from(MEDIA_BUCKET)
                            .remove([track.storagePath!]);
                        if (error) {
                            console.error("Could not delete song:", error.message);
                            return;
                        }
                        await loadSavedMusic();
                    });
                    li.appendChild(delBtn);
                } else {
                    const icon = document.createElement("i");
                    icon.className = `bx ${idx === currentTrackIndex && isPlaying ? "bx-volume-full" : "bx-play"}`;
                    icon.addEventListener("click", () => {
                        loadTrack(idx, true);
                        playlistModal.classList.remove("open");
                    });
                    li.appendChild(icon);
                }

                playlistList.appendChild(li);
            });
        }

        async function loadSavedMusic() {
            if (!currentUser) return;

            const { data: files, error } = await supabase.storage
                .from(MEDIA_BUCKET)
                .list(`${currentUser.id}/music`, {
                    limit: 100,
                    sortBy: { column: "created_at", order: "desc" }
                });

            if (error) {
                console.error("Failed to load saved music:", error);
                playlist = [builtinTrack];
                loadTrack(0, false);
                return;
            }

            const validFiles = (files || []).filter((f) => f.name && !f.name.startsWith("."));
            const savedTracks: TrackItem[] = validFiles.map((file) => {
                const storagePath = `${currentUser.id}/music/${file.name}`;
                const { data: urlData } = supabase.storage.from(MEDIA_BUCKET).getPublicUrl(storagePath);
                const cleanTitle = file.name
                    .replace(/^\d+-/, "")
                    .replace(/\.[^/.]+$/, "")
                    .replaceAll("_", " ");

                return {
                    title: cleanTitle || file.name,
                    source: "Saved in Lilacache",
                    url: urlData.publicUrl,
                    storagePath,
                    builtin: false
                };
            });

            playlist = [builtinTrack, ...savedTracks];
            loadTrack(0, false);
        }

        function resetMusicPlayer() {
            stopBuiltinAmbient();
            audio.pause();
            audio.removeAttribute("src");
            updatePlayUI(false);
            playlist = [builtinTrack];
            loadTrack(0, false);
        }

        loadSavedMusicFn = loadSavedMusic;
        resetMusicPlayerFn = resetMusicPlayer;

        playBtn.addEventListener("click", () => {
            const track = playlist[currentTrackIndex];
            if (isPlaying) {
                stopBuiltinAmbient();
                audio.pause();
                updatePlayUI(false);
            } else {
                if (track.builtin) {
                    updatePlayUI(true);
                    startBuiltinAmbient();
                } else {
                    audio.play().then(() => updatePlayUI(true)).catch((err) => alert("Could not play audio: " + err.message));
                }
            }
            renderPlaylist();
        });

        prevBtn.addEventListener("click", () => loadTrack(currentTrackIndex - 1, isPlaying));
        nextBtn.addEventListener("click", () => loadTrack(currentTrackIndex + 1, isPlaying));

        uploadInput.addEventListener("change", async (e) => {
            const input = e.target as HTMLInputElement;
            const files = Array.from(input.files || []);
            if (!files.length) return;

            if (!currentUser) {
                alert("Please log in first to save music to your account.");
                input.value = "";
                return;
            }

            for (const file of files) {
                const safeName = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, "_")}`;
                const filePath = `${currentUser.id}/music/${safeName}`;

                const { error } = await supabase.storage
                    .from(MEDIA_BUCKET)
                    .upload(filePath, file, { cacheControl: "3600", upsert: false });

                if (error) {
                    alert(`Failed to save ${file.name}: ${error.message}`);
                }
            }

            await loadSavedMusic();
            if (playlist.length > 1) {
                loadTrack(1, true);
            }
            input.value = "";
        });

        audio.addEventListener("timeupdate", () => {
            if (!audio.duration) return;
            currentTimeEl.textContent = formatTime(audio.currentTime);
            durationEl.textContent = formatTime(audio.duration);
            scrubberFill.style.width = `${(audio.currentTime / audio.duration) * 100}%`;
        });

        audio.addEventListener("ended", () => loadTrack(currentTrackIndex + 1, true));

        scrubber.addEventListener("click", (e) => {
            const track = playlist[currentTrackIndex];
            if (track.builtin || !audio.duration) return;
            const rect = scrubber.getBoundingClientRect();
            const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
            audio.currentTime = ratio * audio.duration;
        });

        openPlaylistBtn.addEventListener("click", () => {
            renderPlaylist();
            playlistModal.classList.add("open");
        });
        closePlaylistBtn.addEventListener("click", () => playlistModal.classList.remove("open"));
        playlistModal.addEventListener("click", (e) => {
            if (e.target === playlistModal) playlistModal.classList.remove("open");
        });

        loadTrack(0, false);
    }

    // --- ENTRIES & MOOD ---
    function loadEntryForDate(dateKey: string) {
        currentDateKey = dateKey;
        if (entries[dateKey]) {
            const unpacked = unpackContent(entries[dateKey].content, dateKey);
            quill.root.innerHTML = unpacked.html;
            selectedMood = entries[dateKey].mood || "happy";
            currentCoverMeta = unpacked.cover;
            currentScrapMeta = unpacked.scrap;
        } else {
            quill.setText("");
            selectedMood = "happy";
            currentCoverMeta = {
                title: "My Day",
                subtitle: "Little moments & memories",
                style: "cover-minimal-pink",
                sticker: "🎀",
                showPlaque: true,
                items: [],
                doodleDataUrl: ""
            };
            currentScrapMeta = {
                heading: "",
                paper: "paper-grid",
                items: [],
                doodleDataUrl: "",
                pages: makeDefaultPages(),
                activePageIndex: 0
            };
        }
        highlightSelectedMoodButton(selectedMood);
        syncCoverInputsFromState(dateKey);
        renderEntriesList(searchInput.value.trim());
    }

    function highlightSelectedMoodButton(mood: string) {
        moodButtons.forEach((button) => {
            if (button.getAttribute("data-mode") === mood) {
                button.classList.add("selected");
                selectedModeText.textContent = button.getAttribute("title") || "";
            } else {
                button.classList.remove("selected");
            }
        });
    }

    function buildMiniCoverItemElement(itemData: ScrapItem): HTMLElement {
        const el = document.createElement("div");
        el.className = `scrap-item scrap-${itemData.type}`;
        el.style.left = `${itemData.x ?? 40}px`;
        el.style.top = `${itemData.y ?? 40}px`;
        el.style.zIndex = String(itemData.zIndex ?? 7);
        el.style.transform = `rotate(${itemData.rotate ?? 0}deg) scale(${itemData.scale ?? 1})`;

        if (itemData.type === "sticker") {
            const span = document.createElement("span");
            span.textContent = itemData.value || "🎀";
            el.appendChild(span);
        } else if (itemData.type === "img-sticker" || itemData.type === "paper-scrap") {
            el.style.width = `${itemData.width || 110}px`;
            const img = document.createElement("img");
            img.src = itemData.src || "";
            img.alt = "";
            el.appendChild(img);
        } else if (itemData.type === "cutout-word") {
            const wrap = document.createElement("div");
            wrap.className = "cutout-word-letters";
            const variants = itemData.variants ? [...itemData.variants] : [];
            renderCutoutWordLetters(wrap, itemData.text || "Note", variants);
            el.appendChild(wrap);
        } else if (itemData.type === "note") {
            const noteDiv = document.createElement("div");
            noteDiv.className = "scrap-note-text";
            noteDiv.textContent = itemData.text || "";
            el.appendChild(noteDiv);
            applyNoteStyleToElement(el, noteDiv, itemData.noteStyle || "butter");
        } else if (itemData.type === "decor-card") {
            const preset = DECOR_CARDS.find((c) => c.id === itemData.cardPresetId) || DECOR_CARDS[0];
            el.style.width = `${preset.defaultWidth}px`;
            const bgImg = document.createElement("img");
            bgImg.className = "scrap-decor-card-bg";
            bgImg.src = preset.src;
            bgImg.alt = "";
            el.appendChild(bgImg);
            if (itemData.photoSrc) {
                const slot = document.createElement("div");
                slot.className = "decor-card-photo-slot has-photo";
                slot.style.left = `${preset.photoBox.leftPct}%`;
                slot.style.top = `${preset.photoBox.topPct}%`;
                slot.style.width = `${preset.photoBox.widthPct}%`;
                slot.style.height = `${preset.photoBox.heightPct}%`;
                const pImg = document.createElement("img");
                pImg.src = itemData.photoSrc;
                pImg.alt = "";
                slot.appendChild(pImg);
                el.appendChild(slot);
            }
            const fieldsData = itemData.cardFields || {};
            preset.fields.forEach((f) => {
                const fieldEl = document.createElement("div");
                fieldEl.className = "decor-card-field";
                fieldEl.style.left = `${f.leftPct}%`;
                fieldEl.style.top = `${f.topPct}%`;
                fieldEl.style.width = `${f.widthPct}%`;
                fieldEl.style.fontSize = `${f.fontSizePx ?? 10}px`;
                fieldEl.textContent = fieldsData[f.key] || "";
                el.appendChild(fieldEl);
            });
        } else if (itemData.type === "lined-card") {
            const tape = document.createElement("div");
            tape.className = "lined-card-tape";
            tape.textContent = itemData.cardTitle || "My Feeling";
            const body = document.createElement("div");
            body.className = "lined-card-body";
            body.textContent = itemData.text || "";
            el.appendChild(tape);
            el.appendChild(body);
        } else if (itemData.type === "todo-card") {
            const titleDiv = document.createElement("div");
            titleDiv.className = "todo-card-title";
            titleDiv.textContent = itemData.cardTitle || "To Do List";
            el.appendChild(titleDiv);
        } else if (itemData.type === "calendar-card") {
            const title = document.createElement("span");
            title.className = "mini-cal-title";
            title.textContent = new Date(
                itemData.calYear ?? new Date().getFullYear(),
                itemData.calMonth ?? new Date().getMonth()
            ).toLocaleDateString("en-US", { month: "short", year: "numeric" });
            el.appendChild(title);
        } else if (itemData.type === "cutout") {
            const framePreset = PHOTO_FRAMES.find((f) => f.id === (itemData.frameId || "classic")) || PHOTO_FRAMES[0];
            const photos =
                itemData.photos && itemData.photos.length
                    ? itemData.photos
                    : itemData.src
                    ? [itemData.src]
                    : [];
            if (!framePreset.src) {
                if (itemData.decor && itemData.decor !== "none") {
                    el.classList.add(`decor-${itemData.decor}`);
                }
                const img = document.createElement("img");
                img.src = photos[0] || "";
                img.alt = "";
                el.appendChild(img);
                const cap = document.createElement("div");
                cap.className = "scrap-cutout-caption";
                cap.textContent = itemData.caption || "Memories ♡";
                el.appendChild(cap);
            } else {
                el.classList.add("has-frame");
                el.style.width = `${framePreset.defaultWidth}px`;
                const stage = document.createElement("div");
                stage.className = "scrap-frame-stage";
                stage.style.aspectRatio = `${framePreset.aspectW} / ${framePreset.aspectH}`;
                framePreset.slots.forEach((slot, idx) => {
                    const slotEl = document.createElement("div");
                    slotEl.className = "scrap-frame-slot" + (photos[idx] ? " has-photo" : "");
                    slotEl.style.left = `${slot.leftPct}%`;
                    slotEl.style.top = `${slot.topPct}%`;
                    slotEl.style.width = `${slot.widthPct}%`;
                    slotEl.style.height = `${slot.heightPct}%`;
                    if (photos[idx]) {
                        const pImg = document.createElement("img");
                        pImg.className = "scrap-frame-slot-img";
                        pImg.src = photos[idx];
                        pImg.alt = "";
                        slotEl.appendChild(pImg);
                    }
                    stage.appendChild(slotEl);
                });
                const overlayImg = document.createElement("img");
                overlayImg.className = "scrap-frame-overlay";
                overlayImg.src = framePreset.src;
                overlayImg.alt = "";
                stage.appendChild(overlayImg);
                el.appendChild(stage);
            }
        }

        return el;
    }

    function buildMiniCoverDecorElement(cover: CoverMeta): HTMLElement | null {
        const items = cover.items || [];
        const doodle = cover.doodleDataUrl || "";
        if (items.length === 0 && !doodle) return null;

        const layer = document.createElement("div");
        layer.className = "cover-mini-decor-layer";

        const inner = document.createElement("div");
        inner.className = "cover-mini-decor-inner";

        items.forEach((item) => {
            inner.appendChild(buildMiniCoverItemElement(item));
        });

        if (doodle) {
            const doodleImg = document.createElement("img");
            doodleImg.className = "cover-mini-doodle";
            doodleImg.src = doodle;
            doodleImg.alt = "";
            inner.appendChild(doodleImg);
        }

        layer.appendChild(inner);
        return layer;
    }

    function renderEntriesList(filter = "") {
        const query = filter.toLowerCase();
        const keys = Object.keys(entries)
            .sort((a, b) => b.localeCompare(a))
            .filter((dateKey) => {
                if (!query) return true;
                const unpacked = unpackContent(entries[dateKey].content, dateKey);
                const temp = document.createElement("div");
                temp.innerHTML = unpacked.html;
                const text = (temp.textContent || "").toLowerCase();
                const coverText = `${unpacked.cover.title || ""} ${unpacked.cover.subtitle || ""}`.toLowerCase();
                return dateKey.includes(query) || text.includes(query) || coverText.includes(query);
            });

        entryCountSpan.textContent = `${keys.length} ${keys.length === 1 ? "entry" : "entries"}`;
        entriesListContainer.innerHTML = "";

        if (keys.length === 0) {
            entriesListContainer.innerHTML = `<div class="no-entries">${
                query ? "No matching entries found." : "Write your first diary entry above!"
            }</div>`;
            return;
        }

        keys.forEach((dateKey) => {
            const unpacked = unpackContent(entries[dateKey].content, dateKey);
            const temp = document.createElement("div");
            temp.innerHTML = unpacked.html;
            const plainPreview = (temp.textContent || "").trim() || unpacked.cover.subtitle || "Notebook Entry";
            const pageCount = unpacked.scrap.pages?.length || 1;
            const pageLabel = pageCount > 1 ? ` • ${pageCount}p` : "";

            const card = document.createElement("div");
            card.className = "entry-cover-card" + (dateKey === currentDateKey ? " selected-entry" : "");
            card.innerHTML = `
                <div class="notebook-cover ${escapeHtml(unpacked.cover.style || "cover-minimal-pink")}">
                    <div class="notebook-spirals"></div>
                    <div class="notebook-cover-inner"${unpacked.cover.showPlaque === false ? ' style="display: none;"' : ""}>
                        <span class="cover-date-tag">${escapeHtml(dateKey)}</span>
                        <div class="cover-sticker-badge">${escapeHtml(unpacked.cover.sticker || "🎀")}</div>
                        <h5 class="cover-title-text">${escapeHtml(unpacked.cover.title || dateKey)}</h5>
                        <p class="cover-sub-text">${escapeHtml(unpacked.cover.subtitle || "")}</p>
                    </div>
                </div>
                <div class="entry-card-meta">
                    <span class="entry-card-date">${escapeHtml(dateKey)} • ${escapeHtml(entries[dateKey].mood || "happy")}${escapeHtml(pageLabel)}</span>
                    <span class="entry-card-preview">${escapeHtml(plainPreview)}</span>
                </div>
            `;

            const miniDecor = buildMiniCoverDecorElement(unpacked.cover);
            if (miniDecor) {
                card.querySelector(".notebook-cover")?.appendChild(miniDecor);
            }

            card.addEventListener("click", () => {
                loadEntryForDate(dateKey);
                renderCalendar();
                openScrapbookModal("page");
            });
            entriesListContainer.appendChild(card);
        });
    }

    // --- CALENDAR ---
    function renderCalendar() {
        const calendarGrid = document.getElementById("calendar-grid")!;
        const monthYearLabel = document.getElementById("calendar-month-year")!;
        const year = calendarViewDate.getFullYear();
        const month = calendarViewDate.getMonth();

        monthYearLabel.textContent = new Date(year, month).toLocaleDateString("en-US", {
            month: "long",
            year: "numeric"
        });

        calendarGrid.innerHTML = "";

        const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
        weekdays.forEach((dayName) => {
            const headerCell = document.createElement("div");
            headerCell.style.fontWeight = "600";
            headerCell.style.fontSize = "11px";
            headerCell.style.opacity = "0.75";
            headerCell.textContent = dayName;
            calendarGrid.appendChild(headerCell);
        });

        const firstDayIndex = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();

        for (let i = 0; i < firstDayIndex; i++) {
            calendarGrid.appendChild(document.createElement("div"));
        }

        for (let day = 1; day <= daysInMonth; day++) {
            const dateKey = formatDateKey(new Date(year, month, day));
            const cell = document.createElement("div");
            cell.className = "calendar-day";
            cell.textContent = String(day);

            if (dateKey === currentDateKey) cell.classList.add("active");
            if (entries[dateKey]) cell.classList.add("has-entry");

            cell.addEventListener("click", () => {
                loadEntryForDate(dateKey);
                renderCalendar();
            });

            calendarGrid.appendChild(cell);
        }
    }

    // --- PHOTOS & VIDEOS ---
    async function handleMediaUpload(fileList: FileList | null, folder: "photos" | "videos") {
        if (!currentUser || !fileList || fileList.length === 0) return;

        for (const file of Array.from(fileList)) {
            const safeName = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, "_")}`;
            const filePath = `${currentUser.id}/${folder}/${safeName}`;

            const { error } = await supabase.storage
                .from(MEDIA_BUCKET)
                .upload(filePath, file, { cacheControl: "3600", upsert: false });

            if (error) {
                alert(`Failed to upload ${file.name}: ${error.message}`);
            }
        }

        await loadMediaGallery();
    }

    async function loadMediaGallery() {
        if (!currentUser) return;
        await Promise.all([
            renderFolderGallery("photos", "photoGallery", "image"),
            renderFolderGallery("videos", "videoGallery", "video")
        ]);
    }

    async function renderFolderGallery(folder: "photos" | "videos", containerId: string, type: "image" | "video") {
        const container = document.getElementById(containerId)!;
        container.innerHTML = "";

        const { data: files, error } = await supabase.storage
            .from(MEDIA_BUCKET)
            .list(`${currentUser.id}/${folder}`, {
                limit: 100,
                sortBy: { column: "created_at", order: "desc" }
            });

        if (error) {
            container.innerHTML = `<div class="memory-empty">Could not load ${folder}: ${escapeHtml(error.message)}</div>`;
            return;
        }

        const validFiles = (files || []).filter((f) => f.name && !f.name.startsWith("."));
        if (type === "image") {
            archivePhotoUrls = [];
        }
        if (validFiles.length === 0) {
            container.innerHTML = `<div class="memory-empty">No ${folder} uploaded yet.</div>`;
            return;
        }

        for (const file of validFiles) {
            const fullPath = `${currentUser.id}/${folder}/${file.name}`;
            const { data: urlData } = supabase.storage.from(MEDIA_BUCKET).getPublicUrl(fullPath);
            const publicUrl = urlData.publicUrl;
            if (type === "image") {
                archivePhotoUrls.push(publicUrl);
            }

            const item = document.createElement("div");
            item.className = "memory-item";

            const removeBtn = document.createElement("button");
            removeBtn.type = "button";
            removeBtn.className = "memory-remove";
            removeBtn.title = "Delete";
            removeBtn.innerHTML = "&times;";
            removeBtn.addEventListener("click", async (e) => {
                e.stopPropagation();
                if (removeBtn.dataset.confirmPending !== "1") {
                    removeBtn.dataset.confirmPending = "1";
                    removeBtn.textContent = "✓";
                    removeBtn.title = "Click again to delete";
                    setTimeout(() => {
                        if (removeBtn.isConnected) {
                            removeBtn.dataset.confirmPending = "";
                            removeBtn.innerHTML = "&times;";
                            removeBtn.title = "Delete";
                        }
                    }, 3000);
                    return;
                }
                const { error: delError } = await supabase.storage
                    .from(MEDIA_BUCKET)
                    .remove([fullPath]);
                if (delError) {
                    console.error("Delete failed:", delError.message);
                    return;
                }
                await loadMediaGallery();
            });

            if (type === "image") {
                const openBtn = document.createElement("button");
                openBtn.type = "button";
                openBtn.className = "memory-open";
                openBtn.innerHTML = `<img src="${publicUrl}" alt="${escapeHtml(file.name)}" loading="lazy">`;
                openBtn.addEventListener("click", () => openLightbox(`<img src="${publicUrl}" alt="${escapeHtml(file.name)}">`));
                item.appendChild(openBtn);
            } else {
                const video = document.createElement("video");
                video.src = publicUrl;
                video.preload = "metadata";
                video.addEventListener("click", () => {
                    openLightbox(`<video src="${publicUrl}" controls autoplay></video>`);
                });
                item.appendChild(video);
            }

            item.appendChild(removeBtn);
            container.appendChild(item);
        }
    }

    function openLightbox(innerHtml: string) {
        const viewer = document.getElementById("memoryViewer")!;
        const content = document.getElementById("memoryViewerContent")!;
        content.innerHTML = innerHtml;
        viewer.classList.add("open");
        viewer.setAttribute("aria-hidden", "false");
    }

    function formatDateKey(date: Date) {
        const y = date.getFullYear();
        const m = String(date.getMonth() + 1).padStart(2, "0");
        const d = String(date.getDate()).padStart(2, "0");
        return `${y}-${m}-${d}`;
    }

    function escapeHtml(str: string) {
        return String(str)
            .replaceAll("&", "&amp;")
            .replaceAll("<", "&lt;")
            .replaceAll(">", "&gt;")
            .replaceAll('"', "&quot;");
    }
}
