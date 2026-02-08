import { GetServerSideProps } from 'next';

function RobotsTxt() {
  // getServerSideProps will do the heavy lifting
}

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://hushwellness.co.ke';
  
  const robotsTxt = `User-agent: *
Allow: /
Disallow: /checkout
Disallow: /cart
Disallow: /order-success

Sitemap: ${baseUrl}/sitemap.xml
`;

  res.setHeader('Content-Type', 'text/plain');
  res.write(robotsTxt);
  res.end();

  return {
    props: {},
  };
};

export default RobotsTxt;
