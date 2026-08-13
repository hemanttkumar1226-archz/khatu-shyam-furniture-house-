export interface SiteSettings {
  websiteTitle: string;
  websiteDescription: string;
  logoUrl: string;
  faviconUrl: string;
  seoTitle: string;
  seoDescription: string;
  ogImageUrl: string;
  copyrightText: string;
  isSiteActive: boolean;
}

export interface BusinessInfo {
  businessName: string;
  tagline: string;
  category: string;
  phone: string;
  whatsAppNumber: string;
  email: string;
  address: string;
  city: string;
  state: string;
  pinCode: string;
  googleMapsUrl: string;
  latitude: number;
  longitude: number;
  openingTime: string;
  closingTime: string;
  openingDays: string;
  rating: number;
  reviewCount: number;
  aboutDescription: string;
}

export interface HomepageContent {
  heroHeading: string;
  heroSubheading: string;
  heroImageUrl: string;
  heroPrimaryBtnText: string;
  heroPrimaryBtnUrl: string;
  heroSecondaryBtnText: string;
  heroSecondaryBtnUrl: string;
  
  // Hero Floating Cloud Images (Admin Controlled)
  heroCloudImage1?: string;
  heroCloudImage2?: string;
  heroCloudImage3?: string;

  aboutHeading: string;
  aboutDescription: string;
  aboutImageUrl: string;
  aboutHighlights: string[];

  ctaHeading: string;
  ctaDescription: string;
  ctaButtonText: string;
  ctaButtonUrl: string;
}

export interface NavigationItem {
  id: string;
  label: string;
  url: string;
  isVisible: boolean;
  openInNewTab: boolean;
  displayOrder: number;
}

export interface Collection {
  id: string;
  name: string;
  slug: string;
  description: string;
  imageUrl: string;
  isPublished: boolean;
  displayOrder: number;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  mainImage: string;
  additionalImages: string[];
  specifications: Record<string, string>;
  price?: number;
  showPrice: boolean;
  priceOnEnquiry: boolean;
  isFeatured: boolean;
  isPublished: boolean;
  displayOrder: number;
}

export interface GalleryImage {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  category: string; // e.g., "Living Room", "Bedroom", "Dining", "Office", "Custom Furniture", "Showroom"
  isPublished: boolean;
  displayOrder: number;
}

export interface Review {
  id: string;
  customerName: string;
  rating: number;
  reviewText: string;
  location: string;
  photoUrl?: string;
  reviewDate: string;
  isPublished: boolean;
  isFeatured: boolean;
}

export interface WhyChooseUsItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  displayOrder: number;
}

export interface ProcessStep {
  id: string;
  stepNumber: string;
  title: string;
  description: string;
  displayOrder: number;
}

export interface SocialLinks {
  instagram: string;
  facebook: string;
  youTube: string;
  whatsApp: string;
  twitter: string;
  other: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  phone: string;
  email: string;
  requirement: string;
  message: string;
  dateSubmitted: string;
  status: 'unread' | 'read' | 'archived';
}

export interface VideoItem {
  id: string;
  title: string;
  description: string;
  videoUrl: string;
  thumbnailUrl?: string;
  category: string;
  isPublished: boolean;
  isFeatured?: boolean;
  displayOrder: number;
}

export interface FullSiteData {
  settings: SiteSettings;
  businessInfo: BusinessInfo;
  homepage: HomepageContent;
  navigation: NavigationItem[];
  collections: Collection[];
  products: Product[];
  gallery: GalleryImage[];
  videos: VideoItem[];
  reviews: Review[];
  whyChooseUs: WhyChooseUsItem[];
  processSteps: ProcessStep[];
  socialLinks: SocialLinks;
  contactMessages: ContactMessage[];
}

export type CollectionItem = Collection;
export type ProductItem = Product;
export type GalleryItem = GalleryImage;
export type ReviewItem = Review;
export type VideoItemType = VideoItem;
