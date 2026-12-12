const starter = {
  name: 'Tata Motors', meta: 'Automobiles · NSE: TATAMOTORS · Tata Group', marketCap: '₹ 2.76T', result: 'Q2 FY25', resultNote: 'Reported 8 Nov 2024',
  news: [
    {time:'Today', tags:['COMPANY','EARNINGS'], title:'Tata Motors: investor focus remains on JLR mix, domestic CV demand and deleveraging', summary:'The market is tracking premium-model demand, India volume trends and the cadence of free-cash-flow conversion.', source:'Company / market coverage', score:'HIGH'},
    {time:'1 day ago', tags:['INDUSTRY','EV'], title:'India’s electric-vehicle ecosystem continues to draw supplier and infrastructure investment', summary:'Battery localisation, charging access and pricing remain the key variables for mass-market adoption.', source:'Industry coverage', score:'MED'},
    {time:'2 days ago', tags:['PEOPLE'], title:'Leadership commentary highlights disciplined capital allocation across automotive businesses', summary:'Management communication remains centred on profitable growth, product renewal and reducing complexity.', source:'Company communication', score:'MED'},
    {time:'4 days ago', tags:['SUPPLY CHAIN'], title:'Automotive supply chains adjust to input-cost and logistics volatility', summary:'Component availability, commodity prices and FX are important watchpoints for OEM margins.', source:'Sector monitoring', score:'MED'}
  ],
  consolidated: {cards:[['Revenue','₹ 1,01,450 cr','+5.5%'],['EBITDA','₹ 13,700 cr','+8.1%'],['PAT','₹ 3,450 cr','+11.2%'],['Net auto debt','₹ 15,800 cr','−24.0%']], rows:[['Revenue from operations','1,01,450','1,00,450','4,37,900','+26.6%'],['EBITDA','13,700','12,680','58,300','+40.8%'],['Profit after tax','3,450','3,200','31,800','+101.2%'],['EPS (₹)','9.4','8.7','87.5','+100.0%']]},
  standalone: {cards:[['Revenue','₹ 18,900 cr','+3.2%'],['EBITDA','₹ 1,540 cr','+6.0%'],['PAT','₹ 840 cr','+9.1%'],['Net debt','₹ 8,100 cr','−15.0%']], rows:[['Revenue from operations','18,900','18,120','73,500','+13.2%'],['EBITDA','1,540','1,452','5,870','+28.0%'],['Profit after tax','840','770','3,100','+75.0%'],['EPS (₹)','2.3','2.1','8.5','+73.5%']]},
  chain:[
    ['01 / INPUTS','Sourcing & technology','Steel, aluminium, electronics, batteries, semiconductors and engineering services.','Global component suppliers','Battery & cell ecosystem','Technology partners'],
    ['02 / MAKE','Design, manufacture & assemble','Vehicle engineering, stamping, powertrain and final assembly across India and global JLR plants.','Manufacturing facilities','Tier 1 suppliers','Shared platforms'],
    ['03 / ROUTE TO MARKET','Distribution & service','Dealer networks, fleet relationships, financing partners and authorised service outlets.','Dealers & distributors','Fleet channels','After-sales network'],
    ['04 / END MARKET','Customers & owners','Retail passenger buyers, premium/luxury customers, commercial fleets, government and institutional purchasers.','Consumer retail','Enterprise / fleet','Public sector']
  ],
  benchmark:[['Tata Motors','₹ 2.76T','+13%','13.3%','Multi-platform','Constructive'],['Mahindra & Mahindra','₹ 3.51T','+18%','16.1%','Born electric','Constructive'],['Maruti Suzuki','₹ 3.88T','+10%','12.2%','Hybrid / EV','Watch'],['Hyundai Motor India','₹ 1.46T','+7%','13.0%','EV localisation','Watch']],
  people:[['Natarajan Chandrasekaran','Chairman, Tata Motors'],['P. B. Balaji','Group CFO, Tata Motors'],['Girish Wagh','Executive Director, Tata Motors'],['Adrian Mardell','Chief Executive Officer, JLR']]
};

const $ = s => document.querySelector(s);
let entity = 'consolidated';

function renderNews(items) {
  const list = $('#newsList'); list.innerHTML = '';
  items.forEach(item => {
    const node = $('#newsTemplate').content.cloneNode(true);
    node.querySelector('.news-time').textContent = item.time;
    node.querySelector('.news-tags').innerHTML = item.tags.map(t=>`<span>${escapeHTML(t)}</span>`).join('');
    const link = node.querySelector('.news-title'); link.textContent = item.title; link.href = item.url || '#';
    node.querySelector('.news-summary').textContent = item.summary;
    node.querySelector('.news-source').textContent = item.source;
    node.querySelector('.news-score').textContent = item.score;
    list.appendChild(node);
  });
}
function renderFinancials() {
  const d = starter[entity];
  $('#financialCards').innerHTML = d.cards.map(c=>`<div class="metric-card"><small>${c[0]}</small><strong>${c[1]}</strong><span class="${c[2].startsWith('−')?'down':''}">${c[2]}</span></div>`).join('');
  $('#financialTable').innerHTML = d.rows.map(r=>`<tr>${r.map((v,i)=>`<td class="${i===4?(v.startsWith('+')?'up':'down'):''}">${v}</td>`).join('')}</tr>`).join('');
}
function renderStatic(){
  renderNews(starter.news); renderFinancials();
  $('#valueChain').innerHTML = starter.chain.map(c=>`<article class="chain-card"><div class="chain-step">${c[0]}</div><h3>${c[1]}</h3><p>${c[2]}</p><ul>${c.slice(3).map(x=>`<li>${x}</li>`).join('')}</ul></article>`).join('');
  $('#benchmarkTable').innerHTML = starter.benchmark.map((r,i)=>`<tr><td>${r[0]}${i===0?' <span class="data-tag">FOCUS</span>':''}</td><td>${r[1]}</td><td class="up">${r[2]}</td><td>${r[3]}</td><td>${r[4]}</td><td><span class="signal ${r[5]==='Constructive'?'good':'watch'}">${r[5]}</span></td></tr>`).join('');
  $('#managementGrid').innerHTML = `<article class="panel people-list">${starter.people.map((p,i)=>`<div class="person"><div class="person-avatar">${p[0].split(' ').map(x=>x[0]).slice(0,2).join('')}</div><div><strong>${p[0]}</strong><span>${p[1]}</span></div></div>`).join('')}</article><article class="panel management-news"><h3>Material signals</h3><a href="#news">Executive commentary is being monitored across results, investor presentations and media appearances</a><p>Signals are promoted here when they affect strategy, succession, governance or capital allocation.</p><a href="#news">No material leadership appointment or departure is flagged in this starter workspace</a><p>Live refresh will replace this with current, source-linked coverage.</p></article>`;
}
function escapeHTML(v){return String(v).replace(/[&<>'"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]));}
function setCompany(name) {
  const cleaned = name.trim() || 'Tata Motors';
  $('#companyName').textContent = cleaned;
  $('#companyInput').value = cleaned;
  $('#companyMeta').textContent = cleaned === 'Tata Motors' ? starter.meta : 'Open-web research workspace · Company profile pending verification';
  $('#readout').innerHTML = `<p><b>Research started:</b> Signal has prepared an open-web brief for ${escapeHTML(cleaned)}.</p><p><b>What to validate:</b> latest results, primary filings, official announcements and sector comparables.</p><p><b>Live source scan:</b> use Refresh sources to pull recent open-web coverage.</p>`;
  $('#newsStatus').textContent = `Starter research view for ${cleaned}. Refresh sources searches GDELT’s global open-news index.`;
}
async function refreshNews() {
  const name = $('#companyName').textContent;
  const btn = $('#refreshBtn'); btn.textContent = '↻ Searching…'; btn.disabled = true;
  $('#newsStatus').textContent = 'Scanning GDELT open-news coverage…';
  try {
    const url = `https://api.gdeltproject.org/api/v2/doc/doc?query=${encodeURIComponent('"'+name+'"')}&mode=artlist&format=json&maxrecords=12&format=json`;
    const response = await fetch(url, {headers:{Accept:'application/json'}});
    if (!response.ok) throw new Error('Source unavailable');
    const data = await response.json();
    const articles = (data.articles || []).map(a => ({time: relativeDate(a.seendate), tags:[guessTag(a.title)], title:a.title, summary:a.domain ? `Open-web coverage indexed from ${a.domain}.` : 'Open-web coverage.', source:a.domain || 'GDELT', score:'LIVE', url:a.url}));
    if (!articles.length) throw new Error('No articles');
    renderNews(articles); $('#newsStatus').textContent = `Live: ${articles.length} recent items from GDELT’s open-news index. Click a headline to view its original source.`;
  } catch(e) { $('#newsStatus').textContent = 'Live source could not be reached from this browser. Starter coverage remains available; run the app through a web host with internet access and try again.'; }
  finally { btn.textContent = '↻ Refresh sources'; btn.disabled = false; }
}
function relativeDate(date){if(!date)return 'Recent';const raw=String(date);const y=raw.slice(0,4),m=raw.slice(4,6)-1,d=raw.slice(6,8),h=raw.slice(8,10)||0;const hours=(Date.now()-new Date(y,m,d,h).getTime())/36e5;return hours<24?`${Math.max(1,Math.round(hours))}h ago`:`${Math.round(hours/24)}d ago`;}
function guessTag(t){const x=t.toLowerCase();return x.includes('earn')||x.includes('profit')?'EARNINGS':x.includes('chief')||x.includes('ceo')?'PEOPLE':x.includes('electric')||x.includes('ev')?'EV':'COMPANY';}

$('#searchForm').addEventListener('submit',e=>{e.preventDefault();setCompany($('#companyInput').value);});
$('#refreshBtn').addEventListener('click',refreshNews);
document.querySelectorAll('.entity').forEach(btn=>btn.addEventListener('click',()=>{entity=btn.dataset.entity;document.querySelectorAll('.entity').forEach(b=>b.classList.toggle('active',b===btn));renderFinancials();}));
document.querySelectorAll('.pill').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.pill').forEach(b=>b.classList.toggle('active',b===btn));}));
$('#exportBtn').addEventListener('click',()=>window.print());
renderStatic();
