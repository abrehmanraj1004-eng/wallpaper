export type AspectRatio = '9:16' | '16:9' | '1:1' | '3:4' | '4:3';

export type Quality = 'Standard' | 'High (2K)';

export interface WallpaperParams {
  prompt: string;
  style: string;
  aspectRatio: AspectRatio;
  quality: Quality;
}

export interface GeneratedImage {
  id: string;
  data: string; // Base64
  params: WallpaperParams;
  timestamp: number;
}

export type GenerationStatus = 'idle' | 'enhancing' | 'generating' | 'success' | 'error';

export const WALLPAPER_STYLES = [
  'Realistic',
  'Anime',
  'Cyberpunk',
  'Minimalist',
  'Abstract',
  'Oil Painting',
  'Vaporwave',
  'Fantasy',
  'Studio Ghibli',
  'Cinematic',
  '3D Render',
  'Pixel Art'
];
