export const dynamic = "force-static";
import type {MetadataRoute} from "next";
const base=process.env.NEXT_PUBLIC_SITE_URL||"https://saffrontable.example";
export default function sitemap():MetadataRoute.Sitemap{return ["","/menu","/about","/offers","/gallery","/reservations","/contact"].map(path=>({url:base+path,lastModified:new Date(),changeFrequency:"weekly",priority:path===""?1:0.7}));}