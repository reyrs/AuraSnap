/**
 * AuraSnap Type Definitions
 */

export enum AuthProvider {
  GOOGLE = 'google',
  GITHUB = 'github',
}

export enum PhotoStatus {
  ORIGINAL = 'original',
  PROCESSED = 'processed',
}

export enum FilterType {
  SOFT_GLOW = 'soft-glow',
  CINEMATIC = 'cinematic',
  VINTAGE = 'vintage',
  NEON = 'neon',
  ANIME = 'anime',
  PROFESSIONAL = 'professional',
}

export enum BackgroundType {
  NONE = 'none',
  GRADIENT = 'gradient',
  OFFICE = 'office',
  STUDIO = 'studio',
  BLUR = 'blur',
}

export interface User {
  id: string;
  name: string;
  email: string;
  image?: string;
  provider: AuthProvider;
  createdAt: Date;
  updatedAt: Date;
}

export interface Photo {
  id: string;
  userId: string;
  originalUrl: string;
  processedUrl?: string;
  status: PhotoStatus;
  createdAt: Date;
}

export interface Filter {
  id: string;
  name: string;
  type: FilterType;
  previewUrl: string;
}

export interface Background {
  id: string;
  name: string;
  imageUrl: string;
  type: BackgroundType;
}

export interface Export {
  id: string;
  photoId: string;
  format: 'png' | 'jpg';
  quality: 'sd' | 'hd';
  downloadedAt: Date;
}
