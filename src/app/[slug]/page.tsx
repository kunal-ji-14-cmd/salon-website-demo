import {RestaurantSite} from "@/components/restaurant-site";
import {notFound} from "next/navigation";
const pages=["menu","about","offers","gallery","reservations","contact"];
export function generateStaticParams(){return pages.map(slug=>({slug}));}
export default async function Page({params}:{params:Promise<{slug:string}>}){const {slug}=await params;if(!pages.includes(slug))notFound();return <RestaurantSite page={slug}/>;}