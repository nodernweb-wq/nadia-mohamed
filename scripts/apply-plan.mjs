// Run once from the project root:  node scripts/apply-plan.mjs   (safe to re-run)
import fs from 'fs';
const f='data/site.js';let s=fs.readFileSync(f,'utf8');
if(s.includes('BURGER_PLAN')){console.log('already applied');process.exit(0)}
const i=s.indexOf("plan:{id:'plan'"),j=s.indexOf("\nstructure:{id:'structure'");
if(i<0||j<0){console.error("plan block not found — replace the `plan:{...}` block in data/site.js manually (see message)");process.exit(1)}
const block="plan:{id:'plan',label:'EXECUTION',title:['Content ','Plan',''],cards:[{icon:'B',name:'Burger',sub:BURGER_PLAN.rangeLabel,btn:'OPEN FOLDER',modal:{kind:'plan',title:'Burger — Content Plan',plan:BURGER_PLAN}}]},";
s="import {BURGER_PLAN} from './burger-plan.js';\n"+s.slice(0,i)+block+s.slice(j);
fs.writeFileSync(f,s);console.log('data/site.js updated');
