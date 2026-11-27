(function(root){'use strict';function fresh(){return {seen:[],interviews:[],pins:[],deduced:[],hints:0,mistakes:0,notes:"",solved:false,score:0};}
function samePair(a,b){return Array.isArray(a)&&a.length===2&&a[0]!==a[1]&&b.length===2&&a.every(x=>b.includes(x));}
function checkDeduction(c,p,i,choice,pair){const d=c.d[i];return !!d&&choice===d[2]&&samePair(pair,d[3])&&pair.every(x=>p.seen.includes(x));}
function ready(c,p){return c.d.every((_,i)=>p.deduced.includes(i))&&c.people.every((_,i)=>p.interviews.includes(i));}
function checkVerdict(c,p,who,reason,pair){return ready(c,p)&&who===c.v[0]&&reason===c.v[2]&&samePair(pair,c.v[3])&&pair.every(x=>p.seen.includes(x));}
function score(c,p){return Math.max(20,100-p.mistakes*5-p.hints*8);}
function unlocked(progress,i){return i===0||!!progress[i]||!!progress[i-1]?.solved;}
function rank(progress){const n=Object.values(progress).filter(p=>p.solved).length;return n===12?"CHIEF INSPECTOR":n>=9?"LEAD DETECTIVE":n>=6?"SENIOR DETECTIVE":n>=3?"DETECTIVE":n>=1?"JUNIOR INVESTIGATOR":"RECRUIT";}const api={fresh,samePair,checkDeduction,ready,checkVerdict,score,unlocked,rank};if(typeof module==='object'&&module.exports)module.exports=api;else root.Bureau=api;})(globalThis);