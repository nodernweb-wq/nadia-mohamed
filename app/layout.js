import './globals.css';
import {Plus_Jakarta_Sans,Kaushan_Script} from 'next/font/google';
import {getContent} from '@/lib/content';import {buildMetadata,viewport as vp} from '@/lib/seo';
const f=Plus_Jakarta_Sans({subsets:['latin'],style:['normal','italic'],display:'swap',variable:'--font-jakarta'});
const script=Kaushan_Script({subsets:['latin'],weight:'400',display:'swap',variable:'--font-script'});
export async function generateMetadata(){return buildMetadata(await getContent())}
export const viewport=vp;
export default async function RootLayout({children}){const c=await getContent();return(<html lang={c.site.lang} className={`${f.variable} ${script.variable}`}><body>{children}</body></html>)}
