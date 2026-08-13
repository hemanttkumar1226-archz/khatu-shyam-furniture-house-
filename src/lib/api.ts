import { FullSiteData, SiteSettings, BusinessInfo, HomepageContent, Collection, Product, GalleryImage, Review, NavigationItem, SocialLinks, ContactMessage } from '../types';

const TOKEN_KEY = 'admin_session_token';

export function getAuthToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function setAuthToken(token: string) {
  localStorage.setItem(TOKEN_KEY, token);
}

export function removeAuthToken() {
  localStorage.removeItem(TOKEN_KEY);
}

// Helper for authenticated headers
function getHeaders(): Record<string, string> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  const token = getAuthToken();
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  return headers;
}

// Fetch Public Site Data
export async function fetchPublicData(): Promise<FullSiteData> {
  const res = await fetch('/api/data');
  if (!res.ok) {
    throw new Error('Failed to load website data');
  }
  return res.json();
}

// Submit Contact Enquiry
export async function sendContactEnquiry(payload: {
  name: string;
  phone: string;
  email?: string;
  requirement?: string;
  message: string;
}) {
  const res = await fetch('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Failed to submit enquiry');
  return data;
}

// Admin Auth
export async function loginAdmin(username: string, password: string) {
  const res = await fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Invalid credentials');
  if (data.token) {
    setAuthToken(data.token);
  }
  return data;
}

export async function checkAdminAuth(): Promise<{ authenticated: boolean; username?: string }> {
  const token = getAuthToken();
  if (!token) return { authenticated: false };

  try {
    const res = await fetch('/api/auth/me', { headers: getHeaders() });
    if (!res.ok) return { authenticated: false };
    return res.json();
  } catch {
    return { authenticated: false };
  }
}

export async function logoutAdmin() {
  try {
    await fetch('/api/auth/logout', { method: 'POST', headers: getHeaders() });
  } finally {
    removeAuthToken();
  }
}

export async function changeAdminPassword(payload: { currentPassword: string; newUsername?: string; newPassword?: string }) {
  const res = await fetch('/api/auth/change-password', {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Failed to update credentials');
  return data;
}

// Admin Data Management
export async function fetchAdminData(): Promise<FullSiteData> {
  const res = await fetch('/api/admin/data', { headers: getHeaders() });
  if (!res.ok) throw new Error('Unauthorized or session expired');
  return res.json();
}

export async function updateSettings(settings: Partial<SiteSettings>) {
  const res = await fetch('/api/admin/settings', {
    method: 'PUT',
    headers: getHeaders(),
    body: JSON.stringify(settings),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Failed to update settings');
  return data;
}

export async function updateBusinessInfo(info: Partial<BusinessInfo>) {
  const res = await fetch('/api/admin/business-info', {
    method: 'PUT',
    headers: getHeaders(),
    body: JSON.stringify(info),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Failed to update business info');
  return data;
}

export async function updateHomepage(content: Partial<HomepageContent>) {
  const res = await fetch('/api/admin/homepage', {
    method: 'PUT',
    headers: getHeaders(),
    body: JSON.stringify(content),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Failed to update homepage');
  return data;
}

export async function updateSocialLinks(links: Partial<SocialLinks>) {
  const res = await fetch('/api/admin/social', {
    method: 'PUT',
    headers: getHeaders(),
    body: JSON.stringify(links),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Failed to update social links');
  return data;
}

export async function updateNavigation(items: NavigationItem[]) {
  const res = await fetch('/api/admin/navigation', {
    method: 'PUT',
    headers: getHeaders(),
    body: JSON.stringify(items),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Failed to update navigation');
  return data;
}

// Collection CRUD
export async function createCollection(collection: Partial<Collection>) {
  const res = await fetch('/api/admin/collections', {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify(collection),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Failed to create collection');
  return data;
}

export async function updateCollection(id: string, collection: Partial<Collection>) {
  const res = await fetch(`/api/admin/collections/${id}`, {
    method: 'PUT',
    headers: getHeaders(),
    body: JSON.stringify(collection),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Failed to update collection');
  return data;
}

export async function deleteCollection(id: string) {
  const res = await fetch(`/api/admin/collections/${id}`, {
    method: 'DELETE',
    headers: getHeaders(),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Failed to delete collection');
  return data;
}

// Product CRUD
export async function createProduct(product: Partial<Product>) {
  const res = await fetch('/api/admin/products', {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify(product),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Failed to create product');
  return data;
}

export async function updateProduct(id: string, product: Partial<Product>) {
  const res = await fetch(`/api/admin/products/${id}`, {
    method: 'PUT',
    headers: getHeaders(),
    body: JSON.stringify(product),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Failed to update product');
  return data;
}

export async function duplicateProduct(id: string) {
  const res = await fetch(`/api/admin/products/${id}/duplicate`, {
    method: 'POST',
    headers: getHeaders(),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Failed to duplicate product');
  return data;
}

export async function deleteProduct(id: string) {
  const res = await fetch(`/api/admin/products/${id}`, {
    method: 'DELETE',
    headers: getHeaders(),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Failed to delete product');
  return data;
}

// Gallery CRUD
export async function createGalleryImage(image: Partial<GalleryImage>) {
  const res = await fetch('/api/admin/gallery', {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify(image),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Failed to add gallery image');
  return data;
}

export async function updateGalleryImage(id: string, image: Partial<GalleryImage>) {
  const res = await fetch(`/api/admin/gallery/${id}`, {
    method: 'PUT',
    headers: getHeaders(),
    body: JSON.stringify(image),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Failed to update gallery image');
  return data;
}

export async function deleteGalleryImage(id: string) {
  const res = await fetch(`/api/admin/gallery/${id}`, {
    method: 'DELETE',
    headers: getHeaders(),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Failed to delete gallery image');
  return data;
}

// Videos CRUD
export async function createVideo(video: Partial<import('../types').VideoItem>) {
  const res = await fetch('/api/admin/videos', {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify(video),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Failed to add video');
  return data;
}

export async function updateVideo(id: string, video: Partial<import('../types').VideoItem>) {
  const res = await fetch(`/api/admin/videos/${id}`, {
    method: 'PUT',
    headers: getHeaders(),
    body: JSON.stringify(video),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Failed to update video');
  return data;
}

export async function deleteVideo(id: string) {
  const res = await fetch(`/api/admin/videos/${id}`, {
    method: 'DELETE',
    headers: getHeaders(),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Failed to delete video');
  return data;
}

// Reviews CRUD
export async function createReview(review: Partial<Review>) {
  const res = await fetch('/api/admin/reviews', {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify(review),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Failed to add review');
  return data;
}

export async function updateReview(id: string, review: Partial<Review>) {
  const res = await fetch(`/api/admin/reviews/${id}`, {
    method: 'PUT',
    headers: getHeaders(),
    body: JSON.stringify(review),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Failed to update review');
  return data;
}

export async function deleteReview(id: string) {
  const res = await fetch(`/api/admin/reviews/${id}`, {
    method: 'DELETE',
    headers: getHeaders(),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Failed to delete review');
  return data;
}

// Contact Messages CRUD
export async function updateMessageStatus(id: string, status: 'unread' | 'read' | 'archived') {
  const res = await fetch(`/api/admin/messages/${id}/status`, {
    method: 'PUT',
    headers: getHeaders(),
    body: JSON.stringify({ status }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Failed to update message status');
  return data;
}

export async function deleteMessage(id: string) {
  const res = await fetch(`/api/admin/messages/${id}`, {
    method: 'DELETE',
    headers: getHeaders(),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Failed to delete message');
  return data;
}

// Upload Image
export async function uploadImage(base64Data: string, fileName?: string): Promise<string> {
  const res = await fetch('/api/admin/upload', {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify({ base64Data, fileName }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Failed to upload image');
  return data.url;
}

// Aliases for compatibility
export const addCollection = createCollection;
export const addProduct = createProduct;
export const addGalleryImage = createGalleryImage;
export const addReview = createReview;
export const updateHeroSection = updateHomepage;
export const markMessageRead = updateMessageStatus;
export const updateAdminCredentials = async (username: string, currentPass: string, newPass: string) => {
  return changeAdminPassword({ currentPassword: currentPass, newUsername: username, newPassword: newPass });
};
