export default function sitemap() {
  const baseUrl = "https://homecraftengineering.in";

  return [
    { url: `${baseUrl}/`, priority: 1 },
    { url: `${baseUrl}/privacy-policy`, priority: 0.6 },
    { url: `${baseUrl}/terms-and-conditions`, priority: 0.6 },
    { url: `${baseUrl}/refund-policy`, priority: 0.6 },
  ];
}
