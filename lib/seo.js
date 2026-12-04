export const viewport={themeColor:'#fff9e6',width:'device-width',initialScale:1};
export const buildMetadata=c=>{const s=c.site;return{metadataBase:new URL(s.url),title:s.title,description:s.description,keywords:s.keywords,applicationName:s.name,authors:[{name:s.name}],alternates:{canonical:'/'},
openGraph:{type:'website',url:'/',siteName:s.name,locale:'en_US',title:s.title,description:s.description,images:[{url:'/og.jpg',width:1200,height:630,alt:s.name}]},
twitter:{card:'summary_large_image',title:s.title,description:s.description,images:['/og.jpg']},
robots:{index:true,follow:true,googleBot:{index:true,follow:true,'max-image-preview':'large','max-snippet':-1,'max-video-preview':-1}}}};
export const buildJsonLd=c=>{const s=c.site,u=s.url,addr=s.country?{address:{'@type':'PostalAddress',addressCountry:s.country}}:{};return{'@context':'https://schema.org','@graph':[
{'@type':'Person','@id':u+'/#person',name:s.name,jobTitle:s.role,description:s.description,url:u,image:u+'/og.jpg',email:s.email,telephone:s.phone,sameAs:[s.linkedin],knowsAbout:c.skills.items.map(i=>i.tag),alumniOf:c.about.edu[0],...addr},
{'@type':'ProfessionalService','@id':u+'/#service',name:s.name+' — Digital Marketing & Branding',url:u,image:u+'/og.jpg',description:s.description,founder:{'@id':u+'/#person'},areaServed:'Worldwide',...addr,hasOfferCatalog:{'@type':'OfferCatalog',name:c.skills.label,itemListElement:c.skills.items.map(i=>({'@type':'Offer',itemOffered:{'@type':'Service',name:i.tag,description:i.text}}))}},
{'@type':'WebSite','@id':u+'/#site',url:u,name:s.name,inLanguage:s.lang,publisher:{'@id':u+'/#person'}}]}};
