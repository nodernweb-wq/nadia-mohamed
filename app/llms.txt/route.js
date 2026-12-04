import {getContent} from '@/lib/content';
export async function GET(){const c=await getContent(),s=c.site;
const t=`# ${s.name}\n> ${s.description}\n\nRole: ${s.role}\nSite: ${s.url}\nEmail: ${s.email}\n\n## About\n${c.about.text}\n\n## Skills\n${c.skills.items.map(i=>`- ${i.tag}: ${i.text}`).join('\n')}\n\n## Brands\n${c.brands.items.map(b=>b.name).join(', ')}\n\n## Paid ads results\n${c.ads.stats.map(x=>`${x.l}: ${x.v}`).join(' | ')}\n`;
return new Response(t,{headers:{'Content-Type':'text/plain; charset=utf-8','Cache-Control':'public, max-age=3600'}})}
