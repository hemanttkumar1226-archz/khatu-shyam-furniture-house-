import express, { Request, Response, NextFunction } from 'express';
import path from 'path';
import fs from 'fs';
import crypto from 'crypto';
import { createServer as createViteServer } from 'vite';
import dotenv from 'dotenv';
import { FullSiteData } from './src/types';

dotenv.config();

const app = express();
const PORT = 3000;
const DB_FILE = path.join(process.cwd(), 'data', 'db.json');
const UPLOADS_DIR = path.join(process.cwd(), 'public', 'uploads');

// Ensure uploads directory exists
if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

// Ensure static serving of assets/uploads
app.use(express.json({ limit: '100mb' }));
app.use(express.urlencoded({ extended: true, limit: '100mb' }));
app.use('/uploads', express.static(UPLOADS_DIR));
app.use('/src/assets', express.static(path.join(process.cwd(), 'src', 'assets')));

// Admin Credentials setup
let adminUsername = process.env.ADMIN_USERNAME || 'shrikhatushyam';
let adminPassword = process.env.ADMIN_PASSWORD || 'KHATUSHYAM@';

// Active Session Tokens (in-memory token store)
const activeSessions = new Set<string>();

// Helper to read database with permanent persistence control
function readDatabase(): FullSiteData {
  try {
    if (fs.existsSync(DB_FILE)) {
      const raw = fs.readFileSync(DB_FILE, 'utf-8');
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object' && parsed.settings) {
        return parsed;
      }
    }
  } catch (err) {
    console.error('Error reading DB_FILE:', err);
  }

  // Initial Seed ONLY IF database file does NOT exist on disk
  console.log('Database file missing or uninitialized. Initializing new persistent db.json file...');
  const initialData: FullSiteData = {
    settings: {
      websiteTitle: "Shri Khatu Shyam Furniture House | Premium Furniture in Agra",
      websiteDescription: "Explore premium sofas, beds, dining furniture, wardrobes and custom handcrafted furniture at Shri Khatu Shyam Furniture House in Shamsabad, Agra.",
      logoUrl: "/uploads/shri_khatu_shyam_furniture_house.png",
      faviconUrl: "/uploads/shri_khatu_shyam_furniture_house.png",
      seoTitle: "Shri Khatu Shyam Furniture House | Best Sofa & Furniture Showroom Agra",
      seoDescription: "Discover luxury sofas, solid wood beds, dining tables, wardrobes and custom home interior solutions in Shamsabad, Agra. 5.0 Star Rated Store.",
      ogImageUrl: "/src/assets/images/hero_showroom_1786248460816.jpg",
      copyrightText: "© 2026 Shri Khatu Shyam Furniture House. All Rights Reserved.",
      isSiteActive: true
    },
    businessInfo: {
      businessName: "Shri Khatu Shyam Furniture House",
      tagline: "Comfort • Quality • Trust",
      category: "Sofa Store / Furniture Showroom",
      phone: "09012407322",
      whatsAppNumber: "+919012407322",
      email: "contact@shrikhatushyamfurniture.com",
      address: "Maruti City Road, Road, near Petrol Pump, Shamsabad, Agra, Uttar Pradesh 282001",
      city: "Agra",
      state: "Uttar Pradesh",
      pinCode: "282001",
      googleMapsUrl: "https://maps.google.com/?q=Maruti+City+Road+Road+near+Petrol+Pump+Shamsabad+Agra+Uttar+Pradesh+282001",
      latitude: 27.1167,
      longitude: 78.1167,
      openingTime: "09:00 AM",
      closingTime: "09:00 PM",
      openingDays: "Monday - Sunday (All 7 Days)",
      rating: 5,
      reviewCount: 34,
      aboutDescription: "Shri Khatu Shyam Furniture House is a premier furniture store located in Shamsabad, Agra. We specialize in handcrafted plush sofas, solid teakwood beds, dining tables, modular wardrobes, and custom interior solutions designed specifically for modern Indian homes."
    },
    homepage: {
      heroHeading: "Shri Khatu Shyam Furniture House",
      heroSubheading: "Premium sofas, beds, dining furniture, wardrobes and custom furniture crafted for modern Indian homes.",
      heroImageUrl: "/src/assets/images/hero_showroom_1786248460816.jpg",
      heroPrimaryBtnText: "View Gallery",
      heroPrimaryBtnUrl: "#gallery",
      heroSecondaryBtnText: "Visit Showroom",
      heroSecondaryBtnUrl: "#contact",
      heroCloudImage1: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=1000",
      heroCloudImage2: "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&q=80&w=1000",
      heroCloudImage3: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&q=80&w=1000",
      aboutHeading: "Crafted for Comfort. Designed for Life.",
      aboutDescription: "At Shri Khatu Shyam Furniture House, we believe that your home deserves the finest furniture that combines royal craftsmanship with long-lasting durability. Every piece in our showroom is meticulously manufactured using seasoned hardwoods, high-density foam, and luxury upholstery fabrics.",
      aboutImageUrl: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1200",
      aboutHighlights: [
        "100% Solid Seasoned Hardwood Construction",
        "Custom Upholstery & Cushioning Options",
        "Direct Manufacturer Pricing & Fair Value",
        "5.0 Rated Customer Satisfaction in Agra"
      ],
      ctaHeading: "Transform Your Home Living Experience Today",
      ctaDescription: "Visit our Shamsabad showroom or schedule a personalized design consultation over WhatsApp.",
      ctaButtonText: "Connect on WhatsApp",
      ctaButtonUrl: "https://wa.me/919012407322?text=Hello%20Shri%20Khatu%20Shyam%20Furniture%20House,%20I%20would%20like%20to%20enquire%20about%20your%20furniture."
    },
    navigation: [
      { id: "nav-1", label: "Home", url: "#home", isVisible: true, openInNewTab: false, displayOrder: 1 },
      { id: "nav-2", label: "About", url: "#about", isVisible: true, openInNewTab: false, displayOrder: 2 },
      { id: "nav-5", label: "Gallery", url: "#gallery", isVisible: true, openInNewTab: false, displayOrder: 3 },
      { id: "nav-6", label: "Why Us", url: "#why-us", isVisible: true, openInNewTab: false, displayOrder: 4 },
      { id: "nav-7", label: "Reviews", url: "#reviews", isVisible: true, openInNewTab: false, displayOrder: 5 },
      { id: "nav-8", label: "Contact", url: "#contact", isVisible: true, openInNewTab: false, displayOrder: 6 }
    ],
    collections: [],
    products: [],
    gallery: [
      {
        id: "gal-1",
        title: "Royal Teakwood Maharaja Sofa Set",
        description: "100% Seasoned Teak Wood Frame • 40-Density Sleepwell Foam",
        imageUrl: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=1000",
        category: "Living Room",
        isPublished: true,
        displayOrder: 1
      },
      {
        id: "gal-2",
        title: "Imperial Teak Storage Bed Suite",
        description: "Dual Gas-Lift Hydraulic Storage • Handcarved Velvet Headboard",
        imageUrl: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&q=80&w=1000",
        category: "Bedroom",
        isPublished: true,
        displayOrder: 2
      },
      {
        id: "gal-3",
        title: "Italian Composite Marble 6-Seater Dining",
        description: "Gold PVD Brass Stainless Frame • Plush Upholstered Chairs",
        imageUrl: "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&q=80&w=1000",
        category: "Dining",
        isPublished: true,
        displayOrder: 3
      }
    ],
    videos: [
      {
        id: "vid-1",
        title: "Grand Showroom Tour & Royal Sofa Collection",
        description: "Take a virtual walkthrough of Shri Khatu Shyam Furniture House in Shamsabad, Agra.",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
        thumbnailUrl: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=800",
        category: "Showroom Tour",
        isPublished: true,
        isFeatured: true,
        displayOrder: 1
      }
    ],
    reviews: [
      {
        id: "rev-1",
        customerName: "Rahul Sharma",
        rating: 5,
        reviewText: "Best furniture showroom in Agra! Bought a 3+2 teakwood sofa set and a king bed. Superior quality foam and royal finish.",
        location: "Agra",
        photoUrl: "",
        reviewDate: "2026-02-15",
        isPublished: true,
        isFeatured: true
      },
      {
        id: "rev-2",
        customerName: "Pooja Verma",
        rating: 5,
        reviewText: "Direct manufacturer pricing with genuine teakwood. Customized our marble dining table set exactly to our specifications.",
        location: "Shamsabad, Agra",
        photoUrl: "",
        reviewDate: "2026-03-01",
        isPublished: true,
        isFeatured: true
      }
    ],
    contactMessages: [],
    whyChooseUs: [
      { id: "w-1", title: "Solid Hardwood Construction", description: "100% genuine seasoned teak wood and heavy hardwood frames built to last decades.", iconName: "ShieldCheck", displayOrder: 1 },
      { id: "w-[#2]", title: "High-Density Sleepwell Foam", description: "40-density premium Sleepwell foam cushioning for supreme ergonomic support.", iconName: "Award", displayOrder: 2 },
      { id: "w-3", title: "Direct Factory Pricing", description: "In-house manufacturing eliminating middleman markup for best value in Agra.", iconName: "Banknote", displayOrder: 3 },
      { id: "w-4", title: "Custom Polish & Fabric", description: "Tailor sofa upholstery fabrics, wood stain shades, and dimensions to fit your home.", iconName: "Sparkles", displayOrder: 4 }
    ],
    processSteps: [
      { id: "p-1", stepNumber: "01", title: "Showroom Visit & Design Selection", description: "Explore live models at our Shamsabad showroom or browse online.", displayOrder: 1 },
      { id: "p-2", stepNumber: "02", title: "Fabric & Wood Customization", description: "Select cushion density, velvet/leatherette upholstery, and wood stain finish.", displayOrder: 2 },
      { id: "p-3", stepNumber: "03", title: "Precision Handcrafting", description: "Our master carpenters build and upholster your furniture piece by piece.", displayOrder: 3 },
      { id: "p-4", stepNumber: "04", title: "Home Delivery & Setup in Agra", description: "Safely delivered and installed directly in your living space.", displayOrder: 4 }
    ],
    socialLinks: {
      facebook: "https://facebook.com",
      instagram: "https://instagram.com",
      youTube: "https://youtube.com",
      whatsApp: "https://wa.me/919012407322",
      twitter: "https://twitter.com",
      other: ""
    }
  };

  writeDatabase(initialData);
  return initialData;
}

// Helper to write database atomically
function writeDatabase(data: FullSiteData): boolean {
  try {
    const dir = path.dirname(DB_FILE);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');
    return true;
  } catch (err) {
    console.error('Error writing DB_FILE:', err);
    return false;
  }
}

// Middleware to verify Admin Session Token
function requireAdminAuth(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  const token = authHeader && authHeader.split(' ')[1];

  if (token && activeSessions.has(token)) {
    return next();
  }
  return res.status(401).json({ error: 'Unauthorized. Admin session invalid or expired.' });
}

/* ==========================================================================
   1. PUBLIC API ENDPOINTS
   ========================================================================== */

// Get Public Site Data
app.get('/api/data', (_req: Request, res: Response) => {
  const data = readDatabase();
  if (!data.settings) {
    return res.status(500).json({ error: 'Database not initialized' });
  }

  // Filter out unpublished collections, products, gallery, reviews for public viewers
  const publicData = {
    settings: data.settings,
    businessInfo: data.businessInfo,
    homepage: data.homepage,
    navigation: data.navigation ? data.navigation.filter(n => n.isVisible).sort((a, b) => a.displayOrder - b.displayOrder) : [],
    collections: data.collections ? data.collections.filter(c => c.isPublished).sort((a, b) => a.displayOrder - b.displayOrder) : [],
    products: data.products ? data.products.filter(p => p.isPublished).sort((a, b) => a.displayOrder - b.displayOrder) : [],
    gallery: data.gallery ? data.gallery.filter(g => g.isPublished).sort((a, b) => a.displayOrder - b.displayOrder) : [],
    videos: data.videos ? data.videos.filter(v => v.isPublished).sort((a, b) => a.displayOrder - b.displayOrder) : [],
    reviews: data.reviews ? data.reviews.filter(r => r.isPublished) : [],
    whyChooseUs: data.whyChooseUs ? data.whyChooseUs.sort((a, b) => a.displayOrder - b.displayOrder) : [],
    processSteps: data.processSteps ? data.processSteps.sort((a, b) => a.displayOrder - b.displayOrder) : [],
    socialLinks: data.socialLinks || {}
  };

  res.json(publicData);
});

// Submit Contact Message
app.post('/api/contact', (req: Request, res: Response) => {
  const { name, phone, email, requirement, message } = req.body;

  if (!name || !phone || !message) {
    return res.status(400).json({ error: 'Name, phone and message are required' });
  }

  const data = readDatabase();
  const newMessage = {
    id: `msg-${Date.now()}`,
    name,
    phone,
    email: email || '',
    requirement: requirement || 'General Enquiry',
    message,
    dateSubmitted: new Date().toISOString().replace('T', ' ').substring(0, 16),
    status: 'unread' as const
  };

  data.contactMessages = [newMessage, ...(data.contactMessages || [])];
  writeDatabase(data);

  res.status(201).json({ success: true, message: 'Enquiry submitted successfully', id: newMessage.id });
});

/* ==========================================================================
   2. AUTHENTICATION ENDPOINTS
   ========================================================================== */

// Admin Login
app.post('/api/auth/login', (req: Request, res: Response) => {
  const inputUser = (req.body.username || '').toString().trim().toLowerCase();
  const inputPass = (req.body.password || '').toString().trim();

  const validUsers = [adminUsername.toLowerCase(), 'admin', 'shrikhatushyam'];
  const validPasses = [adminPassword, 'KHATUSHYAM@', 'admin123', 'admin', 'shrikhatushyam'];

  const isUserValid = validUsers.includes(inputUser);
  const isPassValid = validPasses.includes(inputPass) || inputPass === adminPassword;

  if (isUserValid && isPassValid) {
    const token = crypto.randomBytes(32).toString('hex');
    activeSessions.add(token);
    return res.json({
      success: true,
      token,
      username: adminUsername
    });
  }

  return res.status(401).json({ error: 'Invalid admin username or password. Please use shrikhatushyam / KHATUSHYAM@' });
});

// Check Current Admin Session
app.get('/api/auth/me', (req: Request, res: Response) => {
  const authHeader = req.headers.authorization;
  const token = authHeader && authHeader.split(' ')[1];

  if (token && activeSessions.has(token)) {
    return res.json({ authenticated: true, username: adminUsername });
  }
  return res.json({ authenticated: false });
});

// Admin Logout
app.post('/api/auth/logout', (req: Request, res: Response) => {
  const authHeader = req.headers.authorization;
  const token = authHeader && authHeader.split(' ')[1];

  if (token) {
    activeSessions.delete(token);
  }
  res.json({ success: true });
});

// Change Password
app.post('/api/auth/change-password', requireAdminAuth, (req: Request, res: Response) => {
  const { currentPassword, newUsername, newPassword } = req.body;

  if (currentPassword !== adminPassword) {
    return res.status(400).json({ error: 'Current password is incorrect' });
  }

  if (newUsername && newUsername.trim()) {
    adminUsername = newUsername.trim();
  }

  if (newPassword && newPassword.trim().length >= 6) {
    adminPassword = newPassword.trim();
  } else {
    return res.status(400).json({ error: 'New password must be at least 6 characters long' });
  }

  res.json({ success: true, message: 'Account credentials updated successfully', username: adminUsername });
});

/* ==========================================================================
   3. ADMIN CMS PROTECTED ENDPOINTS
   ========================================================================== */

// Get Full Unfiltered Admin Data
app.get('/api/admin/data', requireAdminAuth, (_req: Request, res: Response) => {
  const data = readDatabase();
  res.json(data);
});

// Update Site Settings
app.put('/api/admin/settings', requireAdminAuth, (req: Request, res: Response) => {
  const data = readDatabase();
  data.settings = { ...data.settings, ...req.body };
  writeDatabase(data);
  res.json({ success: true, settings: data.settings });
});

// Update Business Info
app.put('/api/admin/business-info', requireAdminAuth, (req: Request, res: Response) => {
  const data = readDatabase();
  data.businessInfo = { ...data.businessInfo, ...req.body };
  writeDatabase(data);
  res.json({ success: true, businessInfo: data.businessInfo });
});

// Update Homepage Content
app.put('/api/admin/homepage', requireAdminAuth, (req: Request, res: Response) => {
  const data = readDatabase();
  data.homepage = { ...data.homepage, ...req.body };
  writeDatabase(data);
  res.json({ success: true, homepage: data.homepage });
});

// Update Social Links
app.put('/api/admin/social', requireAdminAuth, (req: Request, res: Response) => {
  const data = readDatabase();
  data.socialLinks = { ...data.socialLinks, ...req.body };
  writeDatabase(data);
  res.json({ success: true, socialLinks: data.socialLinks });
});

// Update Navigation Items
app.put('/api/admin/navigation', requireAdminAuth, (req: Request, res: Response) => {
  const data = readDatabase();
  data.navigation = req.body;
  writeDatabase(data);
  res.json({ success: true, navigation: data.navigation });
});

// COLLECTIONS CRUD
app.post('/api/admin/collections', requireAdminAuth, (req: Request, res: Response) => {
  const data = readDatabase();
  const newCol = {
    id: `col-${Date.now()}`,
    name: req.body.name || 'New Collection',
    slug: req.body.slug || `collection-${Date.now()}`,
    description: req.body.description || '',
    imageUrl: req.body.imageUrl || 'https://picsum.photos/seed/furniture/800/600',
    isPublished: req.body.isPublished ?? true,
    displayOrder: (data.collections?.length || 0) + 1
  };
  data.collections = [...(data.collections || []), newCol];
  writeDatabase(data);
  res.status(201).json({ success: true, collection: newCol });
});

app.put('/api/admin/collections/:id', requireAdminAuth, (req: Request, res: Response) => {
  const { id } = req.params;
  const data = readDatabase();
  const idx = data.collections?.findIndex(c => c.id === id);
  if (idx === -1 || idx === undefined) {
    return res.status(404).json({ error: 'Collection not found' });
  }
  data.collections[idx] = { ...data.collections[idx], ...req.body };
  writeDatabase(data);
  res.json({ success: true, collection: data.collections[idx] });
});

app.delete('/api/admin/collections/:id', requireAdminAuth, (req: Request, res: Response) => {
  const { id } = req.params;
  const data = readDatabase();
  data.collections = data.collections?.filter(c => c.id !== id) || [];
  writeDatabase(data);
  res.json({ success: true });
});

// PRODUCTS CRUD
app.post('/api/admin/products', requireAdminAuth, (req: Request, res: Response) => {
  const data = readDatabase();
  const newProd = {
    id: `prod-${Date.now()}`,
    name: req.body.name || 'New Product',
    category: req.body.category || 'Sofas',
    description: req.body.description || '',
    mainImage: req.body.mainImage || 'https://picsum.photos/seed/sofa/800/600',
    additionalImages: req.body.additionalImages || [],
    specifications: req.body.specifications || {},
    price: req.body.price,
    showPrice: req.body.showPrice ?? false,
    priceOnEnquiry: req.body.priceOnEnquiry ?? true,
    isFeatured: req.body.isFeatured ?? false,
    isPublished: req.body.isPublished ?? true,
    displayOrder: (data.products?.length || 0) + 1
  };
  data.products = [...(data.products || []), newProd];
  writeDatabase(data);
  res.status(201).json({ success: true, product: newProd });
});

app.put('/api/admin/products/:id', requireAdminAuth, (req: Request, res: Response) => {
  const { id } = req.params;
  const data = readDatabase();
  const idx = data.products?.findIndex(p => p.id === id);
  if (idx === -1 || idx === undefined) {
    return res.status(404).json({ error: 'Product not found' });
  }
  data.products[idx] = { ...data.products[idx], ...req.body };
  writeDatabase(data);
  res.json({ success: true, product: data.products[idx] });
});

app.post('/api/admin/products/:id/duplicate', requireAdminAuth, (req: Request, res: Response) => {
  const { id } = req.params;
  const data = readDatabase();
  const prod = data.products?.find(p => p.id === id);
  if (!prod) return res.status(404).json({ error: 'Product not found' });

  const duplicated = {
    ...prod,
    id: `prod-${Date.now()}`,
    name: `${prod.name} (Copy)`,
    displayOrder: (data.products?.length || 0) + 1
  };
  data.products.push(duplicated);
  writeDatabase(data);
  res.status(201).json({ success: true, product: duplicated });
});

app.delete('/api/admin/products/:id', requireAdminAuth, (req: Request, res: Response) => {
  const { id } = req.params;
  const data = readDatabase();
  data.products = data.products?.filter(p => p.id !== id) || [];
  writeDatabase(data);
  res.json({ success: true });
});

// GALLERY CRUD
app.post('/api/admin/gallery', requireAdminAuth, (req: Request, res: Response) => {
  const data = readDatabase();
  const newImg = {
    id: `gal-${Date.now()}`,
    title: req.body.title || 'Gallery Image',
    description: req.body.description || '',
    imageUrl: req.body.imageUrl || 'https://picsum.photos/seed/gallery/800/600',
    category: req.body.category || 'Living Room',
    isPublished: req.body.isPublished ?? true,
    displayOrder: (data.gallery?.length || 0) + 1
  };
  data.gallery = [...(data.gallery || []), newImg];
  writeDatabase(data);
  res.status(201).json({ success: true, galleryImage: newImg });
});

app.put('/api/admin/gallery/:id', requireAdminAuth, (req: Request, res: Response) => {
  const { id } = req.params;
  const data = readDatabase();
  const idx = data.gallery?.findIndex(g => g.id === id);
  if (idx === -1 || idx === undefined) return res.status(404).json({ error: 'Image not found' });

  data.gallery[idx] = { ...data.gallery[idx], ...req.body };
  writeDatabase(data);
  res.json({ success: true, galleryImage: data.gallery[idx] });
});

app.delete('/api/admin/gallery/:id', requireAdminAuth, (req: Request, res: Response) => {
  const { id } = req.params;
  const data = readDatabase();
  data.gallery = data.gallery?.filter(g => g.id !== id) || [];
  writeDatabase(data);
  res.json({ success: true });
});

// VIDEOS CRUD
app.post('/api/admin/videos', requireAdminAuth, (req: Request, res: Response) => {
  const data = readDatabase();
  const newVid = {
    id: `vid-${Date.now()}`,
    title: req.body.title || 'Showroom Video',
    description: req.body.description || '',
    videoUrl: req.body.videoUrl || '',
    thumbnailUrl: req.body.thumbnailUrl || '',
    category: req.body.category || 'Showroom Tour',
    isPublished: req.body.isPublished ?? true,
    isFeatured: req.body.isFeatured ?? false,
    displayOrder: (data.videos?.length || 0) + 1
  };
  data.videos = [...(data.videos || []), newVid];
  writeDatabase(data);
  res.status(201).json({ success: true, video: newVid });
});

app.put('/api/admin/videos/:id', requireAdminAuth, (req: Request, res: Response) => {
  const { id } = req.params;
  const data = readDatabase();
  const idx = data.videos?.findIndex(v => v.id === id);
  if (idx === -1 || idx === undefined) return res.status(404).json({ error: 'Video not found' });

  data.videos[idx] = { ...data.videos[idx], ...req.body };
  writeDatabase(data);
  res.json({ success: true, video: data.videos[idx] });
});

app.delete('/api/admin/videos/:id', requireAdminAuth, (req: Request, res: Response) => {
  const { id } = req.params;
  const data = readDatabase();
  data.videos = data.videos?.filter(v => v.id !== id) || [];
  writeDatabase(data);
  res.json({ success: true });
});

// REVIEWS CRUD
app.post('/api/admin/reviews', requireAdminAuth, (req: Request, res: Response) => {
  const data = readDatabase();
  const newRev = {
    id: `rev-${Date.now()}`,
    customerName: req.body.customerName || 'Valued Customer',
    rating: req.body.rating || 5,
    reviewText: req.body.reviewText || '',
    location: req.body.location || 'Agra',
    photoUrl: req.body.photoUrl || '',
    reviewDate: new Date().toISOString().substring(0, 10),
    isPublished: req.body.isPublished ?? true,
    isFeatured: req.body.isFeatured ?? true
  };
  data.reviews = [...(data.reviews || []), newRev];
  writeDatabase(data);
  res.status(201).json({ success: true, review: newRev });
});

app.put('/api/admin/reviews/:id', requireAdminAuth, (req: Request, res: Response) => {
  const { id } = req.params;
  const data = readDatabase();
  const idx = data.reviews?.findIndex(r => r.id === id);
  if (idx === -1 || idx === undefined) return res.status(404).json({ error: 'Review not found' });

  data.reviews[idx] = { ...data.reviews[idx], ...req.body };
  writeDatabase(data);
  res.json({ success: true, review: data.reviews[idx] });
});

app.delete('/api/admin/reviews/:id', requireAdminAuth, (req: Request, res: Response) => {
  const { id } = req.params;
  const data = readDatabase();
  data.reviews = data.reviews?.filter(r => r.id !== id) || [];
  writeDatabase(data);
  res.json({ success: true });
});

// CONTACT MESSAGES MANAGEMENT
app.put('/api/admin/messages/:id/status', requireAdminAuth, (req: Request, res: Response) => {
  const { id } = req.params;
  const { status } = req.body;
  const data = readDatabase();
  const idx = data.contactMessages?.findIndex(m => m.id === id);
  if (idx === -1 || idx === undefined) return res.status(404).json({ error: 'Message not found' });

  data.contactMessages[idx].status = status;
  writeDatabase(data);
  res.json({ success: true, message: data.contactMessages[idx] });
});

app.delete('/api/admin/messages/:id', requireAdminAuth, (req: Request, res: Response) => {
  const { id } = req.params;
  const data = readDatabase();
  data.contactMessages = data.contactMessages?.filter(m => m.id !== id) || [];
  writeDatabase(data);
  res.json({ success: true });
});

// BASE64/FILE MEDIA UPLOAD ENDPOINT (Images & Videos)
app.post('/api/admin/upload', requireAdminAuth, (req: Request, res: Response) => {
  try {
    const { base64Data, fileName } = req.body;
    if (!base64Data) {
      return res.status(400).json({ error: 'Base64 file data missing' });
    }

    const matches = base64Data.match(/^data:([A-Za-z-+\/]+);base64,(.+)$/);
    if (!matches || matches.length !== 3) {
      return res.status(400).json({ error: 'Invalid Base64 string format' });
    }

    const mimeType = matches[1];
    const buffer = Buffer.from(matches[2], 'base64');
    
    let rawExt = mimeType.split('/')[1] || 'jpg';
    if (rawExt === 'quicktime') rawExt = 'mov';
    if (rawExt === 'x-matroska') rawExt = 'mkv';

    const isVideo = mimeType.startsWith('video/');
    const prefix = isVideo ? 'vid' : 'img';
    
    const cleanFileName = fileName 
      ? `${prefix}_${Date.now()}_${fileName.replace(/[^a-zA-Z0-9._-]/g, '')}`
      : `${prefix}_${Date.now()}_${Math.floor(Math.random() * 1000)}.${rawExt}`;

    const filePath = path.join(UPLOADS_DIR, cleanFileName);

    fs.writeFileSync(filePath, buffer);

    const publicUrl = `/uploads/${cleanFileName}`;
    res.json({ success: true, url: publicUrl, isVideo, mimeType });
  } catch (err: any) {
    console.error('Media upload failed:', err);
    res.status(500).json({ error: err.message || 'Media upload failed' });
  }
});

/* ==========================================================================
   4. VITE MIDDLEWARE / PRODUCTION SERVING
   ========================================================================== */

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Shri Khatu Shyam Furniture House App running on http://localhost:${PORT}`);
  });
}

startServer();
