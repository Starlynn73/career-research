import { readFileSync, writeFileSync } from 'node:fs';
const jobs=JSON.parse(readFileSync(new URL('./roles.json',import.meta.url),'utf8'));
const escape=value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;");
if(new Set(jobs.map(j=>j.id)).size!==jobs.length)throw Error('Duplicate role ID');
const reviewed='December 2, 2026';
function card(j){
const e=escape;
return `<article class="role-card" id="role-${e(j.id)}" data-id="${e(j.id)}" data-type="${e(j.type)}" data-track="${e(j.track)}" data-verification="${e(j.verification)}" data-search="${e(Object.values(j).flat().join(' ').toLowerCase())}">
<div class="card-top"><span class="pill ${j.track==='Cybersecurity'?'cyber':''}">${e(j.track)}</span><button class="save" type="button" data-save="${e(j.id)}" aria-label="Save ${e(j.company)} ${e(j.title)}" aria-pressed="false" hidden>Save</button></div>
<p class="company">${e(j.company)}</p><h4>${e(j.title)}</h4><p class="role-location">${e(j.location)} / ${e(j.arrangement)}</p>
<p class="status ${j.verification==='indexed'?'indexed':''}">${e(j.status)}</p>
<dl class="quick-facts"><div><dt>Timing</dt><dd>${e(j.timing)}</dd></div><div><dt>Published pay</dt><dd>${e(j.pay)}</dd></div></dl>
<p class="fit-note"><strong>Research assessment:</strong> ${e(j.fit)}</p>
<details><summary>Responsibilities, qualifications & eligibility</summary><dl><dt>What the work includes</dt><dd><ul>${j.tasks.map(t=>`<li>${e(t)}</li>`).join('')}</ul></dd><dt>Required qualifications</dt><dd>${e(j.required)}</dd><dt>Preferred qualifications</dt><dd>${e(j.preferred)}</dd><dt>Eligibility & practical conditions</dt><dd>${e(j.eligibility)}</dd><dt>Coding expectations / interpretation of the work</dt><dd>${e(j.coding)}</dd><dt>Application deadline</dt><dd>${e(j.deadline)}</dd><dt>Source check</dt><dd>${e(j.evidence)}</dd></dl></details>
<div class="card-bottom"><a href="${e(j.url)}" target="_blank" rel="noopener noreferrer">Read employer posting<span class="sr-only"> for ${e(j.company)} (opens in a new tab)</span></a><a href="#source-${e(j.source)}">Source ${e(j.source)}</a><span class="review-date">Reviewed ${reviewed}</span></div></article>`;
}
let html=readFileSync(new URL('./index.html',import.meta.url),'utf8');
function replaceBlock(name,content){
const pattern=new RegExp('<!-- '+name+':start -->[\\s\\S]*?<!-- '+name+':end -->');
if(!pattern.test(html))throw Error('Missing content block '+name);
html=html.replace(pattern,'<!-- '+name+':start -->\n'+content+'\n<!-- '+name+':end -->');
}
replaceBlock('internships',jobs.filter(j=>j.type==='intern').map(card).join('\n'));
replaceBlock('fulltime',jobs.filter(j=>j.type==='full').map(card).join('\n'));
replaceBlock('sources',jobs.map(j=>`<tr id="source-${escape(j.source)}"><th scope="row">${escape(j.source)}</th><td><a href="${escape(j.url)}" target="_blank" rel="noopener noreferrer">${escape(j.company)} / ${escape(j.title)}<span class="sr-only"> (opens in a new tab)</span></a></td><td>${escape(j.support)}</td><td>${j.verification==='readable'?'Readable employer page':'Employer-indexed; direct access unavailable'}<br>Reviewed ${reviewed}</td></tr>`).join('\n'));
writeFileSync(new URL('./index.html',import.meta.url),html,'utf8');
console.log('Built '+jobs.length+' static role cards and source rows.');

