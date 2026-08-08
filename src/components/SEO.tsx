import React from 'react';
import { useSEO } from '../hooks/useSEO';

interface SEOComponentProps {
  title: string;
  description: string;
  keywords?: string;
  canonicalUrl?: string;
  schemas?: Record<string, unknown>[];
}

export const SEO: React.FC<SEOComponentProps> = ({
  title,
  description,
  keywords,
  canonicalUrl,
  schemas = []
}) => {
  const defaultLocalSchema = {
    '@context': 'https://schema.org',
    '@type': 'Pharmacy',
    'name': 'TAMIM MEDICAL AGENCY',
    'image': 'https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&w=1000&q=80',
    '@id': 'https://tamim-medical.vercel.app',
    'url': typeof window !== 'undefined' ? window.location.origin : 'https://tamim-medical.vercel.app',
    'telephone': '+919341129901',
    'priceRange': '₹',
    'address': {
      '@type': 'PostalAddress',
      'streetAddress': 'Main Road, Belaganj',
      'addressLocality': 'Belaganj',
      'addressRegion': 'Bihar',
      'postalCode': '804403',
      'addressCountry': 'IN'
    },
    'geo': {
      '@type': 'GeoCoordinates',
      'latitude': 24.8973215,
      'longitude': 84.9754128
    },
    'openingHoursSpecification': [
      {
        '@type': 'OpeningHoursSpecification',
        'dayOfWeek': ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        'opens': '08:00',
        'closes': '22:00'
      },
      {
        '@type': 'OpeningHoursSpecification',
        'dayOfWeek': ['Sunday'],
        'opens': '08:30',
        'closes': '21:00'
      }
    ],
    'sameAs': [
      'https://www.facebook.com/tamimmedicalagency',
      'https://www.instagram.com/tamimmedicalagency'
    ]
  };

  useSEO({
    title,
    description,
    keywords,
    canonicalUrl,
    jsonLdSchema: [defaultLocalSchema, ...schemas]
  });

  return null;
};

export default SEO;
