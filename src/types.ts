export interface MedicineItem {
  id: string;
  name: string;
  brand: string;
  category: string;
  mrp: number;
  discountPrice?: number;
  availableQuantity: number;
  expiry: string;
  status: 'Available' | 'Limited Stock' | 'Out of Stock';
  prescriptionRequired: boolean;
  dosageForm?: string;
  image?: string;
  description?: string;
}

export interface ServiceCategory {
  id: string;
  title: string;
  iconName: string;
  description: string;
  itemCount: string;
  featuredItems: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Store Front' | 'Medicine Shelves' | 'Healthcare Products' | 'Diagnostic Equipment' | 'Customer Service';
  imageUrl: string;
  description: string;
}

export interface ReviewItem {
  id: string;
  name: string;
  location: string;
  rating: number;
  date: string;
  comment: string;
  verifiedPurchase: boolean;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface HealthTip {
  id: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
  content: string;
  imageUrl: string;
  author: string;
}

export interface WhatsAppOrderData {
  customerName: string;
  phone: string;
  email: string;
  address: string;
  medicineRequired: string;
  hasPrescription: 'Yes' | 'No';
  prescriptionFile?: File | null;
  prescriptionFileName?: string;
  preferredDeliveryTime: string;
  notes: string;
}
