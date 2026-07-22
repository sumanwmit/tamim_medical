import { ServiceCategory, GalleryItem, ReviewItem, FAQItem, HealthTip } from '../types';

export const BUSINESS_DETAILS = {
  name: 'TAMIM MEDICAL AGENCY',
  tagline: 'Your Trusted Medical Store for Genuine Medicines & Healthcare Needs',
  phone: '9341129901',
  whatsapp: '9341129901',
  whatsappFormatted: '919341129901',
  email: 'tamimmedicalagency@gmail.com',
  address: 'Main Road, Belaganj, Bihar 804403',
  googleMapsEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3623.518174528187!2d84.9754128!3d24.8973215!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f32b85a3bb67cb%3A0x88f98a2db7a371bc!2sMain%20Rd%2C%20Belaganj%2C%20Bihar%20804403!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin',
  googleMapsDirections: 'https://maps.google.com/?q=Tamim+Medical+Agency+Main+Road+Belaganj+Bihar+804403',
  workingHours: [
    { days: 'Monday - Saturday', time: '8:00 AM - 10:00 PM' },
    { days: 'Sunday', time: '8:30 AM - 9:00 PM' },
    { days: 'Emergency Delivery', time: '24x7 Available via WhatsApp Call' }
  ],
  establishmentYear: '2015',
  dlNumber: 'DL/BEL/MED/2015/04812',
  gstNumber: '10AAIFT1234F1Z9'
};

export const SERVICES_LIST: ServiceCategory[] = [
  {
    id: 'prescription',
    title: 'Prescription Medicines',
    iconName: 'Pill',
    description: '100% genuine certified prescription drugs across all major therapeutic segments including antibiotics, anti-hypertensives, diabetic care, and cardiac formulations.',
    itemCount: '5,000+ Formulations',
    featuredItems: ['Antibiotics', 'Cardiac Care', 'Diabetic Drugs', 'Psychiatric & Neurological', 'Gastroenterology']
  },
  {
    id: 'otc',
    title: 'OTC Medicines & First Aid',
    iconName: 'HeartPulse',
    description: 'Over-the-counter daily remedies for pain relief, digestive health, cold & flu, fever, cough syrups, topical antiseptics, and comprehensive first aid kits.',
    itemCount: '1,200+ Essentials',
    featuredItems: ['Pain Relief Gels & Tablets', 'Antacids & ORS', 'Cough & Cold Formulas', 'Antiseptics & Bandages', 'Eye & Ear Drops']
  },
  {
    id: 'cold-chain',
    title: 'Cold-Chain Insulin & Vaccines',
    iconName: 'Snowflake',
    description: '24/7 power backed temperature-controlled refrigeration system ensuring pristine efficacy for insulins, critical injections, vaccines, and biologics.',
    itemCount: 'Strict 2-8°C Storage',
    featuredItems: ['Human Insulins', 'Penfill Cartridges', 'Tetanus & Rabies Vaccines', 'Hormonal Injections', 'Biological Serums']
  },
  {
    id: 'health-devices',
    title: 'Health Devices & Equipment',
    iconName: 'Activity',
    description: 'Authorized distribution of medical grade diagnostic devices including digital BP monitors, blood glucose meters, pulse oximeters, nebulizers, and thermometers.',
    itemCount: 'Top Brands (Omron, Accu-Chek)',
    featuredItems: ['Digital BP Monitors', 'Blood Sugar Strips', 'Compressor Nebulizers', 'Pulse Oximeters', 'Heating Pads & Vaporizers']
  },
  {
    id: 'baby-care',
    title: 'Baby Care & Nutrition',
    iconName: 'Baby',
    description: 'Pediatrician-approved infant formulas, baby cereals, gentle skin care lotions, diapers, feeding bottles, and specialized child supplements.',
    itemCount: 'Safe & Certified',
    featuredItems: ['Infant Cereals & Formula', 'Dermatological Baby Lotions', 'Diapers & Wipes', 'Pediatric Electrolytes', 'Growth Supplements']
  },
  {
    id: 'surgical-supplies',
    title: 'Surgical & Hospital Supplies',
    iconName: 'Scissors',
    description: 'Complete range of clinical surgical dressings, sterile cotton, crepe bandages, disposable syringes, IV sets, catheters, and doctor examination essentials.',
    itemCount: 'Bulk & Retail Supply',
    featuredItems: ['Sterile Gauze & Cotton', 'Disposable Syringes & Needles', 'Catheters & Cannulas', 'Surgical Tapes & Drapes', 'Gloves & Masks']
  }
];

export const WHY_CHOOSE_US = [
  {
    id: 'genuine',
    title: '100% Genuine Certified Medicines',
    description: 'Direct sourcing from licensed pharmaceutical manufacturers and authorized distributors guarantees zero counterfiet products.',
    iconName: 'ShieldCheck'
  },
  {
    id: 'cold-chain',
    title: 'Uncompromising Cold Chain Storage',
    description: 'Dedicated temperature-monitored refrigeration preserves full potency of delicate insulins, biologicals, and vaccines.',
    iconName: 'ThermometerSnowflake'
  },
  {
    id: 'whatsapp-order',
    title: 'Express WhatsApp Prescription Order',
    description: 'Simply snap a photo of your doctor prescription and send it on WhatsApp for instant verification and door delivery.',
    iconName: 'MessageSquareText'
  },
  {
    id: 'expert-guidance',
    title: 'Qualified Pharmacist Guidance',
    description: 'Get knowledgeable advice on dosage schedule, storage instructions, and potential drug interactions from certified staff.',
    iconName: 'UserCheck'
  },
  {
    id: 'affordable',
    title: 'Fair & Transparent Pricing',
    description: 'We offer genuine MRP discounts and affordable generics to ensure healthcare remains accessible for every family in Belaganj.',
    iconName: 'BadgeIndianRupee'
  },
  {
    id: 'home-delivery',
    title: 'Fast Doorstep Delivery in Belaganj',
    description: 'Prompt local delivery across Belaganj town and adjacent rural areas so elderly patients never run out of critical medicines.',
    iconName: 'Truck'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Tamim Medical Agency Exterior',
    category: 'Store Front',
    imageUrl: 'https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&w=1000&q=80',
    description: 'Prominent store front on Main Road, Belaganj with spacious customer counter.'
  },
  {
    id: 'gal-2',
    title: 'Well-Organized Medicine Shelves',
    category: 'Medicine Shelves',
    imageUrl: 'https://images.unsplash.com/photo-1576602976047-174e57a47881?auto=format&fit=crop&w=1000&q=80',
    description: 'Categorized prescription racks ensuring fast and accurate drug dispensation.'
  },
  {
    id: 'gal-3',
    title: 'Digital Health Devices Section',
    category: 'Diagnostic Equipment',
    imageUrl: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=1000&q=80',
    description: 'Omron BP monitors, blood glucose meters, and nebulizer kits display.'
  },
  {
    id: 'gal-4',
    title: 'Prescription Verification Desk',
    category: 'Customer Service',
    imageUrl: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=1000&q=80',
    description: 'Licensed pharmacist reviewing prescriptions and counselling local patients.'
  },
  {
    id: 'gal-5',
    title: 'Baby Care & Wellness Products',
    category: 'Healthcare Products',
    imageUrl: 'https://images.unsplash.com/photo-1585435557343-3b092031a831?auto=format&fit=crop&w=1000&q=80',
    description: 'Complete range of infant cereals, gentle skincare, and nutritional drinks.'
  },
  {
    id: 'gal-6',
    title: 'Cold-Chain Insulin Storage Unit',
    category: 'Diagnostic Equipment',
    imageUrl: 'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&w=1000&q=80',
    description: 'Monitored temperature refrigerator keeping insulins and vaccines in prime state.'
  }
];

export const CUSTOMER_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    name: 'Mohammad Shahid',
    location: 'Belaganj Market',
    rating: 5,
    date: '2 weeks ago',
    comment: 'Tamim Medical Agency is the most reliable pharmacy in Belaganj. They always have genuine medicines in stock, and their WhatsApp order system is extremely fast!',
    verifiedPurchase: true
  },
  {
    id: 'rev-2',
    name: 'Rajesh Kumar Verma',
    location: 'Station Road, Belaganj',
    rating: 5,
    date: '1 month ago',
    comment: 'I regularly purchase insulin for my father from Tamim Medical Agency. They maintain proper cold storage and give good guidance on dosage. Very polite staff.',
    verifiedPurchase: true
  },
  {
    id: 'rev-3',
    name: 'Anjali Kumari',
    location: 'Main Road',
    rating: 5,
    date: '1 month ago',
    comment: 'Got Omron BP monitor and Accu-Chek strips at very genuine prices. Fast service and courteous behavior. Highly recommended local medical shop!',
    verifiedPurchase: true
  },
  {
    id: 'rev-4',
    name: 'Dr. S. K. Sinha',
    location: 'Gaya Region Physician',
    rating: 5,
    date: '2 months ago',
    comment: 'Tamim Medical Agency maintains commendable standards in stocking genuine formulations and surgical supplies. A trusted partner for patient wellness.',
    verifiedPurchase: true
  }
];

export const FAQS_LIST: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'How can I order medicines via WhatsApp from Tamim Medical Agency?',
    answer: 'Simply click on the WhatsApp button on our website, upload or take a photo of your doctor\'s prescription, share your delivery address, and click send. Our team will verify the prescription and confirm stock & total amount instantly!',
    category: 'Ordering'
  },
  {
    id: 'faq-2',
    question: 'Is doctor prescription mandatory for purchasing medicines?',
    answer: 'Prescription is mandatory for Schedule H, Schedule H1, and Schedule X prescription drugs (like antibiotics, cardiac drugs, psychiatric medications, and insulins). OTC medicines, first-aid, baby care, and wellness devices do not require a prescription.',
    category: 'Prescription Policy'
  },
  {
    id: 'faq-3',
    question: 'Do you deliver medicines in Belaganj and nearby villages?',
    answer: 'Yes! We provide prompt local doorstep delivery across Belaganj town and surrounding rural areas within a 5-10 km radius. For urgent cases, home delivery can be arranged quickly.',
    category: 'Delivery'
  },
  {
    id: 'faq-4',
    question: 'How do you ensure the quality of temperature-sensitive drugs like insulin?',
    answer: 'We operate dedicated pharmaceutical refrigerators with 24/7 power backup and continuous digital temperature tracking (2°C to 8°C). Cold gel packs are used during doorstep delivery.',
    category: 'Quality Control'
  },
  {
    id: 'faq-5',
    question: 'What are the store working hours of Tamim Medical Agency?',
    answer: 'Our physical counter on Main Road, Belaganj is open Monday through Saturday from 8:00 AM to 10:00 PM, and Sunday from 8:30 AM to 9:00 PM. Emergency medical assistance is accessible 24x7 over phone/WhatsApp.',
    category: 'Store Hours'
  }
];

export const HEALTH_TIPS: HealthTip[] = [
  {
    id: 'tip-1',
    title: 'Essential Guidelines for Proper Insulin Storage at Home',
    category: 'Diabetes Care',
    date: 'July 15, 2026',
    readTime: '4 min read',
    excerpt: 'Unopened insulin must be stored in a refrigerator between 2°C and 8°C. Learn how to avoid freezing and preserve insulin potency during summer.',
    content: 'Storing insulin properly is critical for maintaining blood glucose control. Never expose insulin cartridges or vials to direct sunlight or temperatures above 30°C. In-use insulin can be kept at room temperature (below 25°C) for up to 28 days.',
    imageUrl: 'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&w=800&q=80',
    author: 'Pharmacist Team, TMA'
  },
  {
    id: 'tip-2',
    title: 'Why Completing Your Full Course of Antibiotics Matters',
    category: 'Medicine Safety',
    date: 'July 10, 2026',
    readTime: '3 min read',
    excerpt: 'Stopping antibiotics early when symptoms improve leads to antibiotic resistance. Discover how to safely manage your prescribed regimen.',
    content: 'When prescribed antibiotics by a certified physician, it is essential to complete the entire duration—even if you feel completely recovered after two days. Stopping early leaves resistant bacterial strains alive.',
    imageUrl: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80',
    author: 'Chief Pharmacist'
  },
  {
    id: 'tip-3',
    title: 'How to Measure Blood Pressure Accurately with Digital Monitors',
    category: 'Heart Health',
    date: 'July 02, 2026',
    readTime: '5 min read',
    excerpt: 'Simple steps to get precise BP readings at home: resting for 5 minutes, correct arm cuff placement, and avoiding caffeine prior to testing.',
    content: 'To monitor blood pressure effectively at home, sit quietly with feet flat on the floor for 5 minutes before placing the Omron or digital cuff level with your heart. Avoid talking during measurement.',
    imageUrl: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80',
    author: 'Wellness Expert'
  }
];
