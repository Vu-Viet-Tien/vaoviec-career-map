// Kịch bản kiểm thử một trang mô phỏng có skin. Dán toàn bộ đoạn dưới vào javascript_tool (browser pane)
// SAU KHI đã reset trạng thái (xem SKILL.md). Trả về chuỗi JSON các bước.
await (async () => {
const w=ms=>new Promise(r=>setTimeout(r,ms)); const R=[]; const q=s=>document.querySelector(s); const tab=()=>JSON.parse(localStorage.getItem(CASE.ui.storageKey)).tab; const inp=(el,v)=>{el.value=v; el.dispatchEvent(new Event('input',{bubbles:true}))}; const nx=async()=>{q('#app [data-do="next"]').click(); await w(220)};
R.push(['skin', document.body.className.split(' ').pop(), q('#app').children.length]);
q('#app [data-do="tab"][data-id="data"]').click(); await w(200); await nx(); R.push(['dataErr', !!q('#app .eb-error'), document.querySelectorAll('#app .is-invalid').length, tab()]);
for (const s of CASE.sources) { q('#app [data-do="src"][data-id="'+s.id+'"]').click(); await w(120); }
await nx(); R.push(['evp', tab()]); await nx(); R.push(['evpErr', document.querySelectorAll('#app .is-invalid').length]);
for (const p of CASE.pillars.slice(0,3)) { q('input[data-bind="pillar"][data-id="'+p.id+'"]').click(); await w(120); inp(q('textarea[data-bind="evidence"][data-id="'+p.id+'"]'), 'Số liệu đối chiếu cụ thể: 1.800 so với 1.600, chênh 200'); }
await nx(); R.push(['post', tab()]); await nx(); R.push(['postErr', document.querySelectorAll('#app .is-invalid').length]);
inp(q('[data-bind="post-channel"]'), CASE.postChannels[0][0]); await w(150); inp(q('[data-bind="post-title"]'), 'Tiêu đề thử nghiệm đủ dài cho bài'); inp(q('[data-bind="post-body"]'), 'Nội dung thử '.repeat(16));
await nx(); R.push(['plan', tab()]); await nx(); R.push(['planErr', document.querySelectorAll('#app .is-invalid').length]);
for (const c of CASE.planChannels.slice(0,2)) { q('input[data-bind="plan-channel"][value="'+c[0]+'"]').click(); await w(120); }
for (const c of CASE.kpis.slice(0,2)) { q('input[data-bind="plan-kpi"][value="'+c[0]+'"]').click(); await w(120); }
await nx(); R.push(['handoff', tab(), !!q('form[data-form="handoff"] #eb-rec'), !!q('#eb-ev')]);
const st=JSON.parse(localStorage.getItem(CASE.ui.storageKey)); R.push(['state', Object.values(st.pillars).filter(p=>p.on).length, st.post.channel, st.plan.channels.length, st.plan.kpis.length]);
return JSON.stringify(R);
})()
