"use client";

import { Toaster } from "react-hot-toast";

const ToastProvider = () => {
  return (
    <Toaster
      position="top-center"
      toastOptions={{
        duration: 4000,
        style: {
          background: "#343b35",
          color: "#ffffff",
          borderRadius: "14px",
        },
        success: {
          iconTheme: {
            primary: "#fbbf24",
            secondary: "#343b35",
          },
        },
      }}
    />
  );
};

export default ToastProvider;
