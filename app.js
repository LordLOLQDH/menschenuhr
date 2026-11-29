// WORLD PULSE — demographic estimates, not an actual live census.
const BASE=8300000000, BIRTHS_PER_SEC=4.3, DEATHS_PER_SEC=2.0, NET=BIRTHS_PER_SEC-DEATHS_PER_SEC;
const start=Date.now(),todayStart=new Date();todayStart.setHours(0,0,0,0);
const countries=[
{name:"Indien",flag:"🇮🇳",pop:1476600000,annual:.0087,region:"Asien"},
{name:"China",flag:"🇨🇳",pop:1412900000,annual:-.0022,region:"Asien"},
{name:"USA",flag:"🇺🇸",pop:349000000,annual:.0051,region:"Nordamerika"},
{name:"Indonesien",flag:"🇮🇩",pop:287890000,annual:.0076,region:"Asien"},
{name:"Pakistan",flag:"🇵🇰",pop:259300000,annual:.016,region:"Asien"},
{name:"Nigeria",flag:"🇳🇬",pop:242430000,annual:.0206,region:"Afrika"},
{name:"Brasilien",flag:"🇧🇷",pop:213560000,annual:.0035,region:"Südamerika"},
{name:"Bangladesch",flag:"🇧🇩",pop:177820000,annual:.0121,region:"Asien"},
{name:"Russland",flag:"🇷🇺",pop:143390000,annual:-.0042,region:"Europa/Asien"},
{name:"Äthiopien",flag:"🇪🇹",pop:138900000,annual:.0253,region:"Afrika"},
{name:"Mexiko",flag:"🇲🇽",pop:132000000,annual:.009,region:"Nordamerika"},
{name:"Japan",flag:"🇯🇵",pop:122700000,annual:-.005,region:"Asien"},
{name:"Philippinen",flag:"🇵🇭",pop:117000000,annual:.013,region:"Asien"},
{name:"Ägypten",flag:"🇪🇬",pop:116000000,annual:.016,region:"Afrika"},
{name:"DR Kongo",flag:"🇨🇩",pop:113000000,annual:.032,region:"Afrika"},
{name:"Vietnam",flag:"🇻🇳",pop:102000000,annual:.006,region:"Asien"},
{name:"Iran",flag:"🇮🇷",pop:92000000,annual:.006,region:"Asien"},
{name:"Türkei",flag:"🇹🇷",pop:88000000,annual:.005,region:"Europa/Asien"},
{name:"Deutschland",flag:"🇩🇪",pop:84000000,annual:-.002,region:"Europa"},
{name:"Thailand",flag:"🇹🇭",pop:72000000,annual:-.001,region:"Asien"}
];
const $=id=>document.getElementById(id);
const fmt=n=>Math.round(n).toLocaleString("de-DE");
function popNow(){return BASE+NET*((Date.now()-start)/1000)}
function todaySec(){return (Date.now()-todayStart.getTime())/1000}
function renderClock(){const s=todaySec();$("population").textContent=fmt(popNow());$("births").textContent="+"+fmt(s*BIRTHS_PER_SEC);$("deaths").textContent="−"+fmt(s*DEATHS_PER_SEC);$("net").textContent="+"+fmt(s*NET);$("since").textContent="+"+fmt(((Date.now()-start)/1000)*NET)}
renderClock();setInterval(renderClock,250);
const list=$("countryList"),search=$("countrySearch");
function renderCountries(filter=""){list.innerHTML="";countries.filter(c=>c.name.toLowerCase().includes(filter.toLowerCase())).forEach(c=>{const btn=document.createElement("button");btn.className="country-item";btn.innerHTML='<span class="flag">'+c.flag+'</span><span class="cname">'+c.name+'</span><span class="cvalue">'+short(c.pop)+'</span>';btn.onclick=()=>showCountry(c,btn);list.append(btn)})}
function short(n){return n>=1e9?(n/1e9).toFixed(2).replace(".",",")+" Mrd.":(n/1e6).toFixed(1).replace(".",",")+" Mio."}
function showCountry(c,btn){document.querySelectorAll(".country-item").forEach(x=>x.classList.remove("selected"));btn?.classList.add("selected");$("countryDetail").innerHTML='<div class="detail-name">'+c.flag+' '+c.name+'</div><div class="detail-pop">'+fmt(c.pop)+'</div><div class="detail-sub">Population estimate · '+c.region+' · Annual trend: '+(c.annual>=0?"+":"")+(c.annual*100).toFixed(2).replace(".",",")+'%</div><div class="detail-sub" style="margin-top:12px">Roughly '+short(c.pop)+' people</div>'}
renderCountries();search.addEventListener("input",()=>renderCountries(search.value));
$("randomCountry").onclick=()=>{const c=countries[Math.floor(Math.random()*countries.length)];search.value="";renderCountries();const btn=[...document.querySelectorAll(".country-item")].find(b=>b.textContent.includes(c.name));showCountry(c,btn);btn?.scrollIntoView({behavior:"smooth",block:"nearest"})};
const historical=[[1800,1000000000],[1850,1260000000],[1900,1650000000],[1927,2000000000],[1950,2530000000],[1960,3030000000],[1970,3700000000],[1980,4450000000],[1990,5320000000],[2000,6140000000],[2010,6950000000],[2020,7790000000],[2022,8000000000],[2026,8300000000],[2030,8500000000],[2050,9700000000],[2075,10300000000],[2100,10400000000]];
function populationAtYear(y){let i=0;while(i<historical.length-1&&historical[i+1][0]<y)i++;let [y0,p0]=historical[i],[y1,p1]=historical[Math.min(i+1,historical.length-1)];if(y<y0){[y0,p0]=historical[0];[y1,p1]=historical[1]}const t=(y-y0)/(y1-y0);return p0+(p1-p0)*t}
function updateYear(y){y=+y;$("yearLabel").textContent=y;$("yearPop").textContent=short(populationAtYear(y));$("yearCaption").textContent=y>2026?"Projektion · modellierte Entwicklung":"Historische Schätzung · Weltbevölkerung";$("yearSlider").value=y}
$("yearSlider").oninput=e=>updateYear(e.target.value);
$("milestones").innerHTML=[[1800,"1 Mrd."],[1927,"2 Mrd."],[1960,"3 Mrd."],[1974,"4 Mrd."],[1987,"5 Mrd."],[1999,"6 Mrd."],[2011,"7 Mrd."],[2022,"8 Mrd."],[2058,"10 Mrd."]].map(([y,p])=>'<button class="milestone" data-year="'+y+'">'+y+' · '+p+'</button>').join("");
document.querySelectorAll(".milestone").forEach(b=>b.onclick=()=>updateYear(b.dataset.year));updateYear(2026);
// Rank uses a rough estimate of cumulative births; total ever-born model interpolated through anchor points.
const ever=[[1800,1000000000],[1900,2000000000],[1950,25000000000],[1970,45000000000],[1990,70000000000],[2000,85000000000],[2010,97000000000],[2020,109000000000],[2026,117000000000]];
function bornByYear(y){let i=0;while(i<ever.length-1&&ever[i+1][0]<y)i++;let [a,pa]=ever[i],[b,pb]=ever[Math.min(i+1,ever.length-1)];if(y<a){[a,pa]=ever[0];[b,pb]=ever[1]}return pa+(pb-pa)*(y-a)/(b-a)}
function ordinal(n){let s=String(n);return s+"."; }
$("calcRank").onclick=()=>{const val=$("birthDate").value;if(!val){$("rankResult").innerHTML='<div class="rank-placeholder">Bitte ein Geburtsdatum auswählen.</div>';return}const d=new Date(val+"T12:00:00"),y=d.getFullYear()+(d.getMonth()+d.getDate()/31)/12;const rank=bornByYear(y);$("rankResult").innerHTML='<div class="rank-number">≈ '+fmt(rank)+'</div><div class="rank-meta">Geschätzter Geburtsindex · Jahr '+d.getFullYear()+'<br>Rund '+fmt(rank-1)+' Menschen könnten vor dir geboren worden sein. Das ist eine demografische Schätzung, keine exakte Namensliste.</div>'}
function loadIndex(num){if(!Number.isFinite(num)||num<1){$("personCard").innerHTML="Bitte gib eine gültige Nummer ab 1 ein.";return}let year=1800;for(let i=1;i<ever.length;i++){if(num<=ever[i][1]){const [y0,p0]=ever[i-1],[y1,p1]=ever[i];year=y0+(num-p0)/(p1-p0)*(y1-y0);break}year=2026+(num-ever.at(-1)[1])/NET/31557600}const humanYear=Math.floor(year);const era=humanYear<1900?"Historische Epoche":humanYear<1950?"Industriezeitalter":humanYear<2000?"20. Jahrhundert":humanYear<=2026?"Gegenwart":"Zukunfts-Szenario";$("personCard").innerHTML='<div class="person-box"><h3>PERSON INDEX / '+fmt(num)+'</h3><div class="person-big">#'+fmt(num)+'</div><b>Geschätztes Geburtsjahr: '+humanYear+'</b><p class="detail-sub">Zeitfenster: '+era+'</p><p class="detail-sub">Indexnummern sind ein spielerisches Modell der Reihenfolge aller jemals geborenen Menschen. Die Zuordnung zu Jahr und Nummer ist sehr grob und keine reale Identitätssuche.</p></div>'}
$("loadPerson").onclick=()=>loadIndex(Number($("personNumber").value));
$("personNumber").addEventListener("keydown",e=>{if(e.key==="Enter")loadIndex(Number(e.target.value))});
$("randomPerson").onclick=()=>{const n=Math.floor(Math.random()*117000000000)+1;$("personNumber").value=n;loadIndex(n)};
document.querySelectorAll("[data-jump]").forEach(b=>b.onclick=()=>document.getElementById(b.dataset.jump).scrollIntoView({behavior:"smooth"}));
// Simulation controls
function simulation(){const b=+$("birthRate").value,d=+$("deathRate").value,y=+$("years").value; $("birthRateLabel").textContent=b.toFixed(1);$("deathRateLabel").textContent=d.toFixed(1);$("yearsLabel").textContent=y+" Jahre";$("simYears").textContent=y;const net=b-d;const result=BASE+net*y*31557600;$("simPop").textContent=fmt(result);const diff=result-BASE;$("simDelta").textContent=(diff>=0?"+":"−")+fmt(Math.abs(diff))+" Menschen im Modell"}
["birthRate","deathRate","years"].forEach(id=>$(id).oninput=simulation);$("resetSim").onclick=()=>{$("birthRate").value=4.3;$("deathRate").value=2;$("years").value=25;simulation()};simulation();