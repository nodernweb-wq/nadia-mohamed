import { Fragment } from 'react';
import {getContent} from '@/lib/content';import {buildJsonLd} from '@/lib/seo';
import Header from '@/components/Header';import Hero from '@/components/Hero';import About from '@/components/About';import Skills from '@/components/Skills';import Brands from '@/components/Brands';import Reels from '@/components/Reels';import Designs from '@/components/Designs';import Deep from '@/components/Deep';import Contact from '@/components/Contact';import Footer from '@/components/Footer';import Guide from '@/components/Guide';
export default async function Page(){const c=await getContent(),{order,hidden}=c.layout;
// ids الخاصة بالسكاشن (لو id الريلز/التصاميم عندك مختلف غيّره هنا)
const ids={reels:c.reels?.id||'reels',designs:c.designs?.id||'designs',strategy:c.strategy.id,plan:c.plan.id,structure:c.structure.id,ads:c.ads.id,contact:c.contact.id};
// الأقسام بتتعرض حسب الترتيب والإخفاء اللي العميلة ظبطته من الداشبورد
const R={about:<About c={c}/>,skills:<Skills c={c}/>,brands:<Brands c={c}/>,reels:<Reels c={c}/>,designs:<Designs c={c}/>,
strategy:<Deep d={c.strategy} ui={c.ui} tone="navy"/>,plan:<Deep d={c.plan} ui={c.ui} tone="peach"/>,structure:<Deep d={c.structure} ui={c.ui} tone="cream"/>,ads:<Deep d={c.ads} ui={c.ui} tone="cream"/>};
return(<><Header c={c}/><main><Hero c={c}/>{order.filter(k=>!hidden.includes(k)).map(k=><Fragment key={k}>{R[k]}</Fragment>)}</main>
<Contact c={c}/><Footer c={c}/><Guide ids={ids} hide={hidden}/>
<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(buildJsonLd(c)).replace(/</g,'\\u003c')}}/></>)}
