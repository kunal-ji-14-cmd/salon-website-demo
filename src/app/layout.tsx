import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
export const metadata:Metadata={title:{default:"The Saffron Table | Contemporary Indian Dining",template:"%s | The Saffron Table"},description:"A modern expression of Indian hospitality. Explore our menu, reserve your table and discover seasonal dining at The Saffron Table.",metadataBase:new URL("https://saffrontable.example"),openGraph:{title:"The Saffron Table",description:"A modern expression of Indian hospitality.",type:"website",locale:"en_IN"},robots:{index:false,follow:false}};
export default function RootLayout({children}:{children:ReactNode}){return <html lang="en-IN"><body>{children}</body></html>}