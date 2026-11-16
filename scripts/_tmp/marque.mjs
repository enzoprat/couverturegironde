import fs from 'node:fs'; import { google } from 'googleapis';
const SITE='sc-domain:couverturegironde.fr';
const cj=JSON.parse(fs.readFileSync('_secrets/gsc-oauth-client.json','utf8'));
const {client_id,client_secret}=cj.installed??cj.web??{};
const auth=new google.auth.OAuth2(client_id,client_secret);
auth.setCredentials(JSON.parse(fs.readFileSync('_secrets/gsc-oauth-token.json','utf8')));
const wm=google.webmasters({version:'v3',auth});
const q=async(s,e,d,extra={})=>(await wm.searchanalytics.query({siteUrl:SITE,requestBody:{startDate:s,endDate:e,dimensions:d,rowLimit:25000,dataState:'all',...extra}})).data.rows??[];
const MQ={dimensionFilterGroups:[{filters:[{dimension:'query',operator:'contains',expression:'couverture gironde'}]}]};

console.log('════ LES REQUÊTES « COUVERTURE GIRONDE » — SEMAINE PAR SEMAINE ════');
console.log('  (la fiche Google a été renommée « Liroy Delsuc Couvreur Bordeaux » mi-octobre)');
const r=await q('2026-08-25','2026-11-13',['date'],MQ);
const w={};for(const x of r){const dt=new Date(x.keys[0]);const ws=new Date(dt);ws.setUTCDate(ws.getUTCDate()-((dt.getUTCDay()+6)%7));
 const k=ws.toISOString().slice(0,10);(w[k]??={c:0,i:0,pw:0});w[k].c+=x.clicks;w[k].i+=x.impressions;w[k].pw+=x.position*x.impressions;}
console.log('  semaine du   clics   imp   position');
for(const[k,v] of Object.entries(w)) console.log('  '+k+'  '+String(v.c).padStart(5)+' '+String(v.i).padStart(5)+'   '+(v.pw/v.i).toFixed(1).padStart(5)+(k==='2026-10-12'?'  ← rupture du 13/10':''));

console.log('\n════ COMPARAISON DIRECTE ════');
for(const[l,s,e] of [['avant (15/09→12/10)','2026-09-15','2026-10-12'],['après (13/10→13/11)','2026-10-13','2026-11-13']]){
 const rows=await q(s,e,['query'],MQ);
 const i=rows.reduce((a,b)=>a+b.impressions,0), c=rows.reduce((a,b)=>a+b.clicks,0);
 console.log(`\n  ${l} — ${c} clics · ${i} imp · pos ${(rows.reduce((a,b)=>a+b.position*b.impressions,0)/i).toFixed(1)}`);
 for(const x of rows.sort((a,b)=>b.impressions-a.impressions).slice(0,6))
  console.log(`     « ${x.keys[0]} »`.padEnd(42)+` ${x.clicks}c / ${String(x.impressions).padStart(3)}i / pos ${x.position.toFixed(1)}`);}
