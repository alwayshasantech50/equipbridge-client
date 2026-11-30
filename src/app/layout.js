import { Geist } from "next/font/google";
import SiteLayout from "@/components/SiteLayout";
import ToastProvider from "@/components/ToastProvider";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
});

export const metadata = {
  title: {
    default: "EquipBridge | Rent Equipment. Build Possibilities.",
    template: "%s | EquipBridge",
  },
  description:
    "Discover and rent equipment for construction, photography, agriculture, electronics, transportation, and events.",
};

const RootLayout = ({ children }) => {
  return (
    <html lang="en" data-theme="light">
      <body className={`${geist.className} flex min-h-screen flex-col`}>
        <ToastProvider />
        <SiteLayout>{children}</SiteLayout>
      </body>
    </html>
  );
};

export default RootLayout;