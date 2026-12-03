// Reface index.html din unelte/template.html și date/companii.json.
// Rulare: cd unelte && npm i world-atlas@2 topojson-client d3-geo && node build_geo.js && node build_ip.js && node construieste.js
const fs=require('fs'),path=require('path');
const g=JSON.parse(fs.readFileSync(path.join(__dirname,'geo.json')));
let t=fs.readFileSync(path.join(__dirname,'template.html'),'utf8');
t=t.split('__W__').join(g.W).split('__H__').join(g.H).replace('__DATA__',()=>JSON.stringify(g)).replace('__IP__',()=>fs.readFileSync(path.join(__dirname,'ip.json'),'utf8'));
fs.writeFileSync(path.join(__dirname,'..','index.html'),t);
fs.writeFileSync(path.join(__dirname,'..','date','companii.json'),JSON.stringify(g.C,null,1));
console.log('index.html refăcut');
