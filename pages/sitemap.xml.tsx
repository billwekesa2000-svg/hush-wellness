import { GetServerSideProps } from 'next';
import { products } from '../data/products';

function generateSiteMap() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://hushwellness.co.ke';
  
  return `<?xml version="1.0" encoding="UTF-8"?>
   <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
     <!-- Static pages -->
     <url>
       <loc>${baseUrl}/</loc>
       <priority>1.0</priority>
       <changefreq>daily</changefreq>
     </url>
     <url>
       <loc>${baseUrl}/shop/</loc>
       <priority>0.9</priority>
       <changefreq>daily</changefreq>
     </url>
     <url>
       <loc>${baseUrl}/about/</loc>
       <priority>0.8</priority>
       <changefreq>weekly</changefreq>
     </url>
     <url>
       <loc>${baseUrl}/contact/</loc>
       <priority>0.8</priority>
       <changefreq>weekly</changefreq>
     </url>
     <url>
       <loc>${baseUrl}/faq/</loc>
       <priority>0.7</priority>
       <changefreq>weekly</changefreq>
     </url>
     <url>
       <loc>${baseUrl}/cart/</loc>
       <priority>0.6</priority>
     </url>
     <!-- Legal pages -->
     <url>
       <loc>${baseUrl}/privacy-policy/</loc>
       <priority>0.5</priority>
       <changefreq>monthly</changefreq>
     </url>
     <url>
       <loc>${baseUrl}/terms-and-conditions/</loc>
       <priority>0.5</priority>
       <changefreq>monthly</changefreq>
     </url>
     <url>
       <loc>${baseUrl}/refund-policy/</loc>
       <priority>0.5</priority>
       <changefreq>monthly</changefreq>
     </url>
     <url>
       <loc>${baseUrl}/shipping-policy/</loc>
       <priority>0.5</priority>
       <changefreq>monthly</changefreq>
     </url>
     <!-- Product pages -->
     ${products
       .map((product) => {
         return `
     <url>
       <loc>${baseUrl}/product/${product.id}/</loc>
       <priority>0.8</priority>
       <changefreq>weekly</changefreq>
     </url>`;
       })
       .join('')}
   </urlset>
 `;
}

function SiteMap() {
  // getServerSideProps will do the heavy lifting
}

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  const sitemap = generateSiteMap();

  res.setHeader('Content-Type', 'text/xml');
  res.write(sitemap);
  res.end();

  return {
    props: {},
  };
};

export default SiteMap;
