import { UserProfile, DEFAULT_PROFILE } from "./types";

const SHORT_LINK_STORAGE_KEY = 'feedme_short_links';

/**
 * Tạo ID ngắn cho link (6-8 ký tự)
 */
const generateShortId = (): string => {
  const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let result = '';
  for (let i = 0; i < 7; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};

export const saveShortLinkData = (data: UserProfile): string => {
  try {
    const shortId = generateShortId();
    const existing = getShortLinksMap();
    existing[shortId] = data;
    localStorage.setItem(SHORT_LINK_STORAGE_KEY, JSON.stringify(existing));
    return shortId;
  } catch (e) {
    console.error("Error saving short link data", e);
    return "";
  }
};

export const getShortLinkData = (shortId: string): UserProfile | null => {
  try {
    const map = getShortLinksMap();
    return map[shortId] || null;
  } catch (e) {
    console.error("Error getting short link data", e);
    return null;
  }
};

const getShortLinksMap = (): Record<string, UserProfile> => {
  try {
    const data = localStorage.getItem(SHORT_LINK_STORAGE_KEY);
    return data ? JSON.parse(data) : {};
  } catch (e) {
    console.error("Error getting short links map", e);
    return {};
  }
};

export const encodeProfileData = (data: UserProfile): string => {
  try {
    const jsonString = JSON.stringify(data);
    return btoa(encodeURIComponent(jsonString));
  } catch (e) {
    console.error("Error encoding data", e);
    return "";
  }
};

export const decodeProfileData = (encoded: string | null): UserProfile => {
  if (!encoded) return DEFAULT_PROFILE;
  
  if (encoded.length === 7 && /^[a-zA-Z0-9]+$/.test(encoded)) {
    const shortData = getShortLinkData(encoded);
    if (shortData) {
      return normalizeProfileData(shortData);
    }
  }

  try {
    const jsonString = decodeURIComponent(atob(encoded));
    const parsed = JSON.parse(jsonString);
    return normalizeProfileData(parsed);
  } catch (e) {
    console.error("Error decoding data", e);
    return DEFAULT_PROFILE;
  }
};

const normalizeProfileData = (parsed: any): UserProfile => {
  const banks = Array.isArray(parsed.banks) && parsed.banks.length > 0 ? parsed.banks : [{
    bankName: parsed.bankName || DEFAULT_PROFILE.bankName,
    bankCode: parsed.bankCode || DEFAULT_PROFILE.bankCode,
    bankAccount: parsed.bankAccount || DEFAULT_PROFILE.bankAccount,
  }];

  const mainBank = banks[0];

  return {
    ...DEFAULT_PROFILE,
    ...parsed,
    bankName: mainBank.bankName,
    bankCode: mainBank.bankCode,
    bankAccount: mainBank.bankAccount,
    banks,
    qrCodeUrl: parsed.qrCodeUrl || DEFAULT_PROFILE.qrCodeUrl,
    theme: parsed.theme || DEFAULT_PROFILE.theme,
  };
};
export const buildVietQrUrl = (bankCode: string, accountNumber: string, accountName: string): string => {
  if (!bankCode || !accountNumber) return DEFAULT_PROFILE.qrCodeUrl;

  const cleanedAccount = accountNumber.replace(/\s+/g, '');
  const safeName = encodeURIComponent(accountName || 'Ủng hộ');
  const addInfo = encodeURIComponent('Ung ho');

  return `https://img.vietqr.io/image/${bankCode}-${cleanedAccount}-compact.png?accountName=${safeName}&addInfo=${addInfo}`;
};