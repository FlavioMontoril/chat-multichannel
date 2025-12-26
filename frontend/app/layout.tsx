// import type { Metadata } from "next";
// import { Geist, Geist_Mono } from "next/font/google";
// import "./globals.css";
// import { ChannelContextProvider } from "./context/ChannelContext";

// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// });

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });

// export const metadata: Metadata = {
//   title: "Chat Real Time",
//   description: "Created by Flávio Montoril",
// };

// export default function RootLayout({
//   children,
// }: Readonly<{
//   children: React.ReactNode;
// }>) {
//   return (
//     <html lang="en" className="dark">
//       <body
//         className={`${geistSans.variable} ${geistMono.variable} antialiased`}
//       >
//         <ChannelContextProvider>
//         {children}
//         </ChannelContextProvider>
//       </body>
//     </html>
//   );
// }

import type React from "react"
import type { Metadata } from "next"
import "./globals.css"
import {  ChannelContextProvider } from "./context/ChannelContext"


export const metadata: Metadata = {
  title: "Chat Real Time",
  description: "Aplicação de chat moderna com Socket.IO e React",
  generator: "By Flávio Montoril",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <body className={`font-sans antialiased`}>
        <ChannelContextProvider>
          {children}
        </ChannelContextProvider>
      </body>
    </html>
  )
}
