import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata = {
  title: "SkinWeather - Personalized Skincare for Every Climate",
  description:
    "Get personalized skincare recommendations based on weather conditions like humidity, temperature, UV index, and air quality.",
}

export default function RootLayout({
  children
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
