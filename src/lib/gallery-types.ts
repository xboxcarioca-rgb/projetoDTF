export type GallerySource = "google_drive" | "telegram";

export interface GalleryImageItem {
  id: string;
  originalName: string;
  source: GallerySource;
  sourceFileId: string;
  sourceMessageId?: string | null;
  sourceContainer: string;
  sourceContainerId: string;
  secureRef: string;
  thumbnailUrl: string;
  format: string;
  width?: number | null;
  height?: number | null;
  fileSize?: number | null;
  publishedAt?: string | null;
  aiCategory?: string | null;
  aiSubject?: string | null;
  aiTags: string[];
  syncStatus: string;
  isFavorite: boolean;
  duplicateHash?: string | null;
  createdAt: string;
}

export interface GalleryConnectionSummary {
  provider: "google_drive" | "telegram" | "telegram_bot";
  connected: boolean;
  accountLabel: string | null;
  lastSyncAt: string | null;
  selectedContainers: Array<{ id: string; name: string; count?: number }>;
  configuredInEnv: boolean;
}

export interface CoverflowConfig {
  galleryHeight: number; // px (320..820)
  cardWidth: number; // px (180..520)
  cardSpacing: number; // px (20..220)
  perspective: number; // px (600..2200)
  sideTiltDeg: number; // deg (0..70)
  depthOffset: number; // px (40..360)
  animationSpeedMs: number; // ms (180..900)
  visibleSideCount: number; // 1..5
  autoplay: boolean;
  autoplayIntervalMs: number; // ms (1500..10000)
  autoplayDirection: "forward" | "backward";
  loop: boolean;
  showTitles: boolean;
  titlePosition: "bottom" | "overlay" | "top";
  titleFont: "sans" | "display" | "mono";
  backgroundColor: string;
  cardRadius: number; // px (0..36)
  cardBorderAndShadow: "neon" | "glass" | "minimal" | "none";
  objectFit: "contain" | "cover";
}

export const DEFAULT_COVERFLOW_CONFIG: CoverflowConfig = {
  galleryHeight: 520,
  cardWidth: 300,
  cardSpacing: 105,
  perspective: 1200,
  sideTiltDeg: 42,
  depthOffset: 170,
  animationSpeedMs: 420,
  visibleSideCount: 3,
  autoplay: false,
  autoplayIntervalMs: 3200,
  autoplayDirection: "forward",
  loop: true,
  showTitles: true,
  titlePosition: "bottom",
  titleFont: "sans",
  backgroundColor: "#060608",
  cardRadius: 16,
  cardBorderAndShadow: "neon",
  objectFit: "contain",
};

export const AI_CATEGORIES = [
  "Anime / Mangá",
  "Super-Heróis",
  "Games",
  "Desenhos / Geek",
  "Filmes e Séries",
  "Streetwear / Urban",
  "Música / Bandas",
  "Esportes",
  "Camisas",
  "Logotipos",
  "Design e ilustrações",
  "Artes para redes sociais",
  "Fundos e texturas",
  "Outros",
] as const;

export const DEFAULT_GEEK_DRIVE_FOLDER = {
  id: "1pCNF8QE93GYqLy7RYRJZADvJPxDBRyMv",
  name: "DRIVE GEEK DIGITAL",
  url: "https://drive.google.com/drive/folders/1pCNF8QE93GYqLy7RYRJZADvJPxDBRyMv",
} as const;

export interface DriveBrowserItem {
  id: string;
  name: string;
  mimeType: string;
  isFolder: boolean;
  modifiedTime?: string;
  size?: number;
  width?: number;
  height?: number;
  thumbnailLink?: string;
}

export interface TelegramDialogItem {
  id: string;
  title: string;
  username?: string | null;
  type: "group" | "supergroup" | "channel";
  participantsCount?: number | null;
  mediaCountEstimate?: number | null;
}

export interface EnvConfigStatus {
  googleDriveConfigured: boolean;
  googlePickerConfigured: boolean;
  telegramMtprotoConfigured: boolean;
  telegramBotConfigured: boolean;
  aiConfigured: boolean;
  encryptionConfigured: boolean;
}
