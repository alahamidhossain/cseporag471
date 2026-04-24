export function getGoogleMapEmbedUrl(address) {
  if (!address || typeof address !== "string") {
    return null;
  }

  const normalizedAddress = address.trim();
  if (!normalizedAddress) {
    return null;
  }

  const encodedAddress = encodeURIComponent(normalizedAddress);
  const apiKey =
    process.env.GOOGLE_MAPS_EMBED_API_KEY ||
    process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_API_KEY;

  if (apiKey) {
    return `https://www.google.com/maps/embed/v1/place?key=${apiKey}&q=${encodedAddress}`;
  }

  return `https://www.google.com/maps?q=${encodedAddress}&output=embed`;
}
