export interface StickerAsset {
    id: string;
    label: string;
    src: string;
    defaultWidth: number;
    category: "sticker" | "paper";
}

export interface DesignedNotePreset {
    id: string;
    label: string;
    thumbSrc?: string;
    bgSrc?: string;
    defaultWidth: number;
    defaultHeight: number;
    textColor: string;
    insets: { top: number; right: number; bottom: number; left: number }; // % of box
}

export interface DecorCardField {
    key: string;
    placeholder: string;
    leftPct: number;
    topPct: number;
    widthPct: number;
    fontSizePx?: number;
}

export interface DecorCardPreset {
    id: string;
    label: string;
    src: string;
    defaultWidth: number;
    aspectRatio: number; // height / width
    photoBox: { leftPct: number; topPct: number; widthPct: number; heightPct: number };
    fields: DecorCardField[];
}

export interface PhotoFrameSlot {
    leftPct: number;
    topPct: number;
    widthPct: number;
    heightPct: number;
}

export interface PhotoFramePreset {
    id: string;
    label: string;
    src?: string;
    defaultWidth: number;
    aspectW: number;
    aspectH: number;
    slots: PhotoFrameSlot[];
    hasCaption?: boolean;
}

export const SCRAPBOOK_STICKERS: StickerAsset[] = [
    { id: "painted_love_heart", label: "Love Heart", src: "/assets/stickers/painted_love_heart.png", defaultWidth: 112, category: "sticker" },
    { id: "pink_plumeria_flower", label: "Pink Flower", src: "/assets/stickers/pink_plumeria_flower.png", defaultWidth: 88, category: "sticker" },
    { id: "grapefruit_slices", label: "Citrus Slices", src: "/assets/stickers/grapefruit_slices.png", defaultWidth: 102, category: "sticker" },
    { id: "good_times_ticket", label: "Good Times Ticket", src: "/assets/stickers/good_times_ticket.png", defaultWidth: 110, category: "sticker" },
    { id: "cutie_patch", label: "Cutie Patch", src: "/assets/stickers/cutie_patch.png", defaultWidth: 68, category: "sticker" },
    { id: "love_actually_stamp", label: "Love Actually", src: "/assets/stickers/love_actually_stamp.png", defaultWidth: 132, category: "sticker" },
    { id: "red_pushpin", label: "Pushpin", src: "/assets/stickers/red_pushpin.png", defaultWidth: 42, category: "sticker" },
    { id: "newsprint_heart", label: "Newsprint Heart", src: "/assets/stickers/newsprint_heart.png", defaultWidth: 82, category: "sticker" },
    { id: "embroidered_love_heart", label: "Love Patch", src: "/assets/stickers/embroidered_love_heart.png", defaultWidth: 86, category: "sticker" },
    { id: "pink_satin_bow", label: "Satin Bow", src: "/assets/stickers/pink_satin_bow.svg", defaultWidth: 96, category: "sticker" },
    { id: "love_bandaid", label: "Love Bandaid", src: "/assets/stickers/love_bandaid.svg", defaultWidth: 112, category: "sticker" },
    { id: "silver_paperclip", label: "Paperclip", src: "/assets/stickers/silver_paperclip.svg", defaultWidth: 38, category: "sticker" },
    { id: "love_song_badge", label: "Love Song", src: "/assets/stickers/love_song_badge.svg", defaultWidth: 105, category: "sticker" },
    { id: "lilac_washi_tape", label: "Lilac Tape", src: "/assets/stickers/lilac_washi_tape.svg", defaultWidth: 115, category: "sticker" },
    { id: "gold_star_sticker", label: "Star Sticker", src: "/assets/stickers/gold_star_sticker.svg", defaultWidth: 60, category: "sticker" },
    // Y2K Pink & Blue Stickers
    { id: "who_is_diva_sticker", label: "Diva Star", src: "/assets/stickers/who_is_diva_sticker.png", defaultWidth: 145, category: "sticker" },
    { id: "pink_voice_memo", label: "Voice Memo", src: "/assets/stickers/pink_voice_memo.png", defaultWidth: 155, category: "sticker" },
    { id: "blue_plaid_banner", label: "Plaid Banner", src: "/assets/stickers/blue_plaid_banner.png", defaultWidth: 210, category: "sticker" },
    { id: "blue_starfish", label: "Starfish", src: "/assets/stickers/blue_starfish.png", defaultWidth: 72, category: "sticker" },
    { id: "purple_swirl_star", label: "Swirl Star", src: "/assets/stickers/purple_swirl_star.png", defaultWidth: 86, category: "sticker" },
    { id: "denim_heart", label: "Denim Heart", src: "/assets/stickers/denim_heart.png", defaultWidth: 92, category: "sticker" },
    { id: "blue_bunny_outline", label: "Blue Bunny", src: "/assets/stickers/blue_bunny_outline.png", defaultWidth: 78, category: "sticker" },
    { id: "denim_flower_patch", label: "Denim Blossom", src: "/assets/stickers/denim_flower_patch.png", defaultWidth: 94, category: "sticker" },
    { id: "lace_butterfly", label: "Lace Butterfly", src: "/assets/stickers/lace_butterfly.png", defaultWidth: 104, category: "sticker" },
    { id: "blue_retro_camera", label: "Blue Camera", src: "/assets/stickers/blue_retro_camera.png", defaultWidth: 118, category: "sticker" },
    { id: "blue_pool_ball_2", label: "#2 Pool Ball", src: "/assets/stickers/blue_pool_ball_2.png", defaultWidth: 84, category: "sticker" },
    { id: "blue_gingham_bow", label: "Gingham Bow", src: "/assets/stickers/blue_gingham_bow.png", defaultWidth: 112, category: "sticker" },
    { id: "blue_balloon_flower", label: "Balloon Flower", src: "/assets/stickers/blue_balloon_flower.png", defaultWidth: 88, category: "sticker" },
    { id: "denim_star_big", label: "Denim Star", src: "/assets/stickers/denim_star_big.png", defaultWidth: 78, category: "sticker" },
    { id: "denim_star_small", label: "Mini Star", src: "/assets/stickers/denim_star_small.png", defaultWidth: 52, category: "sticker" },
    { id: "blue_moon_hand", label: "Moon Hand", src: "/assets/stickers/blue_moon_hand.png", defaultWidth: 96, category: "sticker" },
    { id: "cd_jewel_case", label: "CD Jewel Case", src: "/assets/stickers/cd_jewel_case.png", defaultWidth: 118, category: "sticker" },
    { id: "silver_bow_sticker", label: "Silver Bow", src: "/assets/stickers/silver_bow_sticker.png", defaultWidth: 105, category: "sticker" },
    { id: "blue_die_sticker", label: "Blue Die", src: "/assets/stickers/blue_die_sticker.png", defaultWidth: 82, category: "sticker" },
    { id: "blue_gummy_bears", label: "Gummy Bears", src: "/assets/stickers/blue_gummy_bears.png", defaultWidth: 114, category: "sticker" },
    { id: "blueberries_sticker", label: "Blueberries", src: "/assets/stickers/blueberries_sticker.png", defaultWidth: 102, category: "sticker" },
    { id: "denim_daisy_patch", label: "Denim Daisy", src: "/assets/stickers/denim_daisy_patch.png", defaultWidth: 98, category: "sticker" },
    { id: "blue_ribbon_key", label: "Ribbon Key", src: "/assets/stickers/blue_ribbon_key.png", defaultWidth: 94, category: "sticker" },
    { id: "gingham_die", label: "Gingham Die", src: "/assets/stickers/gingham_die.png", defaultWidth: 92, category: "sticker" },
    { id: "blue_button", label: "Navy Button", src: "/assets/stickers/blue_button.png", defaultWidth: 76, category: "sticker" },
    { id: "denim_kitty_patch", label: "Denim Kitty", src: "/assets/stickers/denim_kitty_patch.png", defaultWidth: 128, category: "sticker" }
];

export const TORN_PAPER_SCRAPS: StickerAsset[] = [
    { id: "burlap_hearts_paper", label: "Burlap Hearts", src: "/assets/stickers/burlap_hearts_paper.png", defaultWidth: 175, category: "paper" },
    { id: "pink_butterfly_paper", label: "Pink Butterfly", src: "/assets/stickers/pink_butterfly_paper.png", defaultWidth: 185, category: "paper" },
    { id: "pink_script_paper", label: "Pink Script", src: "/assets/stickers/pink_script_paper.png", defaultWidth: 170, category: "paper" },
    { id: "pink_stars_paper", label: "Pink Stars", src: "/assets/stickers/pink_stars_paper.png", defaultWidth: 195, category: "paper" },
    { id: "blue_floral_napkin", label: "Blue Floral", src: "/assets/stickers/blue_floral_napkin.png", defaultWidth: 175, category: "paper" },
    { id: "vintage_postcard_paper", label: "Vintage Postcard", src: "/assets/stickers/vintage_postcard_paper.png", defaultWidth: 175, category: "paper" },
    { id: "blue_gingham_paper", label: "Blue Gingham", src: "/assets/stickers/blue_gingham_paper.png", defaultWidth: 190, category: "paper" },
    { id: "red_gingham_paper", label: "Red Gingham", src: "/assets/stickers/red_gingham_paper.png", defaultWidth: 175, category: "paper" },
    { id: "torn_lilac_check_strip", label: "Lilac Check Strip", src: "/assets/stickers/torn_lilac_check_strip.svg", defaultWidth: 230, category: "paper" },
    { id: "torn_pink_header_strip", label: "Pink Torn Header", src: "/assets/stickers/torn_pink_header_strip.svg", defaultWidth: 235, category: "paper" },
    { id: "torn_kraft_scrap", label: "Kraft Scrap", src: "/assets/stickers/torn_kraft_scrap.svg", defaultWidth: 175, category: "paper" },
    { id: "torn_lavender_notebook", label: "Lilac Grid Corner", src: "/assets/stickers/torn_lavender_notebook.svg", defaultWidth: 175, category: "paper" }
];

export const DESIGNED_NOTES: DesignedNotePreset[] = [
    { id: "butter", label: "Butter", defaultWidth: 175, defaultHeight: 115, textColor: "#3a233b", insets: { top: 12, right: 10, bottom: 10, left: 10 } },
    { id: "pink", label: "Blush", defaultWidth: 175, defaultHeight: 115, textColor: "#3a233b", insets: { top: 12, right: 10, bottom: 10, left: 10 } },
    { id: "lilac", label: "Lilac", defaultWidth: 175, defaultHeight: 115, textColor: "#3a233b", insets: { top: 12, right: 10, bottom: 10, left: 10 } },
    { id: "mint", label: "Mint", defaultWidth: 175, defaultHeight: 115, textColor: "#263b2d", insets: { top: 12, right: 10, bottom: 10, left: 10 } },
    { id: "torn", label: "Torn Paper", defaultWidth: 185, defaultHeight: 120, textColor: "#3a233b", insets: { top: 14, right: 10, bottom: 14, left: 10 } },
    {
        id: "pink_window",
        label: "Pink Window",
        thumbSrc: "/assets/notes/pink_window_note.png",
        bgSrc: "/assets/notes/pink_window_note.png",
        defaultWidth: 225,
        defaultHeight: 182,
        textColor: "#472d48",
        insets: { top: 23, right: 7, bottom: 8, left: 7 }
    },
    {
        id: "fluffy_ribbon",
        label: "Fluffy Key",
        thumbSrc: "/assets/notes/fluffy_ribbon_note.png",
        bgSrc: "/assets/notes/fluffy_ribbon_note.png",
        defaultWidth: 168,
        defaultHeight: 253,
        textColor: "#543c44",
        insets: { top: 12, right: 16, bottom: 34, left: 16 }
    },
    {
        id: "mauve_envelope",
        label: "Love Letter",
        thumbSrc: "/assets/notes/mauve_envelope_card.png",
        bgSrc: "/assets/notes/mauve_envelope_card.png",
        defaultWidth: 215,
        defaultHeight: 237,
        textColor: "#582a45",
        insets: { top: 45, right: 19, bottom: 11, left: 8 }
    },
    {
        id: "blue_corner_lined",
        label: "Blue Gingham Lined",
        thumbSrc: "/assets/notes/blue_corner_lined_note.png",
        bgSrc: "/assets/notes/blue_corner_lined_note.png",
        defaultWidth: 245,
        defaultHeight: 139,
        textColor: "#24344d",
        insets: { top: 16, right: 16, bottom: 16, left: 18 }
    },
    {
        id: "blue_gingham_kraft",
        label: "Gingham Pin Kraft",
        thumbSrc: "/assets/notes/blue_gingham_kraft_note.png",
        bgSrc: "/assets/notes/blue_gingham_kraft_note.png",
        defaultWidth: 215,
        defaultHeight: 187,
        textColor: "#332a22",
        insets: { top: 18, right: 10, bottom: 16, left: 19 }
    },
    {
        id: "navy_clip_kraft",
        label: "Navy Clip Kraft",
        thumbSrc: "/assets/notes/navy_clip_kraft_note.png",
        bgSrc: "/assets/notes/navy_clip_kraft_note.png",
        defaultWidth: 205,
        defaultHeight: 211,
        textColor: "#332a22",
        insets: { top: 28, right: 14, bottom: 22, left: 12 }
    },
    {
        id: "blue_pushpin_kraft",
        label: "Pushpin Kraft",
        thumbSrc: "/assets/notes/blue_pushpin_kraft_note.png",
        bgSrc: "/assets/notes/blue_pushpin_kraft_note.png",
        defaultWidth: 215,
        defaultHeight: 186,
        textColor: "#332a22",
        insets: { top: 14, right: 10, bottom: 19, left: 19 }
    }
];

export const DECOR_CARDS: DecorCardPreset[] = [
    {
        id: "vintage_id",
        label: "ID Card",
        src: "/assets/notes/vintage_id_card.png",
        defaultWidth: 270,
        aspectRatio: 313 / 452,
        photoBox: { leftPct: 6, topPct: 24.3, widthPct: 26.8, heightPct: 53.4 },
        fields: [
            { key: "name", placeholder: "Your name", leftPct: 50, topPct: 27.5, widthPct: 42, fontSizePx: 10 },
            { key: "dob", placeholder: "MM/DD/YYYY", leftPct: 59, topPct: 38.5, widthPct: 33, fontSizePx: 10 },
            { key: "nick", placeholder: "Nickname", leftPct: 53, topPct: 50, widthPct: 39, fontSizePx: 10 },
            { key: "sign", placeholder: "Signature ♡", leftPct: 50, topPct: 82.5, widthPct: 40, fontSizePx: 10 }
        ]
    },
    {
        id: "pretty_girl_permit",
        label: "Pretty Girl ID",
        src: "/assets/notes/pretty_girl_permit_card.png",
        defaultWidth: 276,
        aspectRatio: 286 / 453,
        photoBox: { leftPct: 8.4, topPct: 16.8, widthPct: 38.2, heightPct: 57 },
        fields: [
            { key: "name", placeholder: "Your name", leftPct: 58, topPct: 33.5, widthPct: 36, fontSizePx: 9 },
            { key: "dob", placeholder: "Birthday", leftPct: 60, topPct: 40.5, widthPct: 34, fontSizePx: 9 },
            { key: "place", placeholder: "Dream city", leftPct: 61, topPct: 47.2, widthPct: 33, fontSizePx: 9 },
            { key: "sign", placeholder: "Sign here", leftPct: 67, topPct: 88, widthPct: 28, fontSizePx: 9 }
        ]
    }
];

export const PHOTO_FRAMES: PhotoFramePreset[] = [
    { id: "classic", label: "Classic Polaroid", defaultWidth: 168, aspectW: 168, aspectH: 185, slots: [{ leftPct: 5, topPct: 5, widthPct: 90, heightPct: 72 }], hasCaption: true },
    { id: "blue_camera_polaroid", label: "Camera Polaroid", src: "/assets/frames/blue_camera_polaroid.png", defaultWidth: 185, aspectW: 333, aspectH: 399, slots: [{ leftPct: 6.91, topPct: 12.78, widthPct: 87.39, heightPct: 77.69 }], hasCaption: true },
    { id: "pink_digicam_frame", label: "Pink Digicam", src: "/assets/frames/pink_digicam_frame.png", defaultWidth: 220, aspectW: 447, aspectH: 292, slots: [{ leftPct: 8.72, topPct: 22.26, widthPct: 57.72, heightPct: 67.12 }] },
    { id: "twin_grommet_frame", label: "Twin Grommet", src: "/assets/frames/twin_grommet_frame.png", defaultWidth: 245, aspectW: 548, aspectH: 396, slots: [{ leftPct: 6.57, topPct: 9.34, widthPct: 38.69, heightPct: 80.56 }, { leftPct: 59.31, topPct: 13.89, widthPct: 34.49, heightPct: 77.53 }] },
    { id: "pink_4cut_strip_frame", label: "4-Cut Strip", src: "/assets/frames/pink_4cut_strip_frame.png", defaultWidth: 112, aspectW: 187, aspectH: 518, slots: [{ leftPct: 11.76, topPct: 4.25, widthPct: 80.75, heightPct: 20.85 }, { leftPct: 10.7, topPct: 26.64, widthPct: 80.75, heightPct: 21.04 }, { leftPct: 9.09, topPct: 49.23, widthPct: 81.28, heightPct: 20.85 }, { leftPct: 8.56, topPct: 71.43, widthPct: 80.21, heightPct: 21.24 }] },
    { id: "pink_starburst_frame", label: "Starburst Charm", src: "/assets/frames/pink_starburst_frame.png", defaultWidth: 195, aspectW: 388, aspectH: 414, slots: [{ leftPct: 21.39, topPct: 17.87, widthPct: 55.93, heightPct: 68.36 }] },
    { id: "burgundy_ribbon_frame", label: "Ribbon Frame", src: "/assets/frames/burgundy_ribbon_frame.png", defaultWidth: 185, aspectW: 342, aspectH: 373, slots: [{ leftPct: 8.48, topPct: 9.65, widthPct: 69.59, heightPct: 63.54 }] },
    { id: "kitten_player_frame", label: "Kitten Player", src: "/assets/frames/kitten_player_frame.png", defaultWidth: 165, aspectW: 247, aspectH: 312, slots: [{ leftPct: 14.17, topPct: 3.85, widthPct: 75.71, heightPct: 73.72 }] },
    { id: "pol_leopard", label: "Leopard Polaroid", src: "/assets/frames/pol_leopard.png", defaultWidth: 165, aspectW: 232, aspectH: 324, slots: [{ leftPct: 10.78, topPct: 7.41, widthPct: 78.02, heightPct: 66.67 }], hasCaption: true },
    { id: "pol_rose_bows", label: "Rose Bows", src: "/assets/frames/pol_rose_bows.png", defaultWidth: 175, aspectW: 265, aspectH: 319, slots: [{ leftPct: 6.79, topPct: 5.64, widthPct: 86.04, heightPct: 73.35 }], hasCaption: true },
    { id: "pol_butterfly", label: "Vintage Butterfly", src: "/assets/frames/pol_butterfly.png", defaultWidth: 190, aspectW: 305, aspectH: 319, slots: [{ leftPct: 15.74, topPct: 15.36, widthPct: 70.49, heightPct: 61.13 }], hasCaption: true },
    { id: "pol_blue_gingham", label: "Blue Gingham", src: "/assets/frames/pol_blue_gingham.png", defaultWidth: 165, aspectW: 243, aspectH: 373, slots: [{ leftPct: 6.17, topPct: 6.97, widthPct: 86.83, heightPct: 74.8 }], hasCaption: true },
    { id: "pol_lilac_gingham", label: "Lilac Gingham", src: "/assets/frames/pol_lilac_gingham.png", defaultWidth: 165, aspectW: 238, aspectH: 364, slots: [{ leftPct: 6.3, topPct: 6.87, widthPct: 86.55, heightPct: 75 }], hasCaption: true },
    { id: "pol_peach_gingham", label: "Peach Gingham", src: "/assets/frames/pol_peach_gingham.png", defaultWidth: 165, aspectW: 245, aspectH: 369, slots: [{ leftPct: 6.94, topPct: 7.32, widthPct: 85.71, heightPct: 75.34 }], hasCaption: true },
    { id: "pol_plaid_heart", label: "Plaid Heart", src: "/assets/frames/pol_plaid_heart.png", defaultWidth: 175, aspectW: 262, aspectH: 334, slots: [{ leftPct: 11.07, topPct: 8.38, widthPct: 79.01, heightPct: 65.57 }], hasCaption: true },
    { id: "pol_lip_kisses", label: "Lip Kisses", src: "/assets/frames/pol_lip_kisses.png", defaultWidth: 165, aspectW: 244, aspectH: 333, slots: [{ leftPct: 5.74, topPct: 6.31, widthPct: 91.39, heightPct: 73.27 }], hasCaption: true },
    { id: "pol_cherries", label: "Sweet Cherries", src: "/assets/frames/pol_cherries.png", defaultWidth: 170, aspectW: 246, aspectH: 307, slots: [{ leftPct: 9.76, topPct: 3.91, widthPct: 80.89, heightPct: 72.64 }], hasCaption: true },
    { id: "pol_blush_floral", label: "Blush Floral", src: "/assets/frames/pol_blush_floral.png", defaultWidth: 175, aspectW: 268, aspectH: 342, slots: [{ leftPct: 4.85, topPct: 4.09, widthPct: 90.67, heightPct: 70.76 }], hasCaption: true },
    { id: "pol_pink_petals", label: "Pink Petals", src: "/assets/frames/pol_pink_petals.png", defaultWidth: 178, aspectW: 280, aspectH: 339, slots: [{ leftPct: 6.07, topPct: 5.6, widthPct: 87.14, heightPct: 74.34 }], hasCaption: true },
    { id: "pol_bunny_minimal", label: "Minimal Bunny", src: "/assets/frames/pol_bunny_minimal.png", defaultWidth: 185, aspectW: 269, aspectH: 338, slots: [{ leftPct: 15.24, topPct: 14.5, widthPct: 75.46, heightPct: 61.54 }], hasCaption: true }
];

export const CUTOUT_LETTER_MAP: Record<string, string[]> = {
    A: ["/assets/letters/A_1.png", "/assets/letters/A_2.png", "/assets/letters/A_3.png", "/assets/letters/A_4.png"],
    B: ["/assets/letters/B_1.png", "/assets/letters/B_2.png", "/assets/letters/B_3.png", "/assets/letters/B_4.png"],
    C: ["/assets/letters/C_1.png", "/assets/letters/C_2.png", "/assets/letters/C_3.png", "/assets/letters/C_4.png"],
    D: ["/assets/letters/D_1.png", "/assets/letters/D_2.png", "/assets/letters/D_3.png", "/assets/letters/D_4.png"],
    E: ["/assets/letters/E_1.png", "/assets/letters/E_2.png", "/assets/letters/E_3.png", "/assets/letters/E_4.png"],
    F: ["/assets/letters/F_1.png", "/assets/letters/F_2.png", "/assets/letters/F_3.png", "/assets/letters/F_4.png"],
    G: ["/assets/letters/G_1.png", "/assets/letters/G_2.png", "/assets/letters/G_3.png", "/assets/letters/G_4.png"],
    H: ["/assets/letters/H_1.png", "/assets/letters/H_2.png", "/assets/letters/H_3.png", "/assets/letters/H_4.png"],
    I: ["/assets/letters/I_1.png", "/assets/letters/I_2.png", "/assets/letters/I_3.png", "/assets/letters/I_4.png"],
    J: ["/assets/letters/J_1.png", "/assets/letters/J_2.png", "/assets/letters/J_3.png", "/assets/letters/J_4.png"],
    K: ["/assets/letters/K_1.png", "/assets/letters/K_2.png", "/assets/letters/K_3.png", "/assets/letters/K_4.png"],
    L: ["/assets/letters/L_1.png", "/assets/letters/L_2.png", "/assets/letters/L_3.png", "/assets/letters/L_4.png"],
    M: ["/assets/letters/M_1.png", "/assets/letters/M_2.png", "/assets/letters/M_3.png"],
    N: ["/assets/letters/N_1.png", "/assets/letters/N_2.png", "/assets/letters/N_3.png", "/assets/letters/N_4.png"],
    O: ["/assets/letters/O_1.png", "/assets/letters/O_2.png", "/assets/letters/O_3.png", "/assets/letters/O_4.png"],
    P: ["/assets/letters/P_1.png", "/assets/letters/P_2.png", "/assets/letters/P_3.png", "/assets/letters/P_4.png"],
    Q: ["/assets/letters/Q_1.png", "/assets/letters/Q_2.png", "/assets/letters/Q_3.png", "/assets/letters/Q_4.png"],
    R: ["/assets/letters/R_1.png", "/assets/letters/R_2.png", "/assets/letters/R_3.png", "/assets/letters/R_4.png"],
    S: ["/assets/letters/S_1.png", "/assets/letters/S_2.png", "/assets/letters/S_3.png", "/assets/letters/S_4.png"],
    T: ["/assets/letters/T_1.png", "/assets/letters/T_2.png", "/assets/letters/T_3.png", "/assets/letters/T_4.png"],
    U: ["/assets/letters/U_1.png", "/assets/letters/U_2.png", "/assets/letters/U_3.png", "/assets/letters/U_4.png"],
    V: ["/assets/letters/V_1.png", "/assets/letters/V_2.png", "/assets/letters/V_3.png", "/assets/letters/V_4.png"],
    W: ["/assets/letters/W_1.png", "/assets/letters/W_2.png", "/assets/letters/W_3.png"],
    X: ["/assets/letters/X_1.png", "/assets/letters/X_2.png"],
    Y: ["/assets/letters/Y_1.png", "/assets/letters/Y_2.png"],
    Z: ["/assets/letters/Z_1.png", "/assets/letters/Z_2.png", "/assets/letters/Z_3.png"]
};

export const EMOJI_STICKERS = ["🎀", "🦋", "🌸", "✨", "💖", "🍓", "🧸", "⭐", "📌", "🌷"];
