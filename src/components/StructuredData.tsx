/**
 * Tells search engines what the business is (a music school in Echo Park,
 * Los Angeles, teaching piano in person and online), for local results like
 * "piano lessons near me". No street address: the studio's is private.
 */
const data = {
  "@context": "https://schema.org",
  "@type": "MusicSchool",
  name: "Mowj Music Academy",
  url: "https://www.mowjmusicacademy.com",
  logo: "https://www.mowjmusicacademy.com/icon.png",
  image: "https://www.mowjmusicacademy.com/images/studio.jpg",
  description:
    "Private, one-on-one piano lessons for all ages and levels, in-studio in Echo Park, Los Angeles, and online across the US and Canada.",
  telephone: "+1-310-694-7875",
  priceRange: "$70–$130 per lesson",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Los Angeles",
    addressRegion: "CA",
    addressCountry: "US",
  },
  areaServed: [
    "Echo Park",
    "Silver Lake",
    "Los Feliz",
    "Downtown Los Angeles",
    "Highland Park",
    "Los Angeles",
    "United States",
    "Canada",
  ],
  founder: {
    "@type": "Person",
    name: "Keyhan Kamelian",
    jobTitle: "Piano Instructor",
  },
};

export default function StructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
