import React from "react";
import { Metadata } from "next";
import styles from "./(styles)/container.module.scss";
import "./(styles)/globals.scss";
import { ReduxProvider } from "@/redux/Provider";
import dynamic from "next/dynamic";
import { Inter, Unbounded } from "next/font/google";

export const metadata: Metadata = {
  title: "Droma",
  description: "Droma — the coaching dashboard for building programs and tracking clients.",
  icons: {
    icon: ["/public/favicon.ico"],
    apple: ["/public/apple-touch-icon.png"],
    shortcut: ["/public/apple-touch-icon.png"],
  },
  manifest: "/public/site.webmanifest",
};

const Auth = dynamic(() => import("./(auth)/auth"), { ssr: false });

// Variable font: every weight from 200 to 900 ships in one file.
const unbounded = Unbounded({
  subsets: ["latin"],
  variable: "--font-unbounded",
  display: "swap",
});

const inter = Inter({
  weight: ["300", "400", "500"],
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ReduxProvider>
      <html lang="en" className={`${unbounded.variable} ${inter.variable}`}>
        <body className={`${styles.container} ${inter.className}`}>
          <Auth>{children}</Auth>
        </body>
      </html>
    </ReduxProvider>
  );
}
