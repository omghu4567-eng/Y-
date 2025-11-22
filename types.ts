export enum Language {
  FR = 'fr',
  EN = 'en',
  ZH = 'zh'
}

export enum MediaType {
  IMAGE = 'image',
  VIDEO = 'video'
}

export enum SoundProfile {
  TYPEWRITER = 'typewriter',
  TECH = 'tech',
  MAGIC = 'magic',
  MUTE = 'mute'
}

export interface Post {
  id: string;
  title: string;
  description: string;
  category: string;
  mediaType: MediaType;
  mediaUrl: string;
  createdAt: number;
}

export interface Category {
  id: string;
  label: Record<Language, string>;
  slug: string;
}

export interface TranslationDictionary {
  [key: string]: Record<Language, string>;
}