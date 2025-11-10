import { PoseOption, StyleOption } from './types';

export const POSE_OPTIONS: PoseOption[] = [
  { value: 'hugging tightly with affection', label: 'Hugging' },
  { value: 'standing side-by-side and smiling', label: 'Side-by-Side' },
  { value: 'holding hands while walking', label: 'Holding Hands' },
  { value: 'as a stylized, artistic painting', label: 'Stylized Art' }
];

export const STYLE_OPTIONS: StyleOption[] = [
  { value: 'as a vibrant, textured impressionist painting with visible brushstrokes', label: 'Impressionist' },
  { value: 'in the style of a classic, colorful Japanese anime sketch', label: 'Anime' },
  { value: 'as a gritty, neon-lit cyberpunk digital art piece', label: 'Cyberpunk' },
  { value: 'as a minimalist black and white line art drawing', label: 'Line Art' },
  { value: 'in a pop art style with bold colors and halftone dots, like Andy Warhol', label: 'Pop Art' },
  { value: 'as a watercolor painting with soft, blended colors and delicate washes', label: 'Watercolor' },
];
