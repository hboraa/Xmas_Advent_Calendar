import { Message, UserProfile } from "../types";
import { SANTA_MESSAGES } from "../constants";

const STORAGE_KEY_USERS = 'santa_app_users';
const STORAGE_KEY_MESSAGES = 'santa_app_messages';
const STORAGE_KEY_OPENED = 'santa_app_opened';
const STORAGE_KEY_GUEST_WRITTEN = 'santa_app_guest_written';

export const saveUser = (user: UserProfile) => {
  const users = JSON.parse(localStorage.getItem(STORAGE_KEY_USERS) || '{}');
  users[user.id] = user;
  localStorage.setItem(STORAGE_KEY_USERS, JSON.stringify(users));
};

export const getUser = (id: string): UserProfile | null => {
  const users = JSON.parse(localStorage.getItem(STORAGE_KEY_USERS) || '{}');
  return users[id] || null;
};

export const saveMessage = (msg: Message, recipientId: string) => {
  const allMessages = JSON.parse(localStorage.getItem(STORAGE_KEY_MESSAGES) || '{}');
  if (!allMessages[recipientId]) {
    allMessages[recipientId] = [];
  }
  allMessages[recipientId].push(msg);
  localStorage.setItem(STORAGE_KEY_MESSAGES, JSON.stringify(allMessages));
};

// Seed logic for demo
const seedInitialMessages = (recipientId: string) => {
  const existing = localStorage.getItem(STORAGE_KEY_MESSAGES);
  if (!existing || !JSON.parse(existing)[recipientId]) {
    const seeds = Array.from({ length: 25 }, (_, i) => i + 1).map(day => ({
      id: `seed-${day}`,
      senderName: "산타 할아버지",
      content: SANTA_MESSAGES[day % SANTA_MESSAGES.length],
      isAiGenerated: false,
      day: day,
      isOpened: false,
      imageUrl: day === 1 ? '/images/santa_message_snowman_gift_1764917383902.png' :
        day === 2 ? '/images/santa_message_reindeer_cute_1764917406388.png' :
          day === 3 ? '/images/santa_message_santa_chimney_1764917425883.png' :
            // Fallback for other days: cycle through the 3 images
            day % 3 === 1 ? '/images/santa_message_snowman_gift_1764917383902.png' :
              day % 3 === 2 ? '/images/santa_message_reindeer_cute_1764917406388.png' :
                '/images/santa_message_santa_chimney_1764917425883.png'
    }));
    const allMessages = JSON.parse(existing || '{}');
    allMessages[recipientId] = seeds;
    localStorage.setItem(STORAGE_KEY_MESSAGES, JSON.stringify(allMessages));
  }
}

export const markMessageAsOpened = (recipientId: string, day: number) => {
  const openedMap = JSON.parse(localStorage.getItem(STORAGE_KEY_OPENED) || '{}');
  if (!openedMap[recipientId]) openedMap[recipientId] = [];
  if (!openedMap[recipientId].includes(day)) {
    openedMap[recipientId].push(day);
    localStorage.setItem(STORAGE_KEY_OPENED, JSON.stringify(openedMap));
  }
}

export const getOpenedDays = (recipientId: string): number[] => {
  const openedMap = JSON.parse(localStorage.getItem(STORAGE_KEY_OPENED) || '{}');
  return openedMap[recipientId] || [];
}

export const getMessagesForDay = (recipientId: string, day: number): Message[] => {
  seedInitialMessages(recipientId);
  const allMessages = JSON.parse(localStorage.getItem(STORAGE_KEY_MESSAGES) || '{}');
  const userMessages: Message[] = allMessages[recipientId] || [];

  // Find all real messages for this day
  const dayMessages = userMessages.filter(m => m.day === day);
  const openedDays = getOpenedDays(recipientId);
  const isOpened = openedDays.includes(day);

  if (dayMessages.length > 0) {
    return dayMessages.map(msg => ({ ...msg, isOpened }));
  }

  // Fallback to Santa Message if no friends wrote yet
  const randomSantaMsg = SANTA_MESSAGES[(day - 1) % SANTA_MESSAGES.length];
  return [{
    id: `santa-${day}`,
    senderName: "🎅 산타 할아버지",
    content: randomSantaMsg,
    isAiGenerated: false,
    day: day,
    isOpened: isOpened
  }];
};

export const getMessageCount = (recipientId: string): number => {
  const allMessages = JSON.parse(localStorage.getItem(STORAGE_KEY_MESSAGES) || '{}');
  const userMessages: Message[] = allMessages[recipientId] || [];
  return userMessages.length;
}

// Guest written tracking
export const hasGuestWrittenForDay = (recipientId: string, day: number): boolean => {
  const written = JSON.parse(localStorage.getItem(STORAGE_KEY_GUEST_WRITTEN) || '{}');
  const userWritten = written[recipientId] || [];
  return userWritten.includes(day);
}

export const markGuestWrittenForDay = (recipientId: string, day: number) => {
  const written = JSON.parse(localStorage.getItem(STORAGE_KEY_GUEST_WRITTEN) || '{}');
  if (!written[recipientId]) written[recipientId] = [];
  if (!written[recipientId].includes(day)) {
    written[recipientId].push(day);
    localStorage.setItem(STORAGE_KEY_GUEST_WRITTEN, JSON.stringify(written));
  }
}