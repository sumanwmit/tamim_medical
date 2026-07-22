import { useEffect } from 'react';

interface SEOProps {
  title: string;
  description: string;
  keywords?: string;
  canonicalUrl?: string;
  ogType?: string;
  jsonLdSchema?: Record<string, unknown>[];
}

export function useSEO({
  title,
  description,
  keywords = 'Tamim Medical Agency, Pharmacy in Belaganj, Medical Store Belaganj Bihar, Medicine Delivery Belaganj, Genuine Medicines Belaganj, Insulin Cold Storage Belaganj, Surgical Supplies Belaganj',
  canonicalUrl,
  ogType = 'website',
  jsonLdSchema
}: SEOProps) {
  useEffect(() => {
    const fullTitle = `${title} | TAMIM MEDICAL AGENCY - Belaganj, Bihar`;
    document.title = fullTitle;

    // Update or create meta tags
    const updateMeta = (name: string, content: string, attr: 'name' | 'property' = 'name') => {
      let element = document.querySelector(`meta[${attr}="${name}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attr, name);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    updateMeta('description', description);
    updateMeta('keywords', keywords);

    // OpenGraph
    updateMeta('og:title', fullTitle, 'property');
    updateMeta('og:description', description, 'property');
    updateMeta('og:type', ogType, 'property');
    updateMeta('og:site_name', 'TAMIM MEDICAL AGENCY', 'property');
    if (canonicalUrl) {
      updateMeta('og:url', canonicalUrl, 'property');
    }

    // Twitter Card
    updateMeta('twitter:card', 'summary_large_image');
    updateMeta('twitter:title', fullTitle);
    updateMeta('twitter:description', description);

    // Canonical link
    let linkCanonical = document.querySelector("link[rel='canonical']") as HTMLLinkElement;
    if (!linkCanonical) {
      linkCanonical = document.createElement('link');
      linkCanonical.setAttribute('rel', 'canonical');
      document.head.appendChild(linkCanonical);
    }
    linkCanonical.setAttribute('href', canonicalUrl || window.location.href);

    // Inject JSON-LD
    const schemaScriptId = 'tamim-medical-agency-jsonld';
    let scriptTag = document.getElementById(schemaScriptId) as HTMLScriptElement | null;
    if (scriptTag) {
      scriptTag.remove();
    }

    if (jsonLdSchema && jsonLdSchema.length > 0) {
      scriptTag = document.createElement('script');
      scriptTag.id = schemaScriptId;
      scriptTag.type = 'application/ld+json';
      scriptTag.innerHTML = JSON.stringify(jsonLdSchema);
      document.head.appendChild(scriptTag);
    }
  }, [title, description, keywords, canonicalUrl, ogType, jsonLdSchema]);
}
