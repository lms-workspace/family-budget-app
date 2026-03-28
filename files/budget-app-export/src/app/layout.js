import "./globals.css";

export const metadata = {
  title: "Family Budget App",
  description: "Premium family budget tracking with NSFW detection, subscription management, and AI insights",
  viewport: "width=device-width, initial-scale=1, maximum-scale=1",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
