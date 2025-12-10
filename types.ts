export interface BankInfo {
  bankName: string;
  bankCode: string;
  bankAccount: string;
}

export type ThemeKey = 'sunset' | 'midnight';

export interface UserProfile {
  name: string;
  email: string; 
  avatarUrl: string;
  slogan: string;
  bankName: string;
  bankCode: string;
  bankAccount: string;
  banks: BankInfo[];
  walletName: string;
  walletAccount: string;
  qrCodeUrl: string;
  theme: ThemeKey;
}

export const DEFAULT_PROFILE: UserProfile = {
  name: "Tui",
  email: "",
  avatarUrl: "https://api.dicebear.com/7.x/fun-emoji/svg?seed=Lucky",
  slogan: "\"Sự giàu có của tôi phụ thuộc vào lòng tốt của bạn\"",
  bankName: "",
  bankCode: "",
  bankAccount: "",
  banks: [
    {
      bankName: "",
      bankCode: "",
      bankAccount: "",
    }
  ],
  walletName: "Momo",
  walletAccount: "0909 999 888",
  qrCodeUrl: "https://placehold.co/150x150?text=No+QR",
  theme: "sunset",
};