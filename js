// 1. Theme toggle
const themeBtn=document.getElementById('themeBtn');
themeBtn.addEventListener('click',()=>{document.body.classList.toggle('light');
themeBtn.textContent=document.body.classList.contains('light')?'Dark mode':'Light mode';});

// 2. Random ocean fact (home)
const factBtn=document.getElementById('factBtn');
if(factBtn){const facts=['Over 80% of the ocean is unexplored.','The Pacific Ocean is larger than all land combined.','Octopuses have three hearts.','Coral reefs support about 25% of marine species.','The Mariana Trench is deeper than Everest is tall.'];
factBtn.addEventListener('click',()=>{document.getElementById('fact').textContent=facts[Math.floor(Math.random()*facts.length)];});}

// 3. Species search + filter (DOM manipulation)
const search=document.getElementById('search');
if(search){const filter=document.getElementById('filter');
function apply(){const q=search.value.toLowerCase(),c=filter.value;let n=0;
document.querySelectorAll('#spTable tbody tr').forEach(r=>{
const show=r.textContent.toLowerCase().includes(q)&&(c==='all'||r.cells[1].textContent===c);
r.style.display=show?'':'none';if(show)n++;});
document.getElementById('count').textContent=n+' species shown';}
search.addEventListener('input',apply);filter.addEventListener('change',apply);apply();
// XML load + well-formed check (works with and without a server)
const XML_BACKUP=`<?xml version="1.0" encoding="UTF-8"?>
<oceanLife>
  <species id="1"><name>Blue Whale</name><category>Mammal</category><habitat>Open ocean</habitat><status>Endangered</status></species>
  <species id="2"><name>Clownfish</name><category>Fish</category><habitat>Coral reef</habitat><status>Least Concern</status></species>
  <species id="3"><name>Green Sea Turtle</name><category>Reptile</category><habitat>Tropical seas</habitat><status>Endangered</status></species>
  <species id="4"><name>Manta Ray</name><category>Fish</category><habitat>Warm open water</habitat><status>Vulnerable</status></species>
  <species id="5"><name>Giant Octopus</name><category>Invertebrate</category><habitat>Rocky seabed</habitat><status>Least Concern</status></species>
  <species id="6"><name>Bottlenose Dolphin</name><category>Mammal</category><habitat>Coastal waters</habitat><status>Least Concern</status></species>
</oceanLife>
`;
document.getElementById('xmlBtn').addEventListener('click',()=>{
const msg=document.getElementById('xmlMsg');
function render(t,src){
const doc=new DOMParser().parseFromString(t,'application/xml');
if(doc.querySelector('parsererror')){msg.textContent='XML is NOT well-formed.';msg.className='err';return;}
const body=document.querySelector('#spTable tbody');body.innerHTML='';
doc.querySelectorAll('species').forEach(s=>{const tr=body.insertRow();
['name','category','habitat','status'].forEach(k=>tr.insertCell().textContent=s.querySelector(k).textContent);});
msg.className='ok';msg.textContent='XML is well-formed. Loaded '+doc.querySelectorAll('species').length+' species ('+src+').';apply();}
fetch('data/species.xml').then(r=>r.text()).then(t=>render(t,'from species.xml'))
.catch(()=>render(XML_BACKUP,'built-in copy of species.xml, because the browser blocks file access without a server'));});}

// 4. Ecosystem tabs
const tc=document.getElementById('tabContent');
if(tc){const d={reef:['Coral Reef','Warm, shallow and colourful. Home to fish, turtles and sharks. Threats: bleaching and pollution.'],
deep:['Deep Sea','Dark and cold with high pressure. Anglerfish and giant squid live here.'],
kelp:['Kelp Forest','Tall brown algae forests in cool coastal water that shelter otters and sea urchins.'],
open:['Open Ocean','Vast open water with whales, tuna and plankton, the base of the food chain.']};
function show(k){tc.innerHTML='<h2></h2><p></p>';tc.querySelector('h2').textContent=d[k][0];tc.querySelector('p').textContent=d[k][1];
document.querySelectorAll('.tabs button').forEach(b=>b.classList.toggle('on',b.dataset.tab===k));}
document.querySelectorAll('.tabs button').forEach(b=>b.addEventListener('click',()=>show(b.dataset.tab)));show('reef');}

// 5. Gallery lightbox
const lb=document.getElementById('lightbox');
if(lb){const open=t=>{document.getElementById('lbIcon').textContent=t.firstChild.textContent;
document.getElementById('lbTitle').textContent=t.dataset.t;document.getElementById('lbText').textContent=t.dataset.d;
document.getElementById('lbBox').style.background=t.style.background;lb.classList.add('show');};
document.querySelectorAll('.tile').forEach(t=>{t.addEventListener('click',()=>open(t));t.addEventListener('keydown',e=>{if(e.key==='Enter')open(t);});});
document.getElementById('lbClose').addEventListener('click',()=>lb.classList.remove('show'));
lb.addEventListener('click',e=>{if(e.target===lb)lb.classList.remove('show');});}

// 6. Quiz
const quiz=document.getElementById('quiz');
if(quiz){quiz.addEventListener('submit',e=>{e.preventDefault();const ans={q1:'b',q2:'a',q3:'a'};let s=0;
for(const k in ans){const v=quiz.querySelector('input[name='+k+']:checked');if(v&&v.value===ans[k])s++;}
document.getElementById('score').textContent='Your score: '+s+' / 3';});}

// 7. Form validation
const pledge=document.getElementById('pledge');
if(pledge){pledge.addEventListener('submit',e=>{e.preventDefault();let ok=true;
const set=(id,m)=>{document.getElementById(id).textContent=m;if(m)ok=false;};
const name=document.getElementById('name').value.trim(),email=document.getElementById('email').value.trim(),
age=Number(document.getElementById('age').value),msg=document.getElementById('msg').value.trim();
set('eName',/^[A-Za-z ]{3,}$/.test(name)?'':'Enter a name with at least 3 letters.');
set('eEmail',/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)?'':'Enter a valid email address.');
set('eAge',age>=5&&age<=100?'':'Age must be between 5 and 100.');
set('eMsg',msg.length>=10?'':'Write at least 10 characters.');
if(ok){const li=document.createElement('li');li.textContent=name+': '+msg;document.getElementById('pledges').appendChild(li);
document.getElementById('done').textContent='Thank you, '+name+'! Pledge added.';pledge.reset();}
else document.getElementById('done').textContent='';});}
