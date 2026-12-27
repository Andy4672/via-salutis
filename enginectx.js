'use strict';
const fs=require('fs'),path=require('path'),vm=require('vm');
const LANGS=['ro','en','fr','it','sw'],ENGINES={};
LANGS.forEach(l=>ENGINES[l]=fs.readFileSync(path.join(__dirname,l=='ro'?'engine.js':'engine_'+l+'.js'),'utf8'));
const BOTSRC=fs.readFileSync(path.join(__dirname,'bot.js'),'utf8');
function newEngine(lang){
  const noop=()=>{},el=()=>new Proxy(function(){},{get:(t,k)=>k=='innerHTML'||k=='value'||k=='textContent'?'':el(),set:()=>true,apply:()=>el()});
  const ctx={console,Math,JSON,Date,setTimeout,clearTimeout,setInterval:noop,requestAnimationFrame:noop,
    document:{getElementById:el,querySelector:()=>null,querySelectorAll:()=>[],addEventListener:noop,body:el(),documentElement:el(),createElement:el},
    localStorage:{getItem:()=>null,setItem:noop,removeItem:noop},location:{hash:''},navigator:{},innerWidth:1200,
    atob:s=>Buffer.from(s,'base64').toString('binary'),btoa:s=>Buffer.from(s,'binary').toString('base64'),crypto:{getRandomValues:a=>require('crypto').randomFillSync(a)}};
  ctx.window=ctx;ctx.app=ctx.document.getElementById('app');vm.createContext(ctx);vm.runInContext(ENGINES[lang]||ENGINES.ro,ctx,{filename:'engine.js'});vm.runInContext(BOTSRC,ctx,{filename:'bot.js'});return ctx}
module.exports={newEngine,LANGS,vm};
