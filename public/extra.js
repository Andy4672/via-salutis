// ===== Via Salutis · funcții suplimentare (boți, sunet, jurnal, tutorial, statistici, reacții, salvare) =====
(()=>{
const LG=window.LANG||'ro';
const D={
ro:{bots:'Boți (adversari controlați de calculator)',cnt:'Număr',lvl:'Nivel',apply:'Aplică',ease:'Ușor',med:'Mediu',exp:'Expert',rm:'Scoate',saveL:'Partidă salvată',loadL:'Încarcă o partidă salvată (.json):',saveI:'Partidă salvată încărcată. Locuri: {s}. Trebuie să intre {n} jucători umani (nume identice = același loc).',loadbad:'Fișier de salvare invalid.',loadmany:'Sunt prea mulți jucători umani în cameră pentru acea partidă.',needhum:'Nu sunt destui jucători umani pentru partida salvată.',min2:'Ai nevoie de cel puțin 2 jucători. Poți adăuga boți.',specs:'{n} spectatori',log:'Jurnal',music:'Muzică de fundal',sfx:'Sunete',emo:'Reacții',stats:'Statistici',save:'Salvează partida (fișier)',close:'Închide',pers:'Pe acest dispozitiv',g:'Partide',w:'Victorii',gb:'Contra boți',glob:'Clasament global',none:'Încă nu sunt partide înregistrate.',pl:'Jucător',off:'deconectat',spec:'👁 Privești partida (spectator)',tut:'🎓 Tutorial: joc de probă cu un bot',you:'Eu',done:'Gata',
t1:'Ai 4 puncte de acțiune (AP). Apasă un hexagon punctat de lângă pionul tău ca să pui o placă nouă (1 AP).',t2:'Bine! Acum trage o carte (2 AP): apasă butonul luminat.',t3:'Atinge o carte din mâna ta (jos), apoi apasă „Joacă”. Efectul ei apare pe masă.',t4:'Scopul: câte 5 din fiecare virtute (💗 ✝ ⚓) și să ajungi pe placa Împărăția. Acum termină tura cu butonul luminat.',t5:'Botul joacă acum. Dacă ai cărți de reacție (Minune, Înger…), poți anula cărțile lui. La final de tură poți ține maximum 7 cărți.',t6:'Mai ai misiuni (bonus), chat 💬 și reacții 🙂 în colțuri. Joacă mai departe împotriva botului. Succes!'},
en:{bots:'Bots (computer opponents)',cnt:'Number',lvl:'Level',apply:'Apply',ease:'Easy',med:'Medium',exp:'Expert',rm:'Remove',saveL:'Saved game',loadL:'Load a saved game (.json):',saveI:'Saved game loaded. Seats: {s}. {n} human players must join (same name = same seat).',loadbad:'Invalid save file.',loadmany:'Too many human players in the room for that game.',needhum:'Not enough human players for the saved game.',min2:'You need at least 2 players. You can add bots.',specs:'{n} spectators',log:'Log',music:'Background music',sfx:'Sounds',emo:'Reactions',stats:'Statistics',save:'Save the game (file)',close:'Close',pers:'On this device',g:'Games',w:'Wins',gb:'Vs bots',glob:'Global leaderboard',none:'No games recorded yet.',pl:'Player',off:'offline',spec:'👁 You are watching (spectator)',tut:'🎓 Tutorial: practice game with a bot',you:'Me',done:'Done',
t1:'You have 4 action points (AP). Tap a dotted hexagon next to your pawn to place a new tile (1 AP).',t2:'Nice! Now draw a card (2 AP): press the highlighted button.',t3:'Tap a card in your hand (bottom), then press “Play”. Its effect appears on the table.',t4:'Goal: 5 of each virtue (💗 ✝ ⚓) and reach the Kingdom tile. Now end your turn with the highlighted button.',t5:'The bot is playing now. If you hold reaction cards (Miracle, Angel…), you can cancel its cards. At the end of a turn you may keep at most 7 cards.',t6:'There are also missions (bonus), chat 💬 and reactions 🙂 in the corners. Keep playing against the bot. Good luck!'},
fr:{bots:'Bots (adversaires contrôlés par l’ordinateur)',cnt:'Nombre',lvl:'Niveau',apply:'Appliquer',ease:'Facile',med:'Moyen',exp:'Expert',rm:'Retirer',saveL:'Partie sauvegardée',loadL:'Charger une partie sauvegardée (.json) :',saveI:'Partie sauvegardée chargée. Places : {s}. {n} joueurs humains doivent entrer (même nom = même place).',loadbad:'Fichier de sauvegarde invalide.',loadmany:'Trop de joueurs humains dans la salle pour cette partie.',needhum:'Pas assez de joueurs humains pour la partie sauvegardée.',min2:'Il faut au moins 2 joueurs. Vous pouvez ajouter des bots.',specs:'{n} spectateurs',log:'Journal',music:'Musique de fond',sfx:'Sons',emo:'Réactions',stats:'Statistiques',save:'Sauvegarder la partie (fichier)',close:'Fermer',pers:'Sur cet appareil',g:'Parties',w:'Victoires',gb:'Contre bots',glob:'Classement mondial',none:'Aucune partie enregistrée pour l’instant.',pl:'Joueur',off:'hors ligne',spec:'👁 Vous regardez la partie (spectateur)',tut:'🎓 Tutoriel : partie d’essai avec un bot',you:'Moi',done:'Terminé',
t1:'Vous avez 4 points d’action (PA). Touchez un hexagone en pointillés à côté de votre pion pour poser une tuile (1 PA).',t2:'Bien ! Piochez maintenant une carte (2 PA) : appuyez sur le bouton éclairé.',t3:'Touchez une carte de votre main (en bas), puis appuyez sur « Jouer ». Son effet apparaît sur la table.',t4:'But : 5 de chaque vertu (💗 ✝ ⚓) et atteindre la tuile Royaume. Terminez maintenant votre tour avec le bouton éclairé.',t5:'Le bot joue. Si vous avez des cartes de réaction (Miracle, Ange…), vous pouvez annuler ses cartes. En fin de tour vous gardez 7 cartes au maximum.',t6:'Il y a aussi des missions (bonus), le chat 💬 et les réactions 🙂 dans les coins. Continuez contre le bot. Bonne chance !'},
it:{bots:'Bot (avversari controllati dal computer)',cnt:'Numero',lvl:'Livello',apply:'Applica',ease:'Facile',med:'Medio',exp:'Esperto',rm:'Rimuovi',saveL:'Partita salvata',loadL:'Carica una partita salvata (.json):',saveI:'Partita salvata caricata. Posti: {s}. Devono entrare {n} giocatori umani (stesso nome = stesso posto).',loadbad:'File di salvataggio non valido.',loadmany:'Troppi giocatori umani nella stanza per quella partita.',needhum:'Non ci sono abbastanza giocatori umani per la partita salvata.',min2:'Servono almeno 2 giocatori. Puoi aggiungere dei bot.',specs:'{n} spettatori',log:'Registro',music:'Musica di sottofondo',sfx:'Suoni',emo:'Reazioni',stats:'Statistiche',save:'Salva la partita (file)',close:'Chiudi',pers:'Su questo dispositivo',g:'Partite',w:'Vittorie',gb:'Contro i bot',glob:'Classifica globale',none:'Nessuna partita registrata finora.',pl:'Giocatore',off:'offline',spec:'👁 Stai guardando la partita (spettatore)',tut:'🎓 Tutorial: partita di prova con un bot',you:'Io',done:'Fatto',
t1:'Hai 4 punti azione (PA). Tocca un esagono tratteggiato accanto alla tua pedina per posare una tessera (1 PA).',t2:'Bene! Ora pesca una carta (2 PA): premi il pulsante illuminato.',t3:'Tocca una carta della tua mano (in basso), poi premi «Gioca». Il suo effetto appare sul tavolo.',t4:'Obiettivo: 5 di ogni virtù (💗 ✝ ⚓) e raggiungere la tessera Regno. Ora termina il turno con il pulsante illuminato.',t5:'Ora gioca il bot. Se hai carte reazione (Miracolo, Angelo…), puoi annullare le sue carte. A fine turno puoi tenere al massimo 7 carte.',t6:'Ci sono anche le missioni (bonus), la chat 💬 e le reazioni 🙂 negli angoli. Continua a giocare contro il bot. Buona fortuna!'},
sw:{bots:'Roboti (wapinzani wa kompyuta)',cnt:'Idadi',lvl:'Kiwango',apply:'Tekeleza',ease:'Rahisi',med:'Wastani',exp:'Mtaalamu',rm:'Ondoa',saveL:'Mchezo uliohifadhiwa',loadL:'Pakia mchezo uliohifadhiwa (.json):',saveI:'Mchezo uliohifadhiwa umepakiwa. Nafasi: {s}. Wachezaji {n} wa kibinadamu wanapaswa kuingia (jina sawa = nafasi ile ile).',loadbad:'Faili ya kuhifadhi si sahihi.',loadmany:'Kuna wachezaji wengi mno wa kibinadamu chumbani kwa mchezo huo.',needhum:'Hakuna wachezaji wa kutosha wa kibinadamu kwa mchezo uliohifadhiwa.',min2:'Unahitaji angalau wachezaji 2. Unaweza kuongeza roboti.',specs:'Watazamaji {n}',log:'Kumbukumbu',music:'Muziki wa nyuma',sfx:'Sauti',emo:'Hisia',stats:'Takwimu',save:'Hifadhi mchezo (faili)',close:'Funga',pers:'Kwenye kifaa hiki',g:'Michezo',w:'Ushindi',gb:'Dhidi ya roboti',glob:'Orodha ya dunia nzima',none:'Bado hakuna michezo iliyorekodiwa.',pl:'Mchezaji',off:'nje ya mtandao',spec:'👁 Unatazama mchezo (mtazamaji)',tut:'🎓 Mafunzo: mchezo wa mazoezi na roboti',you:'Mimi',done:'Imekamilika',
t1:'Una alama 4 za kitendo (AP). Gusa heksagoni yenye vitone karibu na kibao chako ili kuweka kigae (AP 1).',t2:'Vizuri! Sasa chukua kadi (AP 2): bonyeza kitufe kinachong’aa.',t3:'Gusa kadi kwenye mkono wako (chini), kisha bonyeza «Cheza». Athari yake inaonekana mezani.',t4:'Lengo: 5 za kila fadhila (💗 ✝ ⚓) na ufike kwenye kigae cha Ufalme. Sasa maliza zamu kwa kitufe kinachong’aa.',t5:'Roboti inacheza sasa. Ukiwa na kadi za mwitikio (Muujiza, Malaika…), unaweza kufuta kadi zake. Mwisho wa zamu unaweza kuhifadhi kadi 7 tu.',t6:'Pia kuna misheni (bonasi), gumzo 💬 na hisia 🙂 pembeni. Endelea kucheza dhidi ya roboti. Kila la heri!'}};
const T=(k,o)=>{let s=(D[LG]&&D[LG][k])||D.ro[k]||k;if(o)for(const x in o)s=s.replace('{'+x+'}',o[x]);return s};
const LS=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}};
const X={logOpen:innerWidth>900,prev:null,tut:null,menu:null};
const h=(tag,css,txt)=>{const e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;return e};
// ---------- stil ----------
const st=document.createElement('style');st.textContent=`
#xbar{position:fixed;top:8px;left:8px;z-index:66;display:flex;gap:4px}
#xbar button{width:36px;height:36px;padding:0;margin:0;font-size:18px;border-radius:18px;background:#3b2a17;color:#f3e9cf;border:1px solid #e8bf62;box-shadow:0 2px 8px #0008;cursor:pointer}
#xbar button.off{opacity:.45}
#xpop{position:fixed;top:50px;left:8px;z-index:67;background:#1d140bf2;border:1px solid #e8bf62;border-radius:10px;padding:8px;display:none;box-shadow:0 4px 18px #000a;color:#f3e9cf;max-width:min(380px,calc(100vw - 16px));max-height:75vh;overflow:auto}
#xpop button{margin:2px;padding:4px 8px}
#xpop table{border-collapse:collapse;width:100%;font-size:14px}#xpop td,#xpop th{padding:3px 6px;border-bottom:1px solid #e8bf6233;text-align:left}
#xtoast{position:fixed;top:54px;left:50%;transform:translateX(-50%);z-index:68;pointer-events:none;display:flex;flex-direction:column;align-items:center;gap:4px}
#xtoast div{background:#1d140bdd;color:#f3e9cf;border:1px solid #e8bf62;border-radius:14px;padding:3px 12px;font-size:15px;animation:xt 2.4s forwards}
@keyframes xt{0%{opacity:0;transform:translateY(-10px)}12%{opacity:1;transform:none}80%{opacity:1}100%{opacity:0;transform:translateY(-8px)}}
.xem{position:fixed;bottom:70px;z-index:69;font-size:42px;pointer-events:none;animation:xe 2.6s ease-out forwards;text-align:center}
.xem small{display:block;font-size:12px;color:#f3e9cf;background:#1d140bcc;border-radius:8px;padding:0 6px}
@keyframes xe{0%{opacity:0;transform:translateY(0) scale(.5)}15%{opacity:1;transform:translateY(-30px) scale(1.2)}100%{opacity:0;transform:translateY(-220px) scale(1)}}
.xcf{position:fixed;top:-30px;z-index:69;font-size:26px;pointer-events:none;animation:xc linear forwards}
@keyframes xc{to{transform:translateY(110vh) rotate(540deg);opacity:.9}}
#map{position:relative}
.xcard{position:fixed;left:50%;top:44%;z-index:70;pointer-events:none;text-align:center;animation:xcd 3s ease-out forwards}
.xcard img{width:min(250px,55vw);border-radius:12px;box-shadow:0 12px 40px #000c}
.xcard div{margin-top:6px;display:inline-block;background:#1d140bdd;color:#f3e9cf;border:1px solid #e8bf62;border-radius:12px;padding:2px 12px}
@keyframes xcd{0%{opacity:0;transform:translate(-50%,-30%) scale(.4)}12%{opacity:1;transform:translate(-50%,-50%) scale(1.08)}20%{transform:translate(-50%,-50%) scale(1)}85%{opacity:1;transform:translate(-50%,-50%) scale(1)}100%{opacity:0;transform:translate(-50%,-60%) scale(.95)}}
.xem.xv{font-size:46px;text-shadow:0 0 14px #ffe27a}.xem.xl{font-size:40px;filter:grayscale(.7) drop-shadow(0 0 8px #c0392b);animation-name:xlf}
@keyframes xlf{0%{opacity:0;transform:translateY(-70px) scale(1.1)}20%{opacity:1}100%{opacity:0;transform:translateY(120px) scale(.6) rotate(25deg)}}
#fan .fc.newc{animation:xn .6s ease-out}
@keyframes xn{0%{transform:translateY(-120px) scale(.6);opacity:0}100%{transform:none;opacity:1}}
#map.xflash{animation:xf .8s}
@keyframes xf{0%{box-shadow:0 0 0 0 #ffe27a,inset 0 0 60px #000a}40%{box-shadow:0 0 24px 6px #ffe27a,inset 0 0 60px #000a}100%{box-shadow:0 10px 30px #000a,inset 0 0 60px #000a}}
.xhl{outline:3px solid #ffe27a;animation:xh 1s infinite}@keyframes xh{50%{box-shadow:0 0 14px 4px #ffe27a}}
#xcoach{position:fixed;left:50%;transform:translateX(-50%);top:92px;z-index:65;max-width:min(520px,calc(100vw - 20px));background:#1d140bf5;border:2px solid #e8bf62;border-radius:12px;padding:10px 14px;color:#f3e9cf;font-size:16px;box-shadow:0 6px 22px #000b}
#xcoach button{margin-top:6px}
#xlog{background:#0004;border-radius:10px;padding:4px 10px;margin:8px 0}#xlog div{max-height:170px;overflow:auto;font-size:14px}#xlog p{margin:2px 0}
#xoff{position:fixed;top:50px;right:10px;z-index:64;background:#7a1d12e6;color:#fff;border-radius:10px;padding:2px 10px;font-size:13px}
#xspec{position:fixed;bottom:10px;left:50%;transform:translateX(-50%);z-index:64;background:#1d140bdd;color:#f3e9cf;border:1px solid #e8bf62;border-radius:12px;padding:3px 12px;font-size:14px}
@media (max-width:700px),(max-height:500px){
body{padding-top:48px!important}
#lg{font-size:12px!important;padding:2px 7px!important;right:6px!important}
#xbar{top:6px;left:6px;gap:3px}#xbar button{width:32px;height:32px;font-size:16px;border-radius:16px}
#xcoach.inl{position:static;transform:none;margin:6px 0;max-width:none;font-size:14px;padding:8px 10px}
body{font-size:14.5px!important}
.vc{width:62px!important;margin:2px 4px 2px 0!important;padding:3px 2px!important}.vc b{font-size:20px!important}.vc svg{width:26px!important;height:26px!important}
#fan .fc{height:136px!important;width:auto!important}button,select,input{font-size:14px}
.xsel{position:fixed!important;left:8px;right:8px;bottom:calc(var(--fanh,70px) + 4px);z-index:62;max-height:48vh;overflow:auto;margin:0!important;box-shadow:0 6px 24px #000c;background:#2c1f10f5!important}
.xsel img[width]{width:96px!important}
@media (max-height:500px){#fan .fc{height:92px!important}.vc{width:54px!important}}
#chb{bottom:calc(var(--fanh,70px) + 6px)!important;right:8px!important}
#chb button.t{padding:6px 11px;font-size:14px}
#xpop{top:44px}#xtoast{top:48px}
.xem{bottom:calc(var(--fanh,70px) + 10px)}
#xoff{top:44px;right:6px}
}
`;document.head.appendChild(st);
// ---------- audio ----------
const A={ctx:null,mus:LS('via_mus')!='0',sfx:LS('via_sfx')!='0',mg:null,tm:null,step:0};
function ac(){if(!A.ctx){try{A.ctx=new(window.AudioContext||window.webkitAudioContext)();A.mg=A.ctx.createGain();A.mg.gain.value=0;A.mg.connect(A.ctx.destination)}catch(e){return null}}if(A.ctx.state=='suspended')A.ctx.resume();return A.ctx}
function tone(f,t0,d,type,vol,dst,f2){const c=A.ctx,o=c.createOscillator(),g=c.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,t0);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t0+d);g.gain.setValueAtTime(0.0001,t0);g.gain.exponentialRampToValueAtTime(vol,t0+Math.min(.02,d/3));g.gain.exponentialRampToValueAtTime(0.0001,t0+d);o.connect(g);g.connect(dst||c.destination);o.start(t0);o.stop(t0+d+.05)}
function noise(t0,d,vol,fc){const c=A.ctx,n=Math.max(1,c.sampleRate*d|0),b=c.createBuffer(1,n,c.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=Math.random()*2-1;const s=c.createBufferSource();s.buffer=b;const f=c.createBiquadFilter();f.type='bandpass';f.frequency.value=fc||2000;const g=c.createGain();g.gain.setValueAtTime(vol,t0);g.gain.exponentialRampToValueAtTime(0.0001,t0+d);s.connect(f);f.connect(g);g.connect(c.destination);s.start(t0)}
function sfx(n){if(!A.sfx||!ac())return;const t=A.ctx.currentTime+.01;
 if(n=='place'){tone(150,t,.18,'sine',.5,0,60);noise(t,.08,.25,500)}
 else if(n=='move'){tone(520,t,.06,'triangle',.18)}
 else if(n=='draw'){noise(t,.16,.35,3000);noise(t+.07,.1,.2,4500)}
 else if(n=='play'){tone(392,t,.12,'triangle',.3);tone(587,t+.09,.18,'triangle',.3)}
 else if(n=='gain'){[523,659,784].forEach((f,i)=>tone(f,t+i*.08,.22,'sine',.28))}
 else if(n=='loss'){[440,370,294].forEach((f,i)=>tone(f,t+i*.1,.25,'sawtooth',.12))}
 else if(n=='win'){[523,659,784,1047,784,1047,1319].forEach((f,i)=>tone(f,t+i*.14,.4,'triangle',.3))}
 else if(n=='chat'){tone(880,t,.08,'sine',.18);tone(1320,t+.06,.1,'sine',.14)}
 else if(n=='emo'){tone(660,t,.1,'square',.1,0,990)}}
const CH=[[146.8,174.6,220],[116.5,146.8,174.6],[174.6,220,261.6],[130.8,164.8,196]],PENT=[293.7,329.6,392,440,523.3,587.3,659.3];
function musTick(){if(window.XM||!A.ctx||!A.mus)return;const c=A.ctx,t=c.currentTime+.05;
 if(A.step%8==0){const ch=CH[(A.step/8|0)%4];ch.forEach(f=>{[1,2].forEach(m=>{const o=c.createOscillator(),g=c.createGain(),lp=c.createBiquadFilter();o.type=m==1?'triangle':'sine';o.frequency.value=f*m;lp.type='lowpass';lp.frequency.value=900;g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(m==1?.07:.025,t+2);g.gain.linearRampToValueAtTime(.0001,t+7.5);o.connect(lp);lp.connect(g);g.connect(A.mg);o.start(t);o.stop(t+8)})})}
 if(Math.random()<.55){const f=PENT[Math.random()*PENT.length|0];tone(f,t+Math.random()*.3,2.2,'sine',.05,A.mg)}
 A.step++}
function musSet(){const c=ac();if(!c)return;A.mg.gain.cancelScheduledValues(c.currentTime);A.mg.gain.linearRampToValueAtTime(A.mus?.9:0,c.currentTime+1.2);if(A.mus&&!A.tm)A.tm=setInterval(musTick,1000);if(!A.mus&&A.tm){setTimeout(()=>{if(!A.mus){clearInterval(A.tm);A.tm=null}},1500)}}
['pointerdown','keydown'].forEach(ev=>addEventListener(ev,function f(){if(!A.unl){A.unl=1;if(ac())musSet()}},{once:false,passive:true}));
// ---------- bară de control ----------
const bar=h('div');bar.id='xbar';const pop=h('div');pop.id='xpop';const toast=h('div');toast.id='xtoast';
document.body.append(bar,pop,toast);
function btn(txt,title,fn,cls){const b=h('button',null,txt);b.title=title;b.type='button';if(cls)b.className=cls;b.onclick=fn;return b}
const bMus=btn('🎵',T('music'),()=>{if(window.xMusMenu)xMusMenu()},A.mus?'':'off');
const bSfx=btn('🔊',T('sfx'),()=>{A.sfx=!A.sfx;LS('via_sfx',A.sfx?'1':'0');bSfx.classList.toggle('off',!A.sfx);if(A.sfx)sfx('gain')},A.sfx?'':'off');
const bEmo=btn('🙂',T('emo'),()=>showPop('emo'));
const bSt=btn('🏆',T('stats'),()=>{showPop('stats');ready(()=>send({t:'stats'}))});
const bSave=btn('💾',T('save'),()=>send({t:'save'}));bSave.style.display='none';
bar.append(bMus,bSfx,bEmo,bSt,bSave);
function showPop(k){if(X.menu==k){X.menu=null;pop.style.display='none';return}X.menu=k;pop.style.display='block';paintPop()}
function paintPop(){if(!X.menu){return}pop.textContent='';
 if(X.menu=='emo'){['👍','👎','😂','😮','😢','😡','🙏','🔥','👏','❤️','😍','😎','🤔','😴','🥳','😅','😇','💪','👀','🙌','🤝','🎉','😱','🤣','😉','😭','💯','✝️','⚓','🕊️','⭐','🍀'].forEach(e=>{const b=h('button','font-size:26px',e);b.onclick=()=>{if(NET.on)send({t:'emo',e});X.menu=null;pop.style.display='none'};pop.appendChild(b)})}
 else if(X.menu=='stats'){pop.appendChild(h('b',null,T('pers')));const L=JSON.parse(LS('via_stats')||'{"g":0,"w":0,"gb":0,"wb":0}');pop.appendChild(h('div',null,`${T('g')}: ${L.g} · ${T('w')}: ${L.w} · ${T('gb')}: ${L.wb}/${L.gb}`));
  pop.appendChild(h('b','display:block;margin-top:8px',T('glob')));const G=X.top;
  if(!G||!G.length)pop.appendChild(h('div',null,T('none')));else{const tb=document.createElement('table');const hd=tb.insertRow();['#',T('pl'),T('w'),T('g')].forEach(x=>{const c=document.createElement('th');c.textContent=x;hd.appendChild(c)});G.forEach((r,i)=>{const tr=tb.insertRow();[i+1,r.name,r.w,r.g].forEach(x=>tr.insertCell().textContent=x)});pop.appendChild(tb)}}
 const c=h('button','display:block;margin-top:6px',T('close'));c.onclick=()=>{X.menu=null;pop.style.display='none'};pop.appendChild(c)}
function floatVirt(j,d,i){if(window.xVirt)return window.xVirt(j,d,i);const ic=['💗','✝️','⚓'][j],n=Math.min(Math.abs(d),5),col=(typeof COL!='undefined'&&COL[i])||'#fff';
 for(let k=0;k<n;k++){const e=h('div',null,ic);e.className='xem '+(d>0?'xv':'xl');e.style.left=Math.max(6,Math.min(innerWidth-70,innerWidth*(.2+Math.random()*.6)))+'px';e.style.animationDelay=(k*.18)+'s';e.style.opacity='0';
  const sm=h('small',null,(d>0?'+':'−')+Math.abs(d)+' '+(S.p[i]?S.p[i].n:''));sm.style.borderBottom='2px solid '+col;e.appendChild(sm);document.body.appendChild(e);setTimeout(()=>e.remove(),3200+k*180)}}
function showCard(l){if(!l||!S||!S.p[l.i]||!C[l.c])return;const img=C[l.c][0];if(!img)return;const d=h('div');d.className='xcard';const im=document.createElement('img');im.src=img;d.append(im,h('div',null,(l.r?'↩ ':'🃏 ')+S.p[l.i].n));document.body.appendChild(d);setTimeout(()=>d.remove(),3100)}
function say(t){const d=h('div',null,t);toast.appendChild(d);setTimeout(()=>d.remove(),2500)}
function floatEmo(e,name){const d=h('div',null,e);d.className='xem';d.style.left=(8+Math.random()*(innerWidth-90))+'px';d.appendChild(h('small',null,name));document.body.appendChild(d);setTimeout(()=>d.remove(),2700)}
function confetti(){const s=['🎉','✨','✝','💗','⚓','🕊'];for(let i=0;i<50;i++){const d=h('div',null,s[i%s.length]);d.className='xcf';d.style.left=Math.random()*100+'vw';d.style.animationDuration=(2.5+Math.random()*2.5)+'s';d.style.animationDelay=Math.random()*1.2+'s';document.body.appendChild(d);setTimeout(()=>d.remove(),6500)}}
// ---------- mesaje de rețea ----------
const _onMsg=onMsg;
onMsg=function(m){
 if(m.t=='emo'){floatEmo(m.e,m.name);sfx('emo');return}
 if(m.t=='stats'){X.top=m.top;if(X.menu=='stats')paintPop();return}
 if(m.t=='save'){try{const b=new Blob([JSON.stringify(m.data)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='via-salutis-'+(NET.code||'save')+'.json';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)}catch(e){}return}
 if(m.t=='note'){say(T(m.k));return}
 _onMsg(m);
 if(m.t=='lobby'){NET.xsave=m.save;NET.xspecs=m.specs||0;NET.xspec=!!m.spec;
  if(X.tut&&X.tut.pend&&NET.host&&!m.started){X.tut.pend=0;send({t:'bot',op:'set',n:1,l:'ease'});setTimeout(()=>send({t:'start'}),400)}
  sched()}};
const _chatIn=chatIn;chatIn=function(m){if(m.m&&m.m.n!=NET.me)sfx('chat');return _chatIn(m)};
// ---------- lobby: boți, salvare ----------
const _startView=startView;
startView=function(){let s=_startView();
 if(NET.on&&NET.code&&!NET.started){
  const bots=NET.lobby.filter(p=>p.bot),host=NET.host;let x='<div class="pl" style="margin-top:10px"><b>'+esc(T('bots'))+'</b>';
  if(host){x+='<p>'+esc(T('cnt'))+': <select id="xbn">'+[0,1,2,3,4].map(i=>`<option ${i==bots.length?'selected':''}>${i}</option>`).join('')+'</select> '+esc(T('lvl'))+': <select id="xbl">'+['ease','med','exp'].map(l=>`<option value="${l}" ${(bots[0]&&bots[0].level==l)?'selected':''}>${esc(T(l))}</option>`).join('')+'</select> <button onclick="xSetBots()">'+esc(T('apply'))+'</button></p>';
   bots.forEach(b=>{x+=`<p>${esc(b.name)} <select onchange="send({t:'bot',op:'lvl',id:'${b.id}',l:this.value})">`+['ease','med','exp'].map(l=>`<option value="${l}" ${b.level==l?'selected':''}>${esc(T(l))}</option>`).join('')+`</select> <button onclick="send({t:'bot',op:'del',id:'${b.id}'})">✕ ${esc(T('rm'))}</button></p>`})}
  x+='</div>';
  if(host){x+='<div class="pl" style="margin-top:8px"><b>'+esc(T('saveL'))+'</b><p>'+esc(T('loadL'))+' <input type="file" accept=".json,application/json" onchange="xLoad(this)"></p>';
   if(NET.xsave)x+='<p>'+esc(T('saveI',{s:NET.xsave.seats.map(q=>(q.bot?'🤖 ':'')+q.name).join(', '),n:NET.xsave.humans}))+'</p>';x+='</div>'}
  else if(NET.xsave)x+='<div class="pl"><p>'+esc(T('saveI',{s:NET.xsave.seats.map(q=>(q.bot?'🤖 ':'')+q.name).join(', '),n:NET.xsave.humans}))+'</p></div>';
  s+=x}
 else if(!NET.on&&!NET.busy)s+='<p style="margin-top:14px"><button onclick="xTut()">'+esc(T('tut'))+'</button></p>';
 return s};
window.xSetBots=()=>{const n=+document.getElementById('xbn').value,l=document.getElementById('xbl').value;send({t:'bot',op:'set',n,l})};
window.xLoad=inp=>{const f=inp.files[0];if(!f||f.size>400000)return;const r=new FileReader();r.onload=()=>{try{send({t:'load',data:JSON.parse(r.result)})}catch(e){say(T('loadbad'))}};r.readAsText(f)};
window.xTut=()=>{X.tut={pend:1,step:0,base:null};const i=document.getElementById('nick');if(i&&!i.value.trim())i.value=T('you');createRoom()};
// ---------- desen: diferențe, sunete, jurnal, tutorial ----------
function sum(p){return p.v[0]+p.v[1]+p.v[2]}
function snap(){return{nb:Object.keys(S.b).length,pos:S.p.map(p=>p.q).join('|'),h:S.p.map(p=>p.h.length),v:S.p.map(p=>p.v.slice()),rv:!!S.rv,w:S.w,lk:S.last?S.last.k:0,x:S.x.length,tn:S.tn||0,t:S.t}}
function pre(){if(!S||!S.p||!S.b){X.prev=null;return}
 const c=snap(),p=X.prev;X.prev=c;if(!p||(S.p.length!=p.h.length))return;
 const IC=['♥','✝','⚓'];let did=0;
 if(c.nb>p.nb){sfx('place');did=1;const m=document.getElementById('map');if(m){m.classList.remove('xflash');void m.offsetWidth;m.classList.add('xflash')}}
 else if(c.pos!=p.pos){sfx('move');did=1}
 if(c.h.some((n,i)=>n>p.h[i])&&!did)sfx('draw');
 if(c.lk>p.lk){sfx('play');showCard(S.last)}else if(c.rv&&!p.rv)sfx('play');
 let up=0,dn=0;c.v.forEach((v,i)=>{v.forEach((n,j)=>{const d=n-p.v[i][j];if(d){floatVirt(j,d,i);if(d>0)up=1;else dn=1}})});
 if(up)sfx('gain');else if(dn)sfx('loss');
 if(c.w&&!p.w){sfx('win');confetti();recStat()}
 X.newH=NET.on&&NET.me>=0&&c.h[NET.me]>p.h[NET.me]?p.h[NET.me]:null}
function recStat(){if(!(NET.on&&NET.me>=0))return;try{const L=JSON.parse(LS('via_stats')||'{"g":0,"w":0,"gb":0,"wb":0}'),bot=NET.lobby.some(p=>p.bot),won=S.p[NET.me].n===S.w;L.g++;if(won)L.w++;if(bot){L.gb++;if(won)L.wb++}LS('via_stats',JSON.stringify(L))}catch(e){}}
function steps(){const T0=X.tut;if(!T0||!S||!S.p)return;const me=NET.me;if(me<0)return;
 if(!T0.base)T0.base={nb:Object.keys(S.b).length,x:S.x.length,hand:S.p[me].h.length,tn:S.tn||0};const b=T0.base;let st=T0.step||0;
 const adv=()=>{const nb=Object.keys(S.b).length,tn=S.tn||0;
  if(st==0&&(nb>b.nb||tn>b.tn))st=1;if(st==1&&(S.p[me].h.length>b.hand||tn>b.tn))st=2;if(st==2&&(S.x.length>b.x||tn>b.tn))st=3;if(st==3&&tn>=b.tn+1)st=4;if(st==4&&tn>=b.tn+3)st=5;T0.step=st};adv();return st}
function post(){
 // jurnal
 if(false){const d=h('details');d.id='xlog';if(X.logOpen)d.open=true;d.ontoggle=()=>{X.logOpen=d.open};d.appendChild(h('summary',null,'📜 '+T('log')));const b=h('div');S.lg.slice(-25).forEach(m=>b.appendChild(h('p',null,m)));d.appendChild(b);app.appendChild(d);b.scrollTop=b.scrollHeight}
 // mână: carte nouă
 if(X.newH!=null){document.querySelectorAll('#fan .fc').forEach((e,i)=>{if(i>=X.newH)e.classList.add('newc')});X.newH=null}
 // tutorial
 let co=document.getElementById('xcoach');const st=X.tut&&S?steps():null;
 if(X.tut&&st!=null&&!X.tut.closed){if(!co){co=h('div');co.id='xcoach'}if((innerWidth<=700||innerHeight<=500)){co.classList.add('inl');if(co.parentNode!==app)app.insertBefore(co,app.firstChild)}else if(!co.parentNode)document.body.appendChild(co);const key='t'+(st+1);if(co.dataset.k!=key){co.dataset.k=key;co.textContent='';co.appendChild(h('div',null,'🎓 '+T(key)));const c=h('button',null,st==5?T('done'):T('close'));c.onclick=()=>{X.tut.closed=1;co.remove()};co.appendChild(c)}
  const hl=sel=>document.querySelectorAll(sel).forEach(e=>e.classList.add('xhl'));
  if(st==1)hl('button[onclick^="act(\'draw\'"]');if(st==2){hl('#fan .fc');hl('button[onclick^="act(\'play\'"]')}if(st==3)hl('button[onclick^="act(\'end\'"]')}
 else if(co&&(!X.tut||X.tut.closed||!S)){co.remove()}
 {const sp_=app.querySelector('.pl > img[width="170"]');if(sp_&&sp_.parentNode)sp_.parentNode.classList.add('xsel');const dp=app.querySelector('.pl.dp');if(dp&&!X.hadDp&&(innerWidth<=700||innerHeight<=500))(NET.on&&NET.me==S.t)&&window.scrollTo({top:0,behavior:'smooth'});X.hadDp=!!dp}
 // deconectați / spectator
 let off=document.getElementById('xoff'),offl=NET.on&&NET.started?NET.lobby.filter(p=>!p.bot&&p.on===false):[];
 if(offl.length){if(!off){off=h('div');off.id='xoff';document.body.appendChild(off)}off.textContent='⚠ '+offl.map(p=>p.name).join(', ')+' · '+T('off')}else if(off)off.remove();
 let sp=document.getElementById('xspec');if(NET.on&&NET.started&&NET.me<0){if(!sp){sp=h('div');sp.id='xspec';document.body.appendChild(sp)}sp.textContent=T('spec')+(NET.xspecs?' · '+T('specs',{n:NET.xspecs}):'')}else if(sp)sp.remove();
 bSave.style.display=NET.on&&NET.host&&NET.started?'inline-block':'none';
 {const fn=document.getElementById('fan');document.documentElement.style.setProperty('--fanh',(fn?fn.offsetHeight:0)+'px')}
 if(X.menu=='stats'&&false)paintPop()}
const _draw=draw;
draw=function(){try{pre()}catch(e){console.error(e)}_draw();try{post()}catch(e){console.error(e)}};
musSet;draw();
})();
