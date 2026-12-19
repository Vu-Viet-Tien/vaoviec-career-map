global.window={};const fs=require('fs');const W='D:/3. Dạy học/VAOVIEC/VÀO VIỆC/vaoviec-career-map/dist/workspace/';
for(const f of process.argv.slice(2)){const C=new Function(fs.readFileSync(W+f+'-assets/case.js','utf8')+';return CASE')();
console.log('=====',f,C.id,C.role,'| deadline',C.deadline,'| mgr',C.manager,'/',C.managerShort,'| minutes',C.minutes);
console.log('brief:',C.brief.from,'|',C.brief.subject,'|',C.brief.body.join(' / '));
for(const s of C.sources){console.log(' src',s.id,'|',s.title,'|',s.meta);if(s.rows)console.log('   ',JSON.stringify(s.head),JSON.stringify(s.rows));if(s.facts)console.log('   ',s.facts.join(' || '));if(s.quotes)console.log('   ',s.quotes.map(q=>q.name+'('+q.role+')').join('; '));}
console.log('pillars:',C.pillars.map(p=>p.id+(p.trap?'*':'')+': '+p.label+' ['+(p.meta||'')+']').join(' || '));
console.log('postCh:',JSON.stringify(C.postChannels),'| planCh:',JSON.stringify(C.planChannels),'| kpis:',JSON.stringify(C.kpis));
console.log('ui.write:',JSON.stringify(C.ui.write),'\nui.pick:',JSON.stringify(C.ui.pick));
console.log('handoff:',JSON.stringify(C.handoff),'\nevent:',JSON.stringify(C.ui.event||C.event));}
