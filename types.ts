export type MBTIType = 'E' | 'I' | 'S' | 'N' | 'T' | 'F' | 'J' | 'P';

export interface MBTIResult {
  type: string;
  name: string;
  description: string;
  compatibleGift: string;
}

export interface Product {
  id: string;
  name: string;
  imageUrl: string;
  link: string;
  tag: string;
}

export interface Message {
  id: string;
  senderName: string;
  content: string;
  isAiGenerated: boolean;
  day: number; // 1-25
  isOpened: boolean;
  imageUrl?: string;
}

export type MessageTone = 'funny' | 'touching' | 'overTheTop' | 'tsundere';

export interface UserProfile {
  id: string;
  name: string;
  mbti: string;
}

export interface GiftRecommendation {
  name: string;
  reason: string;
  tag: string;
}