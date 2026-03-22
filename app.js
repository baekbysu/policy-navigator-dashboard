async function loadCards(){
  const res = await fetch('./data/cards.json');
  if(!res.ok) throw new Error('failed to load cards.json');
  return await res.json();
}

function uniq(arr){return [...new Set(arr)];}

function cardKey(c){return `${c.date}#${c.rank}`;}

function renderForeign(c){
  const el = document.getElementById('foreign');
  el.innerHTML = `
    <div class="item">
      <div><b>${escapeHtml(c.foreign.title || '')}</b></div>
      <div class="meta">source: ${escapeHtml(c.foreign.source||'')} | kind: ${escapeHtml(c.foreign.kind||'')} | importance: ${escapeHtml(String(c.foreign.importance??''))}</div>
      <div class="snip"><a href="${c.foreign.url}" target="_blank" rel="noreferrer">${c.foreign.url}</a></div>
    </div>`;
}

function renderPress(c){
  const el = document.getElementById('press');
  el.innerHTML = '';
  (c.press||[]).forEach(p=>{
    const div = document.createElement('div');
    div.className='item';
    div.innerHTML = `
      <div><b>(${p.rank}) ${escapeHtml(p.title||'')}</b></div>
      <div class="meta">${escapeHtml(p.date||'')}</div>
      <div class="snip">└ 근거: ${escapeHtml(p.snippet||'')}</div>`;
    el.appendChild(div);
  });
}

function renderDepts(c){
  const el = document.getElementById('depts');
  el.innerHTML = '';
  (c.depts||[]).forEach(d=>{
    const div = document.createElement('div');
    div.className='item';
    div.innerHTML = `<div><b>${escapeHtml(d.dept)}</b> <span class="meta">(점수 ${escapeHtml(String(d.score))})</span></div><div class="meta">키워드: ${escapeHtml(d.evidence_tokens||'')}</div>`;
    el.appendChild(div);
  });
}

function renderChecklist(c){
  const el = document.getElementById('checklist');
  el.innerHTML = '';
  (c.checklist||[]).forEach(x=>{
    const li=document.createElement('li');
    li.textContent=x;
    el.appendChild(li);
  });
}

function renderRaw(c){
  document.getElementById('raw').textContent = c.raw || '';
}

function escapeHtml(s){
  return (s||'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
}

function asText(c){
  return c.raw || '';
}

(async function main(){
  const cards = await loadCards();
  const byKey = new Map(cards.map(c=>[cardKey(c), c]));

  const dates = uniq(cards.map(c=>c.date)).sort();
  const dateSel = document.getElementById('date');
  dates.forEach(d=>{
    const o=document.createElement('option');
    o.value=d; o.textContent=d;
    dateSel.appendChild(o);
  });
  dateSel.value = dates[dates.length-1] || '';

  const rankSel = document.getElementById('rank');

  function show(){
    const key = `${dateSel.value}#${rankSel.value}`;
    const c = byKey.get(key);
    if(!c){
      document.getElementById('raw').textContent = '해당 카드가 없습니다.';
      return;
    }
    renderForeign(c);
    renderPress(c);
    renderDepts(c);
    renderChecklist(c);
    renderRaw(c);
  }

  dateSel.addEventListener('change', show);
  rankSel.addEventListener('change', show);
  document.getElementById('copy').addEventListener('click', async ()=>{
    const key = `${dateSel.value}#${rankSel.value}`;
    const c = byKey.get(key);
    if(!c) return;
    await navigator.clipboard.writeText(asText(c));
    alert('복사했습니다');
  });

  show();
})();
