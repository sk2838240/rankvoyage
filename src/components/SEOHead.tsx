import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { PageSEO, BlogPost } from '../types/cms';
import { useCMS } from '../context/cmsContextObject';
import {
  buildCanonicalUrl,
  buildEnrichedBlogPostingSchema,
  canonicalOptionsFrom,
} from '../lib/seoAudit';

interface SEOHeadProps {
  seo: PageSEO;
  blogPost?: BlogPost;
  pageBreadcrumbName?: string;
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let tag = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let link = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

/** JSON.stringify with `<` escaped so JSON-LD can never break out of <script>. */
function safeJsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}

export const SEOHead: React.FC<SEOHeadProps> = ({ seo, blogPost, pageBreadcrumbName }) => {
  const location = useLocation();
  const { cms } = useCMS();
  const { brandName, contact, footerTagline } = cms.navFooter;
  const siteSeo = cms.siteSeo;

  useEffect(() => {
    const baseOrigin = siteSeo.canonicalBaseOrigin || contact.canonicalBaseUrl;
    const canonicalOpts = canonicalOptionsFrom(siteSeo);
    const canonicalUrl = buildCanonicalUrl(
      baseOrigin,
      location.pathname,
      seo.canonicalOverride,
      canonicalOpts
    );

    // 1. Document Title (+ optional site-wide suffix)
    const baseTitle = seo.metaTitle || `${brandName} | Digital Marketing & SEO Agency`;
    document.title = siteSeo.titleSuffix ? `${baseTitle} ${siteSeo.titleSuffix}` : baseTitle;

    // 2. Core SEO Meta Tags (page values fall back to site-wide defaults)
    const description = seo.metaDescription || siteSeo.globalDescription;
    const keywords =
      seo.metaKeywords || siteSeo.globalKeywords.join(', ');
    upsertMeta('name', 'description', description);
    upsertMeta('name', 'keywords', keywords);

    const robotsDirectives = [
      seo.robotsIndex ? 'index' : 'noindex',
      seo.robotsFollow ? 'follow' : 'nofollow',
      'max-image-preview:large',
      'max-snippet:-1',
      'max-video-preview:-1',
    ].join(', ');
    upsertMeta('name', 'robots', robotsDirectives);
    upsertMeta('name', 'author', blogPost ? blogPost.author.name : brandName);

    // 3. Automatic Canonical Tag
    upsertCanonical(canonicalUrl);

    // 4. Open Graph & Twitter Card Meta Tags
    const cleanBase = (baseOrigin || 'https://www.rankvoyage.com').replace(/\/+$/, '');
    const ogImageRelative =
      seo.ogImage || siteSeo.defaultOgImage || '/images/home-hero.jpg';
    const ogImageAbs = ogImageRelative.startsWith('http')
      ? ogImageRelative
      : `${cleanBase}${ogImageRelative.startsWith('/') ? '' : '/'}${ogImageRelative}`;

    upsertMeta('property', 'og:site_name', siteSeo.siteName || brandName);
    upsertMeta('property', 'og:title', seo.ogTitle || seo.metaTitle);
    upsertMeta('property', 'og:description', seo.ogDescription || description);
    upsertMeta('property', 'og:type', blogPost ? 'article' : 'website');
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', ogImageAbs);

    upsertMeta('name', 'twitter:card', seo.twitterCard || 'summary_large_image');
    upsertMeta('name', 'twitter:title', seo.ogTitle || seo.metaTitle);
    upsertMeta('name', 'twitter:description', seo.ogDescription || description);
    upsertMeta('name', 'twitter:image', ogImageAbs);

    // 5. Enriched JSON-LD Structured Data
    const scriptId = 'rv-jsonld-schema';
    let scriptEl = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = scriptId;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }

    if (blogPost) {
      const blogSchema = buildEnrichedBlogPostingSchema(
        blogPost,
        baseOrigin,
        brandName
      );
      scriptEl.textContent = safeJsonLd(blogSchema);
    } else {
      const agencySchema = {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'MarketingAgency',
            '@id': `${cleanBase}#organization`,
            name: brandName,
            description: footerTagline,
            url: cleanBase,
            logo: `${cleanBase}/favicon.svg`,
            image: ogImageAbs,
            email: contact.publicEmail,
            telephone: contact.phoneHref,
            priceRange: siteSeo.schemaPriceRange || undefined,
            address: {
              '@type': 'PostalAddress',
              streetAddress: contact.officeAddress,
            },
            knowsAbout: [
              'Search Engine Optimization',
              'Google Core Updates',
              'E-E-A-T Content Strategy',
              'Digital PR',
              'Pay-Per-Click Advertising',
              'Conversion Rate Optimization',
            ],
            sameAs: [
              contact.linkedinUrl,
              contact.twitterUrl,
              contact.youtubeUrl,
              contact.instagramUrl,
            ].filter(Boolean),
          },
          {
            '@type': seo.schemaType === 'MarketingAgency' ? 'WebPage' : seo.schemaType || 'WebPage',
            '@id': `${canonicalUrl}#webpage`,
            url: canonicalUrl,
            name: seo.metaTitle,
            description: seo.metaDescription,
            keywords: seo.metaKeywords,
            isPartOf: { '@id': `${cleanBase}#organization` },
          },
          ...(location.pathname !== '/'
            ? [
                {
                  '@type': 'BreadcrumbList',
                  itemListElement: [
                    {
                      '@type': 'ListItem',
                      position: 1,
                      name: 'Home',
                      item: `${cleanBase}/`,
                    },
                    {
                      '@type': 'ListItem',
                      position: 2,
                      name: pageBreadcrumbName || seo.metaTitle,
                      item: canonicalUrl,
                    },
                  ],
                },
              ]
            : []),
        ],
      };
      scriptEl.textContent = safeJsonLd(agencySchema);
    }
  }, [
    seo,
    blogPost,
    location.pathname,
    brandName,
    contact,
    footerTagline,
    pageBreadcrumbName,
    siteSeo,
  ]);

  return null;
};
