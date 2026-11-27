const assert=require('node:assert/strict');const {predict,parseBirthday,ageOn}=require('./engine.js');let count=0;
for(const now of [new Date('2026-11-27T03:00:00Z'),new Date('2024-02-29T23:59:59Z'),new Date('2099-12-31T23:59:59Z')]){for(let age=1;age<120;age++){const b=(now.getUTCFullYear()-age)+'-01-01';for(let i=0;i<100;i++){const p=predict(b,now);assert(p.age===age&&p.deathAge>age&&p.deathAge<=120&&p.date>now&&ageOn(parseBirthday(b),p.date)===p.deathAge);count++;}assert.equal(predict(b,now,()=>0).deathAge,age+1);assert.equal(predict(b,now,()=>0.999999999).deathAge,120);}}
assert.equal(ageOn(parseBirthday('2008-11-28'),new Date('2026-11-27T23:59:59Z')),17);
assert.equal(ageOn(parseBirthday('2008-02-29'),new Date('2026-02-28T00:00:00Z')),18);
for(const b of ['2026-02-30','2027-01-01','2026-11-27','1900-01-01',''])assert.throws(()=>predict(b,new Date('2026-11-27T03:00:00Z')));
console.log(count+' randomized scenarios passed, plus birthday boundary checks.');