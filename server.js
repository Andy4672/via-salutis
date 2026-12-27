'use strict';
const http=require('http'),fs=require('fs'),path=require('path'),zlib=require('zlib');
const {WebSocketServer}=require('ws');
const {newEngine,LANGS,vm}=require('./enginectx.js');
const PUB=path.join(__dirname,'public');
const DATA=process.env.DATA_DIR||path.join(__dirname,'data');
try{fs.mkdirSync(DATA,{recursive:true})}catch(e){}
const MIME={'.html':'text/html; charset=utf-8','.webp':'image/webp','.js':'text/javascript','.png':'image/png','.ico':'image/x-icon','.json':'application/json','.bin':'application/octet-stream'};
const server=http.createServer((req,res)=>{
  let u=decodeURIComponent((req.url||'/').split('?')[0]);if(u=='/')u='/index.html';
  let f=path.normalize(path.join(PUB,u));if(!f.startsWith(PUB)){res.writeHead(403);return res.end()}
  fs.readFile(f,(e,d)=>{if(e){res.writeHead(404);return res.end('Not found')}
    let ext=path.extname(f),h={'Content-Type':MIME[ext]||'application/octet-stream','Cache-Control':ext=='.html'||ext=='.js'?'no-cache':'public, max-age=86400'};
    if((ext=='.html'||ext=='.js')&&/gzip/.test(req.headers['accept-encoding']||'')){h['Content-Encoding']='gzip';d=zlib.gzipSync(d)}
    res.writeHead(200,h);res.end(d)})});
const wss=new WebSocketServer({server,path:'/ws',maxPayload:512*1024});
const rooms=new Map();
const CH='abcdefghjkmnpqrstuvwxyz23456789';
const BOTN=['Ruth','Daniel','Estera','Iosua','Naomi','Samuel','Debora','Gideon'];
const LV=['ease','med','exp'];
const EMO=['👍','👎','😂','😮','😢','😡','🙏','🔥','👏','❤️','😍','😎','🤔','😴','🥳','😅','😇','💪','👀','🙌','🤝','🎉','😱','🤣','😉','😭','💯','✝️','⚓','🕊️','⭐','🍀'];
let dirty=false;
// ---------- statistici ----------
let STATS={};try{STATS=JSON.parse(fs.readFileSync(path.join(DATA,'stats.json'),'utf8'))}catch(e){}
let sdirty=false;
function board(){return Object.values(STATS).filter(x=>x.g>0).sort((a,b)=>b.w-a.w||(b.w/b.g)-(a.w/a.g)||b.g-a.g).slice(0,20).map(x=>({name:x.name,g:x.g,w:x.w,gb:x.gb||0,wb:x.wb||0}))}
function recordWin(r){if(r.counted)return;r.counted=true;
  const wi=vm.runInContext('S.p.findIndex(p=>p.n===S.w)',r.eng),hasBot=r.players.some(p=>p.bot);
  r.players.forEach((p,i)=>{if(p.bot)return;const s=STATS[p.id]=STATS[p.id]||{name:p.name,g:0,w:0,gb:0,wb:0};s.name=p.name;s.g++;if(hasBot)s.gb++;if(i==wi){s.w++;if(hasBot)s.wb++}});sdirty=true}
// ---------- utilitare ----------
function code(){for(;;){let c=Array.from({length:5},()=>CH[Math.random()*CH.length|0]).join('');if(!rooms.has(c))return c}}
function safeName(n){return String(n||'').replace(/[\u0000-\u001f<>]/g,'').trim().slice(0,20)}
function sendTo(p,m){try{if(p.ws&&p.ws.readyState==1)p.ws.send(JSON.stringify(m))}catch(e){}}
const online=p=>p.bot||!!(p.ws&&p.ws.readyState==1);
const everyone=r=>[...r.players,...(r.specs||[])];
function lobby(r){let m={t:'lobby',lang:r.lang,code:r.code,host:r.host,started:r.started,players:r.players.map(p=>({id:p.id,name:p.name,bot:!!p.bot,level:p.level,on:online(p)})),specs:(r.specs||[]).length,save:r.save?{seats:r.save.seats.map(s=>({name:s.name,bot:!!s.bot})),humans:r.save.seats.filter(s=>!s.bot).length}:null};
  r.players.forEach(p=>sendTo(p,m));(r.specs||[]).forEach(p=>sendTo(p,{...m,spec:true}))}
function state(r){if(!r.started)return;
  try{vm.runInContext('BOT.clean()',r.eng)}catch(e){}
  let o=JSON.parse(vm.runInContext('S?JSON.stringify(split()):"null"',r.eng));if(!o)return;let pub=JSON.stringify(o.pub);
  r.players.forEach((p,i)=>{if(i<o.sec.length)sendTo(p,{t:'st',pub,sec:o.sec[i],me:i})});
  (r.specs||[]).forEach(p=>sendTo(p,{t:'st',pub,sec:{h:[],ld:null,qs:{},pk:null,spy:null,msn:{}},me:-1}));
  dirty=true;if(vm.runInContext('!!S.w',r.eng))recordWin(r)}
function mkBot(r,lvl){const used=r.players.filter(p=>p.bot).map(p=>p.name);const nm='🤖 '+(BOTN.find(n=>!used.includes('🤖 '+n))||'Bot'+(r.players.length));
  return{id:'bot'+Math.random().toString(36).slice(2,9),name:nm,bot:true,level:LV.includes(lvl)?lvl:'med'}}
function humanOnline(r){return r.players.some(p=>!p.bot&&online(p))}
function schedBots(r,d){if(r.bt||!r.started||!r.players.some(p=>p.bot))return;r.bt=setTimeout(()=>{r.bt=null;botRun(r)},d||(700+Math.random()*700))}
function botRun(r){if(!r.started||!rooms.has(r.code)||!humanOnline(r))return;
  try{r.eng.__b=r.players.map((p,i)=>p.bot?i:-1).filter(i=>i>=0);r.eng.__l=r.players.map(p=>p.level);
    const res=vm.runInContext('BOT.tick(__b,__l)',r.eng,{timeout:4000});
    if(res===true){r.last=Date.now();state(r);schedBots(r)}else if(res==='wait')schedBots(r,500)}catch(e){console.error('bot error',e&&e.message)}}
function joinRoom(ws,id,name,c,spec){
  let r=rooms.get(c);if(!r)return sendTo({ws},{t:'err',m:'Camera nu există.',fatal:true});
  let p=r.players.find(x=>x.id==id&&!x.bot);
  if(p){p.ws=ws;if(name)p.name=safeName(name)||p.name}
  else{let sp=(r.specs||[]).find(x=>x.id==id);
    if(sp){sp.ws=ws;if(name)sp.name=safeName(name)||sp.name;p=sp}
    else if(r.started||spec){r.specs=r.specs||[];if(r.specs.length>=20)return sendTo({ws},{t:'err',m:'Prea mulți spectatori.',fatal:true});p={id,name:safeName(name)||'Spectator',ws};r.specs.push(p)}
    else{if(r.players.length>=5)return sendTo({ws},{t:'err',m:'Camera e plină (maximum 5 jucători).',fatal:true});
      p={id,name:safeName(name)||'Jucător',ws};r.players.push(p)}}
  ws.ctx={id,code:c};r.last=Date.now();lobby(r);state(r);sendTo(p,{t:'chat',h:(r.chat||[]).slice(-100)});schedBots(r);dirty=true}
function removeBot(r,i){let p=r.players[i];if(p&&p.bot)r.players.splice(i,1)}
function startRoom(r){
  if(r.save){const sv=r.save,hum=r.players.filter(p=>!p.bot),seats=sv.seats;if(hum.length!=seats.filter(s=>!s.bot).length)return false;
    const used=new Set(),order=[],bots=r.players.filter(p=>p.bot);let bi=0;
    seats.forEach(s=>{if(s.bot){order.push(bots[bi++])}else order.push(null)});
    seats.forEach((s,i)=>{if(order[i])return;let h=hum.find(p=>!used.has(p)&&p.name.toLowerCase()==String(s.name).toLowerCase());if(h){used.add(h);order[i]=h}});
    seats.forEach((s,i)=>{if(order[i])return;let h=hum.find(p=>!used.has(p));used.add(h);order[i]=h});
    r.players=order;r.eng.__S=sv.S;vm.runInContext('S=JSON.parse(__S);S.p.forEach((p,i)=>p.n=__N[i]);',Object.assign(r.eng,{__N:order.map(p=>p.name)}));
    r.save=null;r.started=true;r.counted=false}
  else{if(r.players.length<2)return false;r.started=true;r.counted=false;r.eng.__names=r.players.map(p=>p.name);vm.runInContext('startWith(__names)',r.eng)}
  return true}
wss.on('connection',ws=>{
  ws.on('message',raw=>{let m;try{m=JSON.parse(raw)}catch(e){return}if(!m||typeof m.t!='string')return;
    try{
    if(m.t=='ping')return;
    if(m.t=='hello'){if(typeof m.id!='string'||m.id.length<8)return;ws.uid=m.id;if(m.code){let r=rooms.get(m.code);if(r&&(r.players.find(p=>p.id==m.id)||(r.specs||[]).find(p=>p.id==m.id)))joinRoom(ws,m.id,null,m.code);else sendTo({ws},{t:'err',m:'Camera nu mai există.',fatal:true})}return}
    if(!ws.uid)return;
    if(m.t=='stats'){const me=STATS[ws.uid]||null;sendTo({ws},{t:'stats',top:board(),me});return}
    if(m.t=='create'){let c=code(),r={code:c,host:ws.uid,players:[],specs:[],started:false,lang:LANGS.includes(m.lang)?m.lang:'ro',eng:null,last:Date.now()};r.eng=newEngine(r.lang);rooms.set(c,r);joinRoom(ws,ws.uid,m.name,c);return}
    if(m.t=='join'){let c=String(m.code||'').toLowerCase();joinRoom(ws,ws.uid,m.name,c,!!m.spec);return}
    let c=ws.ctx&&ws.ctx.code,r=c&&rooms.get(c);if(!r)return;let seat=r.players.findIndex(p=>p.id==ws.uid&&!p.bot);r.last=Date.now();
    let spec=seat<0?(r.specs||[]).find(p=>p.id==ws.uid):null;if(seat<0&&!spec)return;
    if(m.t=='chat'){let tx=String(m.tx||'').replace(/[\u0000-\u001f]/g,' ').trim().slice(0,300);let now=Date.now();if(!tx||now-(ws.lastChat||0)<400)return;ws.lastChat=now;let msg={n:seat>=0?seat:-1,name:seat>=0?r.players[seat].name:'👁 '+spec.name,tx,ts:now};(r.chat=r.chat||[]).push(msg);if(r.chat.length>200)r.chat.splice(0,r.chat.length-200);everyone(r).forEach(p=>sendTo(p,{t:'chat',m:msg}));return}
    if(m.t=='emo'){if(!EMO.includes(m.e))return;let now=Date.now();if(now-(ws.lastEmo||0)<700)return;ws.lastEmo=now;let nm=seat>=0?r.players[seat].name:'👁 '+spec.name;everyone(r).forEach(p=>sendTo(p,{t:'emo',e:m.e,name:nm,n:seat}));return}
    if(m.t=='leave'){if(spec){r.specs.splice(r.specs.indexOf(spec),1);lobby(r)}else if(!r.started){r.players.splice(seat,1);if(!r.players.some(p=>!p.bot)){rooms.delete(c)}else{if(r.host==ws.uid)r.host=r.players.find(p=>!p.bot).id;lobby(r)}}ws.ctx=null;dirty=true;return}
    if(spec)return;
    if(m.t=='bot'){if(r.host!=ws.uid||r.started)return;
      if(m.op=='add'){if(r.players.length>=5||r.players.filter(p=>p.bot).length>=4)return;r.players.push(mkBot(r,m.l))}
      else if(m.op=='del'){const i=r.players.findIndex(p=>p.bot&&p.id==m.id);if(i>=0)r.players.splice(i,1)}
      else if(m.op=='lvl'){const b=r.players.find(p=>p.bot&&p.id==m.id);if(b&&LV.includes(m.l))b.level=m.l}
      else if(m.op=='set'){const n=Math.max(0,Math.min(4,m.n|0)),l=LV.includes(m.l)?m.l:'med';r.players=r.players.filter(p=>!p.bot);while(r.players.length<5&&r.players.filter(p=>p.bot).length<n)r.players.push(mkBot(r,l))}
      lobby(r);dirty=true;return}
    if(m.t=='save'){if(r.host!=ws.uid||!r.started)return;const S=vm.runInContext('JSON.stringify(S)',r.eng);sendTo({ws},{t:'save',data:{v:1,game:'via-salutis',lang:r.lang,S,seats:r.players.map(p=>({name:p.name,bot:!!p.bot,level:p.level}))}});return}
    if(m.t=='load'){if(r.host!=ws.uid||r.started)return;const d=m.data;
      try{if(!d||d.game!='via-salutis'||typeof d.S!='string'||!Array.isArray(d.seats)||d.seats.length<2||d.seats.length>5||!LANGS.includes(d.lang))throw 0;
        const S=JSON.parse(d.S);if(!S||!Array.isArray(S.p)||S.p.length!=d.seats.length||!S.b||!S.tiles||!S.d||!S.q)throw 0;
        const hum=r.players.filter(p=>!p.bot);if(hum.length>d.seats.filter(s=>!s.bot).length)throw 1;
        if(d.lang!=r.lang){r.lang=d.lang;r.eng=newEngine(r.lang)}
        r.players=hum;d.seats.filter(s=>s.bot).forEach(s=>{const b=mkBot(r,s.level);r.players.push(b)});
        r.save={S:d.S,seats:d.seats.map(s=>({name:safeName(s.name),bot:!!s.bot}))}}catch(e){return sendTo({ws},{t:'note',k:e===1?'loadmany':'loadbad'})}
      lobby(r);dirty=true;return}
    if(m.t=='start'){if(r.host!=ws.uid||r.started)return;if(!startRoom(r))return sendTo({ws},{t:'note',k:r.save?'needhum':'min2'});lobby(r);state(r);schedBots(r,1200);return}
    if(m.t=='reset'){if(r.host!=ws.uid||!r.started)return;vm.runInContext('S=null',r.eng);r.eng=newEngine(r.lang);r.started=false;r.counted=false;if(r.bt){clearTimeout(r.bt);r.bt=null}lobby(r);dirty=true;return}
    if(m.t=='in'){if(!r.started||typeof m.f!='string'||!Array.isArray(m.a)||m.a.length>6)return;
      r.eng.__f=m.f;r.eng.__a=m.a;r.eng.__seat=seat;
      vm.runInContext('if(ROUTED.includes(__f)&&permit(__f,__a,__seat)){try{window[__f](...__a)}catch(e){console.error(e)}}',r.eng,{timeout:2000});state(r);schedBots(r);return}
    }catch(e){console.error('msg error',e)}});
  ws.on('close',()=>{const x=ws.ctx&&rooms.get(ws.ctx.code);if(x)lobby(x)});ws.on('error',()=>{})});
// ---------- persistență ----------
function saveRooms(){if(!dirty)return;dirty=false;try{const out=[];for(const[c,r]of rooms){if(!r.started&&!r.players.some(p=>!p.bot))continue;
  out.push({code:c,host:r.host,lang:r.lang,started:r.started,counted:!!r.counted,chat:(r.chat||[]).slice(-100),last:r.last,players:r.players.map(p=>({id:p.id,name:p.name,bot:!!p.bot,level:p.level})),S:r.started?vm.runInContext('S?JSON.stringify(S):null',r.eng):null})}
  fs.writeFileSync(path.join(DATA,'rooms.json.tmp'),JSON.stringify(out));fs.renameSync(path.join(DATA,'rooms.json.tmp'),path.join(DATA,'rooms.json'))}catch(e){console.error('save rooms',e&&e.message)}}
function loadRooms(){try{const a=JSON.parse(fs.readFileSync(path.join(DATA,'rooms.json'),'utf8'));a.forEach(o=>{if(Date.now()-o.last>6*3600e3||!LANGS.includes(o.lang))return;const r={code:o.code,host:o.host,players:o.players.map(p=>({...p})),specs:[],started:o.started,lang:o.lang,counted:o.counted,chat:o.chat,last:Date.now(),eng:newEngine(o.lang)};
  if(o.started&&o.S){r.eng.__S=o.S;vm.runInContext('S=JSON.parse(__S)',r.eng)}else r.started=false;rooms.set(o.code,r)});console.log('Camere restaurate: '+rooms.size)}catch(e){}}
loadRooms();
setInterval(()=>{saveRooms();if(sdirty){sdirty=false;try{fs.writeFileSync(path.join(DATA,'stats.json'),JSON.stringify(STATS))}catch(e){}}},4000);
setInterval(()=>{let now=Date.now();for(const[c,r]of rooms)if(now-r.last>6*3600e3){if(r.bt)clearTimeout(r.bt);rooms.delete(c);dirty=true}},600e3);
const PORT=process.env.PORT||3000;server.listen(PORT,()=>console.log('Via Salutis pe portul '+PORT));
