import "./globals.css";

export const metadata = {
  title: "DroneAid Assembly Guide",
  description: "Step-by-step guide to assemble your DroneAid drone",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <div className="app-shell">{children}</div>
      </body>
    </html>
  );
}
