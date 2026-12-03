// Construiește ip.json: toate întreprinderile publice din lista ANAF/MF (21.10.2026) + harta județelor.
// Rulare: node build_ip.js  (are nevoie de ../ip/*.txt și judete.geojson)
const fs=require('fs'),path=require('path');const d3=require('d3-geo');
const topo=require('world-atlas/countries-50m.json');const {feature}=require('topojson-client');
const IP=process.env.IP_DIR||[path.join(__dirname,'..','date','sursa-anaf'),path.join(__dirname,'..','ip')].find(d=>fs.existsSync(d));
const W=820,H=580;
const ro=feature(topo,topo.objects.countries).features.find(f=>f.id==='642');
const proj=d3.geoConicConformal().parallels([46,47]).rotate([-25,0]).fitExtent([[24,24],[W-24,H-24]],{type:'FeatureCollection',features:[ro,{type:'Feature',geometry:{type:'Point',coordinates:[30.4,44.3]}}]});

const NAME2CODE={Alba:'AB',Arad:'AR',Arges:'AG',Bacau:'BC',Bihor:'BH','Bistrita-Nasaud':'BN',Botosani:'BT',Braila:'BR',Brasov:'BV',Bucuresti:'B',Buzau:'BZ',Calarasi:'CL','Caras-Severin':'CS',Cluj:'CJ',Constanta:'CT',Covasna:'CV',Dambovita:'DB',Dolj:'DJ',Galati:'GL',Giurgiu:'GR',Gorj:'GJ',Harghita:'HR',Hunedoara:'HD',Ialomita:'IL',Iasi:'IS',Ilfov:'IF',Maramures:'MM',Mehedinti:'MH',Mures:'MS',Neamt:'NT',Olt:'OT',Prahova:'PH',Salaj:'SJ','Satu Mare':'SM',Sibiu:'SB',Suceava:'SV',Teleorman:'TR',Timis:'TM',Tulcea:'TL',Valcea:'VL',Vaslui:'VS',Vrancea:'VN'};
const JN={AB:'Alba',AR:'Arad',AG:'Argeș',BC:'Bacău',BH:'Bihor',BN:'Bistrița-Năsăud',BT:'Botoșani',BR:'Brăila',BV:'Brașov',B:'București',BZ:'Buzău',CL:'Călărași',CS:'Caraș-Severin',CJ:'Cluj',CT:'Constanța',CV:'Covasna',DB:'Dâmbovița',DJ:'Dolj',GL:'Galați',GR:'Giurgiu',GJ:'Gorj',HR:'Harghita',HD:'Hunedoara',IL:'Ialomița',IS:'Iași',IF:'Ilfov',MM:'Maramureș',MH:'Mehedinți',MS:'Mureș',NT:'Neamț',OT:'Olt',PH:'Prahova',SJ:'Sălaj',SM:'Satu Mare',SB:'Sibiu',SV:'Suceava',TR:'Teleorman',TM:'Timiș',TL:'Tulcea',VL:'Vâlcea',VS:'Vaslui',VN:'Vrancea'};

// contur județe, simplificat (puncte la cel puțin 1,4 px)
const gj=JSON.parse(fs.readFileSync(path.join(__dirname,'judete.geojson')));
function ringPath(r){let out='',last=null;r.forEach((pt,i)=>{const p=proj(pt);if(last&&i<r.length-1&&Math.hypot(p[0]-last[0],p[1]-last[1])<1.4)return;out+=(out?'L':'M')+p[0].toFixed(1)+','+p[1].toFixed(1);last=p});return out+'Z'}
const J={};
gj.features.forEach(f=>{const code=NAME2CODE[f.properties.name];if(!code)throw new Error('judet '+f.properties.name);
 const polys=f.geometry.type==='Polygon'?[f.geometry.coordinates]:f.geometry.coordinates;
 const d=polys.map(pl=>pl.map(ringPath).join('')).join('');
 const c=proj(d3.geoCentroid(f));J[code]={n:JN[code],d,c:[+c[0].toFixed(1),+c[1].toFixed(1)]};});

// sectoare după CAEN
const SEC=[
 ['apa','Apă și canalizare',c=>/^(36|37)/.test(c)],
 ['termo','Termoficare',c=>c==='3530'],
 ['energ','Energie, gaze, combustibil',c=>/^35/.test(c)||/^(06|0910)/.test(c)||c==='4950'],
 ['salub','Salubritate și deșeuri',c=>/^(38|39)/.test(c)],
 ['verde','Spații verzi, curățenie, întreținere',c=>/^81/.test(c)],
 ['trans','Transport public și marfă',c=>/^(49|50|51)/.test(c)&&c!=='4950'],
 ['infra','Porturi, aeroporturi, parcări',c=>/^52/.test(c)],
 ['drum','Drumuri și construcții',c=>/^(41|42|43)/.test(c)||/^23/.test(c)],
 ['imob','Imobiliare, piețe, parcuri industriale',c=>/^(68|9411|82)/.test(c)],
 ['silv','Păduri (ocoale silvice)',c=>/^02/.test(c)],
 ['cerc','Cercetare și inginerie',c=>/^(72|71|74)/.test(c)],
 ['ind','Industrie, apărare, minerit',c=>/^(0[5-9]|1|2|30|31|32|33)/.test(c)],
 ['agro','Agricultură și pescuit',c=>/^0[13]/.test(c)],
 ['paza','Pază și protecție',c=>/^(80|8424|8425)/.test(c)],
 ['agre','Sport, cultură, turism, agrement',c=>/^(9[0-3]|96|55|56|79)/.test(c)],
 ['media','Media, IT, telecom, poștă',c=>/^(53|58|59|60|61|62|63)/.test(c)],
 ['fin','Financiar',c=>/^(64|65|66)/.test(c)],
 ['san','Sănătate',c=>/^(86|75)/.test(c)],
 ['adm','Administrație și servicii publice',c=>/^84/.test(c)],
 ['alt','Comerț și altele',c=>true]];
const sector=c=>c?SEC.find(s=>s[2](c))[0]:'alt';
const STA=s=>{s=(s||'').toLowerCase();if(s.startsWith('operativ'))return 'op';if(s.startsWith('intrerupere'))return 'pauza';if(/insolv|reorganiz/.test(s))return 'insolv';if(/faliment|lichid|dizolv/.test(s))return 'iesire';return 'nec'};

const R=[];
const tidy=n=>n.replace(/\s+/g,' ').trim();
fs.readFileSync(path.join(IP,'central.txt'),'utf8').trim().split('\n').forEach(l=>{const p=l.split(';');
 R.push({t:'C',nr:+p[0],l:p[1],a:p[3],j:'',cui:p[4],n:tidy(p[5]),st:p[6],s:p[7],caen:p[8]||''})});
['local1.txt','local2.txt'].forEach(f=>fs.readFileSync(path.join(IP,f),'utf8').trim().split('\n').forEach(l=>{const p=l.split(';');
 R.push({t:'L',nr:+p[0],l:p[1],a:p[2],j:JN[p[2]]?p[2]:'',cui:p[3],n:tidy(p[4]),st:p[5],s:p[6],caen:p[7]||''})}));
// rândul 1304 e trunchiat în sursă; județul nu se poate stabili sigur
R.filter(r=>r.t==='L'&&r.nr===1304).forEach(r=>{r.j='';r.a='?'});
const rows=R.map(r=>[r.t,r.nr,r.l,r.a,r.j,r.cui,r.n,r.st==='ACTIV'?1:r.st==='INACTIV'?0:-1,STA(r.s),r.s,r.caen,sector(r.caen)]);
fs.writeFileSync(path.join(__dirname,'ip.json'),JSON.stringify({J,SEC:SEC.map(s=>[s[0],s[1]]),R:rows}));
// CSV
const q=v=>/[;"\n]/.test(String(v))?'"'+String(v).replace(/"/g,'""')+'"':v;
const SN=Object.fromEntries(SEC.map(s=>[s[0],s[1]]));
const csv=['nivel;nr_crt;lista;autoritate_tutelara;judet;cui;denumire;stare;status;caen;sector'].concat(R.map(r=>[r.t==='C'?'central':'local',r.nr,r.l,r.a,r.j?JN[r.j]:'',r.cui,r.n,r.st,r.s,r.caen,SN[sector(r.caen)]].map(q).join(';'))).join('\n');
fs.writeFileSync(path.join(__dirname,'..','date','intreprinderi-publice.csv'),'﻿'+csv);
console.log(rows.length,'rânduri;',fs.statSync(path.join(__dirname,'ip.json')).size,'bytes');
