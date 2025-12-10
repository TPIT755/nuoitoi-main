export interface SharedLink {
  id: string;
  link: string;
  createdAt: string; // ISO date string
}

const STORAGE_KEY = 'feedme_shared_links';
const ADMIN_STORAGE_KEY = 'feedme_admin_auth';

/**
 * Lưu link chia sẻ vào localStorage
 */
export const saveSharedLink = (link: string): void => {
  try {
    const existingLinks = getSharedLinks();
    const newLink: SharedLink = {
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      link,
      createdAt: new Date().toISOString(),
    };
    
    const updatedLinks = [newLink, ...existingLinks];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedLinks));
  } catch (e) {
    console.error('Error saving shared link', e);
  }
};

/**
 * Lấy danh sách tất cả link đã chia sẻ
 */
export const getSharedLinks = (): SharedLink[] => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return [];
    return JSON.parse(data) as SharedLink[];
  } catch (e) {
    console.error('Error getting shared links', e);
    return [];
  }
};

/**
 * Xóa một link theo ID
 */
export const deleteSharedLink = (id: string): void => {
  try {
    const links = getSharedLinks();
    const filtered = links.filter(link => link.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
  } catch (e) {
    console.error('Error deleting shared link', e);
  }
};

/**
 * Xóa tất cả links
 */
export const clearAllLinks = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (e) {
    console.error('Error clearing links', e);
  }
};

/**
 * Lưu trạng thái đăng nhập admin
 */
export const setAdminAuth = (isAuthenticated: boolean): void => {
  try {
    localStorage.setItem(ADMIN_STORAGE_KEY, JSON.stringify({ 
      authenticated: isAuthenticated,
      timestamp: Date.now()
    }));
  } catch (e) {
    console.error('Error setting admin auth', e);
  }
};

/**
 * Kiểm tra trạng thái đăng nhập admin
 */
export const isAdminAuthenticated = (): boolean => {
  try {
    const data = localStorage.getItem(ADMIN_STORAGE_KEY);
    if (!data) return false;
    const auth = JSON.parse(data);
    // Kiểm tra nếu đã quá 24 giờ thì cần đăng nhập lại
    const TWENTY_FOUR_HOURS = 24 * 60 * 60 * 1000;
    if (Date.now() - auth.timestamp > TWENTY_FOUR_HOURS) {
      localStorage.removeItem(ADMIN_STORAGE_KEY);
      return false;
    }
    return auth.authenticated === true;
  } catch (e) {
    console.error('Error checking admin auth', e);
    return false;
  }
};

/**
 * Đăng xuất admin
 */
export const logoutAdmin = (): void => {
  localStorage.removeItem(ADMIN_STORAGE_KEY);
};

