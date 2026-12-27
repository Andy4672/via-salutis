// ===== BOT: rulează în contextul motorului de joc (același cu engine*.js) =====
const BOT=(()=>{
const RND={ease:.5,med:.12,exp:0};
const hx=(a,b)=>{const[q1,r1]=kq(a),[q2,r2]=kq(b),dq=q1-q2,dr=r1-r2;return(Math.abs(dq)+Math.abs(dr)+Math.abs(dq+dr))/2};
const V=p=>p.v.reduce((s,x)=>s+Math.min(x,5),0);
const pick=a=>a[Math.random()*a.length|0];
function dists(){const k=kingKey();return k?bfs(k):null}
function ev(i,dk){const p=S.p[i];if(S.w===p.n)return 1e5;let v=V(p),s=12*v;
 s+=.4*p.v.reduce((a,x)=>a+Math.max(0,Math.min(x,8)-5),0);
 if(dk){const d=dk[p.q],dd=d==null?20:d;s-=(.8+v*.25)*dd;if(S.b[p.q]&&S.b[p.q].k=='K')s+=40}else s+=3*Object.keys(S.b).length;
 const m=p.m||[];s+=m.filter(x=>x.dn).length*10+m.filter(x=>!x.dn).reduce((a,x)=>a+(x.pr||0),0)*1.2;return s}
function score(i,lv){const dk=dists(),p=S.p[i];let s=ev(i,dk)+Math.min(p.h.length,5)*3;
 if(lv=='exp'){let mx=-1e9;S.p.forEach((o,k)=>{if(k!=i)mx=Math.max(mx,ev(k,dk))});s-=.45*mx}return s}
function cardVal(c){const k=kindOf(c),e=F[c];if(k=='min'||k=='mih')return 4;if(k)return 3;if(e&&/^[vao][0-9B-]{3}$/.test(e)){const a=[...e.slice(1)].map(num),sm=a.reduce((x,y)=>x+y,0);return e[0]=='o'?(sm<0?3:1):sm>0?3+sm:1}return NEGN.includes(e)?1.5:3}
// ---------- pași din coadă ----------
const HOST=['steal','burn','skip','isa','vis','marea','jA','jB','mrm1','mspy'];
function lowest(ids){return ids.slice().sort((a,b)=>tot(S.p[a])-tot(S.p[b]))[0]}
function richest(ids){return ids.slice().sort((a,b)=>tot(S.p[b])-tot(S.p[a]))[0]}
function qWho(s,lv){const me=s.me,ids=all().filter(i=>!((s.o&&i==me)||i==s.ex));if(!ids.length)return stepSkip();const oth_=ids.filter(i=>i!=me);
 if(Math.random()<RND[lv])return who(pick(ids));
 const dk=dists(),dd=i=>dk&&dk[S.p[i].q]!=null?dk[S.p[i].q]:30;let t;const e=s.e;
 if(s.a){const sm=s.a.reduce((x,y)=>x+y,0);t=sm>=0?(ids.includes(me)?me:lowest(oth_.length?oth_:ids)):richest(oth_.length?oth_:ids)}
 else if(e=='dbl'||e=='draw')t=ids.includes(me)?me:ids[0];
 else if(e=='gift'||e=='mgive')t=lowest(oth_.length?oth_:ids);
 else if(e=='fil')t=oth_.slice().sort((a,b)=>dd(a)-dd(b))[0];
 else if(e=='come')t=oth_.slice().sort((a,b)=>dd(a)-dd(b))[0];
 else if(e=='swap')t=oth_.slice().sort((a,b)=>dd(a)-dd(b))[0];
 else if(e=='swap2')t=lowest(oth_);
 else if(e=='burn'||e=='isa'||e=='vis'||e=='marea'||e=='jA'||e=='jB')t=(oth_.length?oth_:ids).slice().sort((a,b)=>S.p[b].h.length-S.p[a].h.length)[0];
 else if(e=='mrm1')t=(oth_.length?oth_:ids).slice().sort((a,b)=>(S.p[b].m||[]).length-(S.p[a].m||[]).length)[0];
 else t=richest(oth_.length?oth_:ids);
 if(s.opt&&(e=='swap2')&&lv!='exp'&&Math.random()<.5)return stepSkip();
 if(t==null)t=ids[0];who(t)}
function qVirt(s,lv){const actor=actorOf(s),A=S.p[actor],r=Math.random()<RND[lv];let j=-1;
 if(s.from!=null){const F_=S.p[s.from],opts=[0,1,2].filter(x=>F_.v[x]>0);if(!opts.length)return virt(-1);
  if(r)j=pick(opts);
  else if(s.from==actor){j=opts.sort((a,b)=>F_.v[b]-F_.v[a])[0]}
  else if(s.to==actor||s.to==null){const need=x=>Math.max(0,5-A.v[x]);j=opts.sort((a,b)=>need(b)-need(a)||F_.v[b]-F_.v[a])[0]}
  else{j=opts.sort((a,b)=>F_.v[b]-F_.v[a])[0]}}
 else{const T=S.p[s.to];if(r)j=pick([0,1,2]);else if(s.to==actor||s.to==s.me&&T===A){j=[0,1,2].sort((a,b)=>T.v[a]-T.v[b])[0]}else j=[0,1,2].sort((a,b)=>T.v[b]-T.v[a])[0]}
 virt(j)}
function qCards(s,lv){const pool=s.pool.filter(c=>c!=null);if(!pool.length)return s.opt?pickc(null):stepSkip();
 if(Math.random()<RND[lv])return pickc(pick(pool));
 if(s.to==null&&s.src=='hand'){return pickc(pool.slice().sort((a,b)=>cardVal(b)-cardVal(a))[0])}
 if(s.top)return pickc(pool.slice().sort((a,b)=>cardVal(a)-cardVal(b))[0]);
 pickc(pool.slice().sort((a,b)=>cardVal(b)-cardVal(a))[0])}
function qDist(s,lv){const c=s.pool[0],val=cardVal(c),o=[];if(s.capA>0)o.push('A');if(s.capB>0)o.push('B');if(s.B!=s.keep)o.push('K');if(!o.length)return distc('K');
 if(Math.random()<RND[lv])return distc(pick(o));
 const actor=actorOf(s);if(val>=3&&o.includes('K'))return distc('K');
 const side=x=>x=='A'?s.A:x=='B'?s.B:s.keep,sc=x=>{const i=side(x);return(val>=3?-1:1)*tot(S.p[i])+(i==actor?(val>=3?-5:5):0)};
 distc(o.sort((a,b)=>sc(a)-sc(b))[0])}
function neighbors(q){return[0,1,2,3,4,5].filter(d=>link(q,d)).map(d=>nbr(q,d))}
function qMv(s,lv){const p=S.p[s.p];if(!p)return stepSkip();const ks=neighbors(p.q);if(!ks.length)return stepSkip();
 const dk=dists(),mine=s.p==s.me,d=k=>dk&&dk[k]!=null?dk[k]:50;let key;
 if(Math.random()<RND[lv]||!dk)key=pick(ks);else key=ks.slice().sort((a,b)=>mine?d(a)-d(b):d(b)-d(a))[0];
 mvgo(key)}
function qPlace(s,lv){const p=S.p[s.p];if(!p||!S.tiles.length)return stepSkip();const ex=freeExits(s.p);if(!ex.length)return stepSkip();
 const keys=ex.map(d=>nbr(p.q,d)),k=kingKey();let key;if(k&&Math.random()>=RND[lv])key=keys.slice().sort((a,b)=>hx(a,k)-hx(b,k))[0];else key=pick(keys);go(key)}
function cleanQ(){let s;while((s=S.q[0])&&((s.k=='v'&&s.from!=null&&!tot(S.p[s.from]))||(s.k=='place'&&(!S.tiles.length||!freeExits(s.p).length))))S.q.shift()}
function qStep(lv){cleanQ();const s=S.q[0];if(!s)return false;
 try{switch(s.k){case'who':qWho(s,lv);break;case'v':qVirt(s,lv);break;case'cards':qCards(s,lv);break;case'dist':qDist(s,lv);break;case'mv':qMv(s,lv);break;case'place':qPlace(s,lv);break;
  case'mch':{const pool=s.pool;if(pool&&pool.length)mpick(pick(pool));else stepSkip();break}case'mrm':mrmgo(0);break;default:stepSkip()}}catch(e){S.q.shift()}return true}
function pvStep(lv){const v=S.pv;if(!v)return;const k=kingKey(),id=v.k[0]=='R'?+v.k.slice(1)||0:null;
 if(v.k[0]=='R'&&v.rots.length>1&&Math.random()>=RND[lv]){let best=-1e9,bi=0;v.rots.forEach((z,ix)=>{const ex=RE[id].map(x=>(x+z)%6),keys=ex.map(d=>nbr(v.key,d));let sc=ex.length;if(k)sc=-Math.min(...keys.map(x=>hx(x,k)))*3+ex.length;sc+=Math.random()*.1;if(sc>best){best=sc;bi=ix}});v.ri=bi}
 else if(v.rots.length>1)v.ri=Math.random()*v.rots.length|0;
 pvgo(0)}
function disc(lv){const p=P();let j=0,best=1e9;p.h.forEach((c,x)=>{const v=cardVal(c)+(Math.random()<RND[lv]?Math.random()*4:0);if(v<best){best=v;j=x}});act('toss',0,j)}
// rezolvă tot ce urmează după o acțiune (pentru simulare)
function settle(lv,n=24){while(n-->0&&!S.w){if(S.rv){rvgo();continue}if(S.pv){pvStep('exp');continue}cleanQ();if(S.q.length){qStep(lv);continue}if(S.dis){disc(lv);continue}break}}
// ---------- tura proprie ----------
function cands(i){const p=S.p[i],c=[];
 if(S.ap>=dc(p)&&!p.inv)c.push({a:['draw']});
 p.h.forEach((card,j)=>{const k=kindOf(card);if(!k){if(S.ap>=2&&!p.inv&&!(KING.includes(F[card])&&!kingKey()))c.push({a:['play',0,j],card})}else if(FREE.includes(k))c.push({a:['inst',i,j],card})});
 const t=S.b[p.q];((t&&t.e)||[]).forEach(d=>{const key=nbr(p.q,d),tt=S.b[key];if(tt){if(!p.inv&&link(p.q,d)&&(S.ap>=1||(p.fm||0)>0))c.push({go:key})}else if(S.tiles.length&&S.ap>=1)c.push({go:key})});return c}
function run(c){if(c.go)go(c.go);else act(...c.a)}
function trial(i,c,lv,depth){const j=JSON.stringify(S),me=ME,dd=draw;draw=function(){};let sc=-1e9;
 try{if(c.a&&c.a[0]=='draw')S.d=mix(S.d);run(c);settle(lv);sc=score(i,lv);
  if(depth>1&&!S.w&&S.t==i&&!S.dis&&!S.rv&&!S.pv&&!S.q.length){let b=sc;cands(i).forEach(c2=>{const j2=JSON.stringify(S);try{if(c2.a&&c2.a[0]=='draw')S.d=mix(S.d);run(c2);settle(lv);b=Math.max(b,score(i,lv)+.0)}catch(e){}S=JSON.parse(j2)});sc=sc*.5+b*.5+(b>sc?(b-sc)*.3:0)}}
 catch(e){sc=-1e9}finally{draw=dd}S=JSON.parse(j);ME=me;return sc}
function turn(i,lv){const p=S.p[i],cs=cands(i);
 if(!cs.length)return act('end');
 const dk=dists();
 if(lv=='ease'){const r=Math.random();const pl=cs.filter(c=>c.a&&c.a[0]=='play'),dr=cs.filter(c=>c.a&&c.a[0]=='draw'),mv=cs.filter(c=>c.go),ins=cs.filter(c=>c.a&&c.a[0]=='inst');
  if(S.ap<=0)return act('end');
  if(r<.12)return act('end');
  if(r<.45&&pl.length)return run(pick(pl));
  if(r<.6&&dr.length)return run(pick(dr));
  if(r<.68&&ins.length)return run(pick(ins));
  if(mv.length){if(dk&&Math.random()<.55)return run(mv.slice().sort((a,b)=>(dk[a.go]??50)-(dk[b.go]??50))[0]);return run(pick(mv))}
  return run(pick(cs))}
 const depth=lv=='exp'?2:1,base=score(i,lv);let best=null,bs=base-.001;
 cs.forEach(c=>{const sc=trial(i,c,lv,depth)+Math.random()*(lv=='med'?2:.3);if(sc>bs){bs=sc;best=c}});
 if(lv=='med'&&best&&Math.random()<RND.med)best=pick(cs);
 if(!best)return act('end');run(best)}
// ---------- reacții ----------
function rvOK(v,i,k){const al=v.k=='i'?['mih']:v.k=='c'?['min','ing','rug','mih','fec','lep']:v.tk=='D'?['agar','rug','furt','min','mih']:['pred','min','mih'];const L=v.r[v.r.length-1];
 if(!al.includes(k))return false;if(k=='mih')return v.k=='i'?i!=v.by:(v.r.length>0&&L.p!=i);if(k=='min')return v.r.length?L.p!=i:(v.k=='c'&&i!=v.by);
 if(v.k=='c')return(k!='fec'||i==v.by)&&(k!='ing'||i!=v.by)&&(k!='rug'||isNeg(v.c))&&(k!='lep'||(i!=v.by&&isNeg(v.c)));
 if(v.k=='t')return k=='furt'||k=='pred'||(k=='agar'&&i==v.by)||(k=='rug'&&i==v.by&&chain(v.r).some(e=>e.t=='furt'));return false}
function wantReact(v,i,k,lv){if(lv=='ease')return false;const L=v.r[v.r.length-1],neg=v.c!=null&&isNeg(v.c),code=v.c!=null?F[v.c]:null,hitsMe=neg&&code&&/^[ao]/.test(code)&&(code[0]=='a'||v.by!=i);
 const leader=tot(S.p[i])>=Math.max(...S.p.map(tot));let pr=lv=='exp'?1:.5;
 if(v.k=='c'){
  if(v.by!=i&&neg&&v.r.length==0&&(k=='min'||k=='ing'||k=='rug')){const pp=hitsMe?1:(leader?.6:.3);return Math.random()<pp*pr}
  if(v.by!=i&&neg&&v.r.length==0&&k=='lep')return Math.random()<.3*pr;
  if(v.by==i&&k=='fec'&&v.r.length==0&&!neg&&code&&/^[vao][0-9B]{3}$/.test(code)&&lv=='exp')return true;
  if(v.r.length&&L.p!=i&&k=='mih'&&v.by==i&&(L.t=='min'||L.t=='ing'))return Math.random()<.8*pr;
  if(v.r.length&&L.p!=i&&k=='min'&&v.by==i&&L.t=='min')return Math.random()<.7*pr;
  return false}
 if(v.k=='t'){if(v.by==i&&(k=='agar'||k=='pred')&&v.r.length==0)return true;if(v.by!=i&&k=='furt'&&lv=='exp'&&v.r.length==0)return Math.random()<.5;return false}
 if(v.k=='i'){return false}return false}
function tryReact(i,lv){const v=S.rv;if(!v||v.r.length>5)return false;const p=S.p[i];
 for(let j=0;j<p.h.length;j++){const k=kindOf(p.h[j]);if(k&&rvOK(v,i,k)&&wantReact(v,i,k,lv)){const key=i+':'+v.r.length+':'+j+':'+S.tn;if(BOT.rk==key)return false;BOT.rk=key;react(i,j);return true}}return false}
function humanCanReact(bots){return S.p.some((p,i)=>!bots.includes(i)&&p.h.some(c=>{const k=kindOf(c);return k&&S.rv&&rvOK(S.rv,i,k)}))}
// ---------- bucla principală ----------
const B={rk:'',rvK:'',rvT:0,sg:'',stuck:0,acts:{},
 clean(){try{cleanQ()}catch(e){}},
 // întoarce true (a acționat), 'wait' (reîncearcă curând) sau false (nimic de făcut)
 tick(bots,lv){if(!S||S.w)return false;const L=i=>lv[i]||'med';
  const sig=JSON.stringify([S.t,S.ap,S.q.length,!!S.rv,!!S.pv,!!S.dis,S.tn,S.p.map(p=>p.h.length+':'+p.v.join(''))]);
  const act_=()=>{if(sig==B.sg){if(++B.stuck>=5)return forceProg(bots)}else{B.sg=sig;B.stuck=0}return null};
  if(S.rv){const v=S.rv;
   for(const i of bots){if(tryReact(i,L(i))){return true}}
   if(bots.includes(v.by)){const k=JSON.stringify([v.by,v.r.length,S.tn,v.c,v.tk]);if(B.rvK!=k){B.rvK=k;B.rvT=Date.now()}const wait=humanCanReact(bots)?5000:900;if(Date.now()-B.rvT<wait)return'wait';rvgo();return true}
   return false}
  if(S.pv){if(!bots.includes(S.t))return false;pvStep(L(S.t));return true}
  cleanQ();
  if(S.q.length){const a=actorOf(S.q[0]);if(!bots.includes(a))return false;const f=act_();if(f)return f;qStep(L(a));return true}
  if(S.dis){if(!bots.includes(S.t))return false;const f=act_();if(f)return f;disc(L(S.t));return true}
  if(bots.includes(S.t)){const f=act_();if(f)return f;const n=B.acts[S.tn]=(B.acts[S.tn]||0)+1;if(n>40){B.acts={};return forceProg(bots)}if(n==1&&Object.keys(B.acts).length>3){const o={};o[S.tn]=1;B.acts=o}turn(S.t,L(S.t));return true}
  return false}};
function forceProg(bots){B.stuck=0;try{if(S.rv)rvgo();else if(S.pv)pvgo(0);else if(S.q.length)S.q.shift();else if(S.dis)act('toss',0,0);else act('end')}catch(e){}return true}
B._c=cands;B._t=trial;B._s=score;return B})();
