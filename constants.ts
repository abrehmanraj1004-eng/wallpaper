import { AspectRatio } from './types';

export const ASPECT_RATIOS: { value: AspectRatio; label: string; icon: string }[] = [
  { value: '9:16', label: 'Mobile Portrait', icon: '📱' },
  { value: '16:9', label: 'Landscape', icon: '💻' },
  { value: '1:1', label: 'Square', icon: '🟦' },
  { value: '3:4', label: 'Tablet Portrait', icon: '📟' },
];

export const MODEL_FLASH = 'gemini-2.5-flash-image';
export const MODEL_PRO = 'gemini-3-pro-image-preview';
export const MODEL_TEXT_ENHANCE = 'gemini-3-flash-preview';
