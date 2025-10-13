import { MMKV } from "react-native-mmkv";

const storage = new MMKV({
  id: "get-pay-in-storage",
});

const AUTH_TOKEN_KEY = "authToken";
const USER_ID_KEY = "userId";
const IS_SUPERADMIN_KEY = "isSuperAdmin";

export const storeAuthToken = (token: string): void => {
  storage.set(AUTH_TOKEN_KEY, token);
  console.log("MMKV: Auth token stored.");
};

export const getAuthToken = (): string | null => {
  const token = storage.getString(AUTH_TOKEN_KEY);
  console.log("MMKV: Auth token retrieved:", token ? "exists" : "null");
  return token || null;
};

export const removeAuthToken = (): void => {
  storage.delete(AUTH_TOKEN_KEY);
  console.log("MMKV: Auth token removed.");
};

export const storeUserId = (userId: number): void => {
  storage.set(USER_ID_KEY, userId);
  console.log("MMKV: User ID stored.");
};

export const getUserId = (): number | null => {
  const userId = storage.getNumber(USER_ID_KEY);
  // MMKV returns 0 for numbers if not found, distinguish from actual 0
  if (userId === undefined) {
    return null;
  }
  return userId !== 0 ? userId : null;
};

export const removeUserId = (): void => {
  storage.delete(USER_ID_KEY);
  console.log("MMKV: User ID removed.");
};

export const storeIsSuperadmin = (isSuperadmin: boolean): void => {
  storage.set(IS_SUPERADMIN_KEY, isSuperadmin);
  console.log("MMKV: Superadmin status stored:", isSuperadmin);
};

export const getIsSuperadmin = (): boolean => {
  return storage.getBoolean(IS_SUPERADMIN_KEY) || false;
};

export const removeIsSuperadmin = (): void => {
  storage.delete(IS_SUPERADMIN_KEY);
  console.log("MMKV: Superadmin status removed.");
};

export { storage };
