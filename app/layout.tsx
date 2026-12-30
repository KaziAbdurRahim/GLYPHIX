import type { Metadata, Viewport } from 'next';
import './globals.css';
export const metadata:Metadata={title:'Glyphix — Your Images. Infinite Expressions.',description:'A private, creative image transformation studio by Kazi Abdur Rahim.',manifest:'/manifest.webmanifest',icons:{icon:'/icon.svg',apple:'/icon-192.png'},openGraph:{title:'Glyphix',description:'Your Images. Infinite Expressions.',images:['/social.png']},appleWebApp:{capable:true,title:'Glyphix',statusBarStyle:'black-translucent'}};
export const viewport:Viewport={width:'device-width',initialScale:1,viewportFit:'cover',themeColor:'#11141a'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
