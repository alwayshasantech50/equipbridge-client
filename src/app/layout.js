import { Geist } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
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
    "Find and rent equipment for your projects, events, and everyday needs with EquipBridge.",
};

const RootLayout = ({ children }) => {
  return (
    <html lang="en" data-theme="light">
      <body className={`${geist.className} flex min-h-screen flex-col`}>
        <ToastProvider />
        <Navbar />

        <main className="flex-1">{children}</main>

        <Footer />
      </body>
    </html>
  );
};

export default RootLayout;