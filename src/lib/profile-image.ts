import { secureStorage } from "./secure-storage";
import { supabase } from "./supabase";

const LEGACY_KEY = "profile_image_uri";
const PERSONAL_PREFIX = "profile_image_uri";
const BUSINESS_PREFIX = "business_image_uri";

async function currentUserId(): Promise<string | null> {
  const { data } = await supabase.auth.getSession();
  return data.session?.user.id ?? null;
}

async function readImage(prefix: string): Promise<string | null> {
  const id = await currentUserId();
  if (!id) return null;
  await secureStorage.removeItem(LEGACY_KEY);
  return secureStorage.getItem(`${prefix}.${id}`);
}

async function writeImage(prefix: string, uri: string | null): Promise<void> {
  const id = await currentUserId();
  if (!id) return;
  const key = `${prefix}.${id}`;
  if (!uri) {
    await secureStorage.removeItem(key);
    return;
  }
  await secureStorage.setItem(key, uri);
}

// Personal photo (dashboard, personal profile)
export const getProfileImageUri = () => readImage(PERSONAL_PREFIX);
export const setProfileImageUri = (uri: string | null) => writeImage(PERSONAL_PREFIX, uri);

// Business photo (finance profile, business profile)
export const getBusinessImageUri = () => readImage(BUSINESS_PREFIX);
export const setBusinessImageUri = (uri: string | null) => writeImage(BUSINESS_PREFIX, uri);