'use strict';
const http=require('http'),fs=require('fs'),path=require('path'),vm=require('vm'),zlib=require('zlib');
const {WebSocketServer}=require('ws');
const PUB=path.join(__dirname,'public');
const MIME={'.html':'text/html; charset=utf-8','.webp':'image/webp','.js':'text/javascript','.png':'image/png','.ico':'image/x-icon','.json':'application/json','.bin':'application/octet-stream'};
const ENGINE=fs.readFileSync(path.join(__dirname,'engine.js'),'utf8');
const server=http.createServer((req,res)=>{
  let u=decodeURIComponent((req.url||'/').split('?')[0]);if(u=='/')u='/index.html';
  let f=path.normalize(path.join(PUB,u));if(!f.startsWith(PUB)){res.writeHead(403);return res.end()}
  fs.readFile(f,(e,d)=>{if(e){res.writeHead(404);return res.end('Not found')}
    let ext=path.extname(f),h={'Content-Type':MIME[ext]||'application/octet-stream','Cache-Control':ext=='.html'||ext=='.js'?'no-cache':'public, max-age=86400'};
    if(ext=='.html'&&/gzip/.test(req.headers['accept-encoding']||'')){h['Content-Encoding']='gzip';d=zlib.gzipSync(d)}
    res.writeHead(200,h);res.end(d)})});
const wss=new WebSocketServer({server,path:'/ws',maxPayload:64*1024});
const rooms=new Map();
const CH='abcdefghjkmnpqrstuvwxyz23456789';
function newEngine(){
  const noop=()=>{},el=()=>new Proxy(function(){},{get:(t,k)=>k=='innerHTML'||k=='value'||k=='textContent'?'':el(),set:()=>true,apply:()=>el()});
  const ctx={console,Math,JSON,Date,setTimeout,clearTimeout,setInterval:noop,requestAnimationFrame:noop,
    document:{getElementById:el,querySelector:()=>null,querySelectorAll:()=>[],addEventListener:noop,body:el(),documentElement:el(),createElement:el},
    localStorage:{getItem:()=>null,setItem:noop,removeItem:noop},location:{hash:''},navigator:{},innerWidth:1200,
    atob:s=>Buffer.from(s,'base64').toString('binary'),btoa:s=>Buffer.from(s,'binary').toString('base64'),crypto:{getRandomValues:a=>require('crypto').randomFillSync(a)}};
  ctx.window=ctx;ctx.app=ctx.document.getElementById('app');vm.createContext(ctx);vm.runInContext(ENGINE,ctx,{filename:'engine.js'});return ctx}
function code(){for(;;){let c=Array.from({length:5},()=>CH[Math.random()*CH.length|0]).join('');if(!rooms.has(c))return c}}
function safeName(n){return String(n||'').replace(/[\u0000-\u001f<>]/g,'').trim().slice(0,20)}
function sendTo(p,m){try{if(p.ws&&p.ws.readyState==1)p.ws.send(JSON.stringify(m))}catch(e){}}
function lobby(r){let m={t:'lobby',code:r.code,host:r.host,started:r.started,players:r.players.map(p=>({id:p.id,name:p.name}))};r.players.forEach(p=>sendTo(p,m))}
function state(r){if(!r.started)return;
  let o=JSON.parse(vm.runInContext('S?JSON.stringify(split()):"null"',r.eng));if(!o)return;let pub=JSON.stringify(o.pub);
  r.players.forEach((p,i)=>{if(i<o.sec.length)sendTo(p,{t:'st',pub,sec:o.sec[i],me:i})})}
function joinRoom(ws,id,name,c,hello){
  let r=rooms.get(c);if(!r)return sendTo({ws},{t:'err',m:'Camera nu există.',fatal:true});
  let p=r.players.find(x=>x.id==id);
  if(p){p.ws=ws;if(name)p.name=safeName(name)||p.name}
  else{if(r.started)return sendTo({ws},{t:'err',m:'Jocul a început deja.',fatal:true});if(r.players.length>=5)return sendTo({ws},{t:'err',m:'Camera e plină (maximum 5 jucători).',fatal:true});
    p={id,name:safeName(name)||'Jucător',ws};r.players.push(p)}
  ws.ctx={id,code:c};r.last=Date.now();lobby(r);state(r)}
wss.on('connection',ws=>{
  ws.on('message',raw=>{let m;try{m=JSON.parse(raw)}catch(e){return}if(!m||typeof m.t!='string')return;
    try{
    if(m.t=='ping')return;
    if(m.t=='hello'){if(typeof m.id!='string'||m.id.length<8)return;ws.uid=m.id;if(m.code){let r=rooms.get(m.code);if(r&&r.players.find(p=>p.id==m.id))joinRoom(ws,m.id,null,m.code);else sendTo({ws},{t:'err',m:'Camera nu mai există.',fatal:true})}return}
    if(!ws.uid)return;
    if(m.t=='create'){let c=code(),r={code:c,host:ws.uid,players:[],started:false,eng:newEngine(),last:Date.now()};rooms.set(c,r);joinRoom(ws,ws.uid,m.name,c);return}
    if(m.t=='join'){let c=String(m.code||'').toLowerCase();joinRoom(ws,ws.uid,m.name,c);return}
    let c=ws.ctx&&ws.ctx.code,r=c&&rooms.get(c);if(!r)return;let seat=r.players.findIndex(p=>p.id==ws.uid);if(seat<0)return;r.last=Date.now();
    if(m.t=='leave'){if(!r.started){r.players.splice(seat,1);if(!r.players.length)rooms.delete(c);else{if(r.host==ws.uid)r.host=r.players[0].id;lobby(r)}}ws.ctx=null;return}
    if(m.t=='start'){if(r.host!=ws.uid||r.started||r.players.length<2)return;r.started=true;r.eng.__names=r.players.map(p=>p.name);vm.runInContext('startWith(__names)',r.eng);lobby(r);state(r);return}
    if(m.t=='reset'){if(r.host!=ws.uid||!r.started)return;vm.runInContext('S=null',r.eng);r.eng=newEngine();r.started=false;lobby(r);return}
    if(m.t=='in'){if(!r.started||typeof m.f!='string'||!Array.isArray(m.a)||m.a.length>6)return;
      r.eng.__f=m.f;r.eng.__a=m.a;r.eng.__seat=seat;
      vm.runInContext('if(ROUTED.includes(__f)&&permit(__f,__a,__seat)){try{window[__f](...__a)}catch(e){console.error(e)}}',r.eng,{timeout:2000});state(r);return}
    }catch(e){console.error('msg error',e)}});
  ws.on('close',()=>{});ws.on('error',()=>{})});
setInterval(()=>{let now=Date.now();for(const[c,r]of rooms)if(now-r.last>6*3600e3)rooms.delete(c)},600e3);
const PORT=process.env.PORT||3000;server.listen(PORT,()=>console.log('Via Salutis pe portul '+PORT));
