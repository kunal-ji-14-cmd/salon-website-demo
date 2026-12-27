export const dynamic = "force-static";
import type {MetadataRoute} from "next";
export default function robots():MetadataRoute.Robots{return {rules:[{userAgent:"*",disallow:"/"}],host:process.env.NEXT_PUBLIC_SITE_URL||"https://curakart-restaurant-demo.pages.dev"};}