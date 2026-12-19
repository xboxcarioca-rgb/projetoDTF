-- Galeria Inteligente 3D Coverflow (Google Drive, Telegram e Organização por IA)

CREATE TABLE IF NOT EXISTS public.gallery_connections (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_key TEXT NOT NULL,
  provider TEXT NOT NULL CHECK (provider IN ('google_drive', 'telegram', 'telegram_bot')),
  account_label TEXT,
  status TEXT NOT NULL DEFAULT 'connected' CHECK (status IN ('connected', 'disconnected', 'error')),
  encrypted_credentials TEXT NOT NULL,
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
  last_sync_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (owner_key, provider)
);

CREATE TABLE IF NOT EXISTS public.gallery_images (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_key TEXT NOT NULL,
  original_name TEXT NOT NULL,
  source TEXT NOT NULL CHECK (source IN ('google_drive', 'telegram')),
  source_file_id TEXT NOT NULL,
  source_message_id TEXT,
  source_container TEXT NOT NULL DEFAULT '',
  source_container_id TEXT NOT NULL DEFAULT '',
  secure_ref TEXT NOT NULL DEFAULT '',
  thumbnail_url TEXT NOT NULL DEFAULT '',
  format TEXT NOT NULL DEFAULT 'jpg',
  width INTEGER,
  height INTEGER,
  file_size BIGINT,
  published_at TIMESTAMPTZ,
  ai_category TEXT,
  ai_subject TEXT,
  ai_tags TEXT[] NOT NULL DEFAULT '{}',
  sync_status TEXT NOT NULL DEFAULT 'synced',
  is_favorite BOOLEAN NOT NULL DEFAULT false,
  duplicate_hash TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (owner_key, source, source_file_id)
);

CREATE INDEX IF NOT EXISTS idx_gallery_images_owner ON public.gallery_images (owner_key);
CREATE INDEX IF NOT EXISTS idx_gallery_images_source ON public.gallery_images (owner_key, source);
CREATE INDEX IF NOT EXISTS idx_gallery_images_category ON public.gallery_images (owner_key, ai_category);
CREATE INDEX IF NOT EXISTS idx_gallery_images_dup ON public.gallery_images (owner_key, duplicate_hash);

CREATE TABLE IF NOT EXISTS public.gallery_settings (
  owner_key TEXT PRIMARY KEY,
  coverflow_config JSONB NOT NULL DEFAULT '{}'::jsonb,
  category_renames JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
