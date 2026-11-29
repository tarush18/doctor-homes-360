import "./globals.css";

export const metadata = {
  title: "DoctorHomes360 | Interior Design Studio in New Delhi",
  description: "DoctorHomes360 creates thoughtful home and commercial interiors in New Delhi—from modular kitchens and wardrobes to complete turnkey spaces.",
  openGraph: {
    title: "DoctorHomes360 | Designed Around the Way You Live",
    description: "Premium, personalised interiors for homes and businesses in New Delhi.",
    type: "website"
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
