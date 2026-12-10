/* National Water Data Atlas: shared data and renderers. Each block runs only on the page that holds its element. */
{
const $=s=>document.querySelector(s);
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pos={AK:[0,0],ME:[11,0],VT:[10,1],NH:[11,1],WA:[1,2],ID:[2,2],MT:[3,2],ND:[4,2],MN:[5,2],IL:[6,2],WI:[7,2],MI:[8,2],NY:[9,2],RI:[10,2],MA:[11,2],OR:[1,3],NV:[2,3],WY:[3,3],SD:[4,3],IA:[5,3],IN:[6,3],OH:[7,3],PA:[8,3],NJ:[9,3],CT:[10,3],CA:[1,4],UT:[2,4],CO:[3,4],NE:[4,4],MO:[5,4],KY:[6,4],WV:[7,4],VA:[8,4],MD:[9,4],DE:[10,4],AZ:[2,5],NM:[3,5],KS:[4,5],AR:[5,5],TN:[6,5],NC:[7,5],SC:[8,5],DC:[9,5],OK:[4,6],LA:[5,6],MS:[6,6],AL:[7,6],GA:[8,6],HI:[0,7],TX:[4,7],FL:[9,7]};
const names={AK:'Alaska',AZ:'Arizona',CA:'California',CO:'Colorado',ID:'Idaho',KS:'Kansas',MT:'Montana',NE:'Nebraska',NV:'Nevada',NM:'New Mexico',ND:'North Dakota',OK:'Oklahoma',OR:'Oregon',SD:'South Dakota',TX:'Texas',UT:'Utah',WA:'Washington',WY:'Wyoming',NC:'North Carolina'};
const wade=['AK','AZ','CA','CO','ID','KS','MT','NE','NV','NM','ND','OK','OR','SD','TX','UT','WA','WY'];
const D={};
const add=(st,k,note)=>{D[st]=D[st]||{law:0,iow:0,wade:0,notes:[]};D[st][k]=1;if(note)D[st].notes.push(note)};
add('CA','law','AB 1755, the Open and Transparent Water Data Act (2016): the first state law to require integrated water data on one platform, federated across DWR, the State Water Board and Fish and Wildlife.');
add('NM','law','Water Data Act (2019, NMSA 72-4B), the second state law. 2024 work: digitizing paper records and publishing agency water data through web APIs.');
add('OR','law','The most recent state to adopt policy on water data, per River Network\'s state policy tracker.');
['CA','NM','NC','TX'].forEach(s=>add(s,'iow','Agencies running Internet of Water collaborative projects as of 2022.'));
add('TX','iow','Texas Water Data Hub: IoW wrote its data management best practices and an interoperability plan. Water Data for Texas has run since 2012.');
add('CA','iow','Uses tribal government and community science data to track harmful algal blooms.');
add('CA','law','Farm water quality: a CDFA-led Regulatory Alignment Study with CalEPA and the State Water Board (final June 2026) recommends Agricultural Water Quality Progress Dashboards built on the Water Boards data system. See Plate VII, California Farm Data.');
wade.forEach(s=>add(s,'wade','Western States Water Council member. Shared rights, allocation and use data through WaDE (2011 onward); WaDE and WestDAAT are now being archived.'));
const R=[[0.8,'Reservoir redesign, gages 1 of 50 inputs'],[1.4,'Flood forecasting, gage share'],[4,'Median of 21 studies'],[40,'Reservoir redesign, full credit']];
if($('#grid')){
let layer='all',sel='CA';
const score=s=>D[s]?D[s].law+D[s].iow+D[s].wade:0;
const scales={all:'<i style="background:var(--t0)"></i>0 <i style="background:var(--t1)"></i>1 <i style="background:var(--t2)"></i>2 <i style="background:var(--t3)"></i>3 layers present',law:'<i style="background:var(--mag)"></i>Statewide water data law or policy',iow:'<i style="background:var(--mag)"></i>Internet of Water collaborative project',wade:'<i style="background:var(--mag)"></i>Member of the 18-state western rights data exchange'};
const counts=()=>({law:Object.values(D).filter(d=>d.law).length,iow:Object.values(D).filter(d=>d.iow).length,wade:Object.values(D).filter(d=>d.wade).length});
function drawMap(){
  $('#grid').innerHTML=Object.entries(pos).map(([s,[c,r]])=>{
    const cls=layer==='all'?'l'+score(s):(D[s]&&D[s][layer]?'on':'off');
    return `<button class="st ${cls}${s===sel?' sel':''}" style="grid-column:${c+1};grid-row:${r+1}" data-s="${s}" aria-label="${s}, ${score(s)} of 3 layers">${s}</button>`}).join('');
  const k=counts();
  $('#scale').innerHTML=scales[layer]+(layer==='all'?'':` &middot; ${k[layer]} states`);
  const d=D[sel];
  $('#detail').innerHTML=`<h3>${esc(names[sel]||sel)}</h3>`+(d?`<p class="note" style="margin-bottom:6px">${['law','iow','wade'].filter(x=>d[x]).map(x=>({law:'Water data law',iow:'IoW project',wade:'Western exchange'})[x]).join(' &middot; ')}</p><ul>${d.notes.map(n=>`<li>${esc(n)}</li>`).join('')}</ul>`:'<p class="note">No public record found for this atlas. Add one below if you know of a hub, law or project.</p>');
}
$('#grid').addEventListener('click',e=>{const b=e.target.closest('.st');if(b){sel=b.dataset.s;drawMap();document.querySelector(`.st[data-s="${sel}"]`).focus()}});
$('#layers').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;layer=b.dataset.k;document.querySelectorAll('#layers button').forEach(x=>x.setAttribute('aria-pressed',x===b));drawMap()});
$('#apply').addEventListener('click',()=>{$('#paste').value.split('\n').forEach(l=>{const[st,k,...n]=l.split(',');const S=(st||'').trim().toUpperCase(),K=(k||'').trim();if(pos[S]&&['law','iow','wade'].includes(K))add(S,K,n.join(',').trim())});drawMap()});
drawMap();

}
if($('#agtl')){
const AG=[
 ['2013','Nitrogen Tracking and Reporting Task Force recommends that coalitions report growers\' nitrogen data to Regional Boards in aggregate','CDFA, with the Water Boards'],
 ['2018','Eastern San Joaquin order (WQ 2018-0002) sets precedential nitrogen reporting for irrigated lands','State Water Board'],
 ['Nov 2022','Regulatory Alignment Study begins, with Crowe LLP as contractor','CDFA, CalEPA, Water Boards'],
 ['2023','Order WQ 2023-0081 requires per-field nitrogen applied (A) and removed (R) reporting to Regional Boards','State Water Board'],
 ['May 2024','Concept paper and public workshops','CDFA, CalEPA'],
 ['Sep 2025','Draft final report with 18 recommendations; public comment closes in October','CDFA, Crowe'],
 ['Aug 2025','Central Coast INMP data exported from GeoTracker for the Second Agricultural Expert Panel','State Water Board'],
 ['Nov 2025','NRDC urges CDFA to improve ILRP data reporting and share data with the Water Boards','Stakeholders'],
 ['Jun 4, 2026','Final recommendations released; standards unchanged; drew on 29 written submissions and 40+ staff interviews','CDFA, CalEPA, State Water Board'],
 ['Jun 12, 2026','Second Agricultural Expert Panel final report on whether ILRP nitrogen data show reductions','Expert panel for the State Water Board']];
AG.sort((a,b)=>({'2013':1,'2018':2,'Nov 2022':3,'2023':4,'May 2024':5,'Aug 2025':6,'Sep 2025':7,'Nov 2025':8,'Jun 4, 2026':9,'Jun 12, 2026':10})[a[0]]-({'2013':1,'2018':2,'Nov 2022':3,'2023':4,'May 2024':5,'Aug 2025':6,'Sep 2025':7,'Nov 2025':8,'Jun 4, 2026':9,'Jun 12, 2026':10})[b[0]]);
$('#agtl').innerHTML=AG.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td><td class="note">${r[2]}</td></tr>`).join('');

}
if($('#pr')){
const P=[
 ['Water data are essential for efficient, equitable, sustainable, and resilient water planning, management, and stewardship.','Public spending on water monitoring and data, by level of government; share of Federal Priority Streamgages operating'],
 ['Modern data infrastructure increases the usefulness of water data and enables its broadest possible application.','Share of public water data reachable through APIs and persistent identifiers; time to answer a cross-agency question'],
 ['Data equity is necessary for water equity; modern data infrastructure should be implemented and governed so that data are usable by and for overburdened communities.','Monitoring coverage and data tools in overburdened and tribal communities; tribal data agreements written on tribal terms'],
 ['All water data produced for the public good should, by default, be findable, accessible, interoperable, and reusable (FAIR) for public use or authorized users.','Share of monitoring sites with Geoconnex identifiers, tied to a common hydrography'],
 ['Security and privacy risks associated with sharing data can be mitigated using mechanisms for tiered access for authorized users.','Sensitive datasets shared through tiered access rather than withheld or released only by records request'],
 ['Commonly accepted data, metadata, and exchange standards should be adopted by water data producers to promote interoperability, efficiency, sharing, equity, and secondary uses of data.','Records reachable through standard services such as WQX and OGC APIs; reports submitted once and reused across agencies'],
 ['Control and responsibility over data are best maintained by data producers.','Share of hub data served live from producers\' own systems rather than copied'],
 ['Data producers are responsible for sharing data of known quality and documenting essential metadata; data users are responsible for determining whether data are appropriate for specific purposes and uses.','Share of published datasets with complete metadata and quality codes'],
 ['Federated, distributed systems of interoperable public water data generally provide scalability and flexibility to meet the diverse needs of data producers and users.','State, tribal and regional hubs linked to the network; states with water data laws or policies']];
$('#pr').innerHTML=P.map((p,i)=>`<div class="pr"><h3>Principle ${i+1}</h3><p>${p[0]}</p><p class="m">Measure: ${p[1]}</p></div>`).join('');
const DEF=[
 ['Accessible','Full data sets are available to the public or authorized users for download in machine-readable, non-proprietary formats.'],
 ['Authorized users','The group of users that are allowed to access a given dataset. The default group of authorized users for public water data is the general public. In certain cases, such as datasets that include personally identifiable information or that represent serious security risks, this group may be limited by data producers to users with specific data use agreements or security clearances.'],
 ['Data hubs','Structured sources of standardized water data aggregated by theme or geography.'],
 ['Data producers','Entities that collect data for a specific purpose and have authority over what and how data are produced, including organizations that manage citizen science and crowd-sourced data (e.g., a wastewater treatment plant that produces data about surface water conditions, a state agency that holds water rights data, a non-governmental organization (NGO) that collects water data samples, a private company that takes meter readings).'],
 ['Data standards','Guidelines regarding how data about a particular topic is (1) structured, defining what data elements should be present; (2) populated, defining the kind and quality of information represented; (3) encoded in machine-readable formats; and (4) made interoperable for data exchange.'],
 ['Data users','Primary and secondary entities that use water data to create information and value. Primary users are the producers who use the data they collect to meet a specific mission (e.g., a state environmental quality agency that regulates discharges of pollutants, a reservoir operator that regulates the flow of water through a dam). Secondary users create value by combining multiple types of data, typically from multiple organizations (e.g., a conservation organization building stream restoration maps from data held by a utility, state, and reservoir operator; a private company assessing, modeling, and visualizing the environmental impacts of real estate development).'],
 ['Findable','Data and metadata published on the web in compliance with data-on-the-web best practices, ideally tied to a common hydrography.'],
 ['Interoperable','Data bulk download formats and application programming interfaces (APIs) that follow community standard patterns; metadata are included with data and of sufficient quality for users to make judgments as to what purposes the data is fit for use; and data content references including publicly available definitions, controlled vocabularies, and data standards appropriate to the data’s subject matter.'],
 ['Metadata','Metadata is information about data that assists potential data users in the discovery, access, and use of the data. It can describe the identity, subject matter, and producer of the data to aid in data discovery. It can describe the location, license, and point of contact for the data to assist in data administration and access. It can describe the structure, format, and any applicable data standards to assist in the use and manipulation of the data.'],
 ['Modern data infrastructure','An integrated system of 21st-century information technologies, which includes common standards, formats, and tools designed to make water data easy to find, access, and share online. This system is connected by a network of people and organizations serving as water data producers, users, and hubs.'],
 ['Overburdened community','Minority, low-income, tribal, or indigenous populations or geographic locations in the United States that potentially experience disproportionate environmental harms and risks. This disproportionality can be as a result of greater vulnerability to environmental hazards, lack of opportunity for public participation, or other factors. Increased vulnerability may be attributable to an accumulation of negative or lack of positive environmental, health, economic, or social conditions within these populations or places. The term describes situations where multiple factors, including both environmental and socio-economic stressors, may act cumulatively to affect health and the environment and contribute to persistent environmental health disparities.'],
 ['Water data produced for the public good','Refers to water data collected for any public mission or purpose, including for regulatory compliance, either made available to the public or limited to authorized users.'],
 ['Reusable','Data that is published and identified with version records and made available to the public or authorized users so that workflows can be reproduced.']];
$('#defs').innerHTML=DEF.map(d=>`<dt>${d[0]}</dt><dd>${d[1]}</dd>`).join('');

}
if($('#net')){
const N=[
 ['Duke University, Nicholas Institute','Original Internet of Water project; coalition co-lead; wrote the principles and the value-of-data review','v','Co-lead'],
 ['Lincoln Institute, Center for Geospatial Solutions','Coalition co-lead; geospatial and technical capacity','v','Co-lead'],
 ['U.S. Geological Survey','Geoconnex and NLDI collaboration; national streamgage network; co-runs the Water Quality Portal','v','Federal partner'],
 ['U.S. EPA','Runs the §10361 water data-sharing pilot; co-runs the Water Quality Portal; tribal CWA §106 data guidance','v','Federal partner'],
 ['Western States Water Council','WaDE water rights exchange for 18 states since 2011, now being archived','p','Regional partner'],
 ['Water Data Collaborative','Community science hub of the coalition','v','Member'],
 ['CUAHSI','Major research data hub in the network','v','Hub'],
 ['State agencies in CA, NM, NC and TX','Collaborative hub projects as of 2022','v','State partners'],
 ['Tribal nations','Monitoring under CWA §106; data feed state systems such as California\'s algal bloom tracking','g','Gap: few formal links']];
$('#net').innerHTML=N.map(r=>`<tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td><span class="tag ${r[2]}">${r[3]}</span></td></tr>`).join('');

}
if($('#met')){
const M=[
 ['States with a statewide water data law or policy','9','3 (CA 2016, NM 2019, OR)','15','River Network; NM Legislature'],
 ['States with hubs linked to the IoW network','9','4 with projects (2022)','25','IoW Coalition'],
 ['Monitoring sites with persistent IDs (Geoconnex)','4','Hundreds of thousands (2025)','All federal and state sites','IoW Geoconnex Explorer'],
 ['Water quality records in one standard portal','6','430M+ from 400+ orgs, 2.7M+ sites','Tribal and community share reported','EPA; USGS'],
 ['Federal Priority Streamgages operating','1','3,470 of 4,760 (73%, FY2020)','100%','CRS R45695'],
 ['Federal share of USGS cooperative match','1','Under 30% (up to 50% allowed)','50%','USGS streamgage coalition letters'],
 ['Federal data-sharing pilot funding','2','$15M/yr authorized, FY22 to FY26','Reauthorized and appropriated','42 U.S.C. §10361'],
 ['Western cross-state rights data service','9','WaDE archived, no successor','Maintained successor for 18 states','WSWC'],
 ['California farm water quality data reported once and shared across agencies','5, 6','Fragmented across GeoTracker, CIWQS, CEDEN and CDFA programs','Progress Dashboards live statewide; no duplicate reports','CDFA Regulatory Alignment Study (2026)'],
 ['Water security headline indicators computed by watershed (scarcity, quality status, cost recovery)','1, 2, 9','None; inputs scattered across agencies','Scarcity index piloted in one basin, with share of inputs measured, modeled or missing','EEA model; proposed'],
 ['Tribal data agreements under CARE','3, CARE','No national count','Baseline by 2027, then grow','Proposed'],
 ['Time to answer a cross-agency water question','2','No national count','Halve it from the 2027 baseline','Proposed']];
$('#met').innerHTML=M.map(r=>`<tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td class="note">${r[4]}</td></tr>`).join('');

}
if($('#bcr')){
const s=$('#bcr');
const drawB=()=>{const W=s.clientWidth,H=s.clientHeight,l=24,r=24,lo=Math.log10(.5),hi=Math.log10(60);const x=v=>l+(Math.log10(v)-lo)/(hi-lo)*(W-l-r);const y0=H-40;const narrow=W<520;
  const ticks=[0.5,1,2,5,10,20,50].filter((t,i)=>!narrow||i%2===0);
  let h=ticks.map(t=>`<line x1="${x(t)}" x2="${x(t)}" y1="20" y2="${y0}" stroke="var(--rule)"/><text x="${x(t)}" y="${y0+22}" text-anchor="middle" font-size="14" fill="var(--mute)">${t}:1</text>`).join('');
  h+=`<line x1="${x(1)}" x2="${x(1)}" y1="20" y2="${y0}" stroke="var(--ink)" stroke-dasharray="4 4"/>`;
  R.forEach(([v,t],i)=>{const yy=40+i*((y0-70)/3);const right=x(v)<W/2;h+=`<line x1="${x(1)}" x2="${x(v)}" y1="${yy}" y2="${yy}" stroke="${v===4?'var(--mag)':'var(--t2)'}" stroke-width="3"/><circle cx="${x(v)}" cy="${yy}" r="8" fill="${v===4?'var(--mag)':'var(--t2)'}"/><text x="${x(v)+(right?14:-14)}" y="${yy-12}" text-anchor="${right?'start':'end'}" font-size="14" font-weight="800" fill="var(--ink)">${v}:1</text><text x="${x(v)+(right?14:-14)}" y="${yy+18}" text-anchor="${right?'start':'end'}" font-size="13" fill="var(--mute)">${narrow?t.split(',')[0]:t}</text>`});
  s.innerHTML=h};
const roB=new ResizeObserver(drawB);roB.observe(s);

}
if($('#who')){
const S={
 'Tribal nations':{put:['Staff and IT for monitoring and WQX reporting under CWA §106','Time negotiating data agreements','Risk of losing control once data leave tribal systems'],get:['Data that serve tribal priorities, not only federal ones','Monitoring counted in state and federal decisions, as in California\'s algal bloom tracking','Stronger evidence for water rights, settlements and funding requests'],ev:'EPA §106 guidance funds Indigenous Knowledge collection and says shared data do not dictate how a tribe manages its own. Policy research finds federally held tribal drinking water data meet federal needs rather than tribal ones.',cond:'Tiered access and CARE-based agreements in place before federation; tribal-controlled hubs funded directly.'},
 'Federal agencies':{put:['Backbone services: NWIS, Water Quality Portal, Geoconnex','Streamgage network, about $114M a year to operate in the USGS flood study','Cooperative match and pilot grants'],get:['Flood forecasts worth about $766M a year (2002 NWS estimate)','Less duplicate collection across agencies','National assessments without one-off data pulls'],ev:'USGS weighed flood-related benefits of gage data against the network\'s annual cost. The NWS valued long-range forecasting at $766M a year, $523M of it in hydropower, irrigation and other uses.',cond:'Stable appropriations and standards that states and tribes can adopt cheaply.'},
 'State and local government':{put:['Digitizing paper records, as New Mexico is doing','Platform, metadata and data stewards','Local match for USGS gages'],get:['Faster answers for drought, groundwater and permitting','One platform across departments, as AB 1755 required','Leverage for federal pilot grants'],ev:'California (2016) and New Mexico (2019) wrote integrated water data into law; Texas runs a water data hub with IoW support.',cond:'A named lead agency, a legal mandate or MOU, and multi-year staff funding.'},
 'The public and communities':{put:['A share of taxes and rates','Community science volunteers\' time'],get:['Earlier flood warnings','Drinking water and recreation alerts such as algal blooms','The ability to check agencies\' claims'],ev:'The Water Data Collaborative brings community science into the network; California uses community data for algal bloom tracking.',cond:'Plain-language tools and data in the places people already look.'},
 'Decision makers':{put:['Political exposure when data are public','Time to set governance and standards'],get:['Shared facts that shorten disputes','Accountability for spending, tracked against targets','Faster time to decision in drought and flood'],ev:'Congress made the IoW principles the guide for federal data sharing (2021, reaffirmed 2024). Time to answer has no national baseline yet.',cond:'A yearly scorecard of the measures in this atlas, reported in public.'},
 'Private sector':{put:['Reporting and metering costs','Concern over proprietary or security-sensitive data'],get:['Reservoir and hydropower optimization','Better risk pricing for insurers and lenders','Lower cost to find and clean data for engineering and agriculture'],ev:'Of the NWS\'s $766M a year in forecast benefits, $523M went to hydropower, irrigation and other water uses. SNOTEL sensors cost $25k to $35k plus $3k a year to run.',cond:'Tiered access for sensitive data, and stable, standard APIs that firms can build on.'},
 'Growers and ag coalitions':{put:['Annual nitrogen applied and removed by field, INMPs and enrollment through GeoTracker','Coalition fees and staff to aggregate and submit','Similar data sent again to food safety and other programs'],get:['Fewer duplicate reports if the Regulatory Alignment recommendations are carried out','Aggregate dashboards that show progress without exposing farm records','Clearer evidence when orders are revisited'],ev:'The CDFA-led study found fragmented, non-standard reporting across GeoTracker, CIWQS and CEDEN and issued 18 recommendations in June 2026. ILRP covers 29,000+ operations on 6M+ acres.',cond:'Field-level records stay restricted, the pilot is funded, and a report sent to one agency counts for the others.'},
 'Researchers and NGOs':{put:['Effort to publish metadata and use standards'],get:['430M+ water quality records from 2.7M+ sites in one portal','Less time cleaning data and more time on analysis'],ev:'The Water Quality Portal is the largest standardized water quality data set in the U.S. (USGS).',cond:'Credit and citation for data contributors, and persistent identifiers.'}};
const keys=Object.keys(S);let who=keys[0];
const drawW=()=>{$('#who').innerHTML=keys.map(k=>`<button class="btn" aria-pressed="${k===who}" data-k="${k}">${k}</button>`).join('');const c=S[who];
  $('#card').innerHTML=`<h3>${who}</h3><div><h4>What they put in</h4><ul>${c.put.map(x=>`<li>${x}</li>`).join('')}</ul></div><div><h4>What they get back</h4><ul>${c.get.map(x=>`<li>${x}</li>`).join('')}</ul></div><div><h4>Evidence</h4><p style="font-size:15px;margin:0">${c.ev}</p></div><div><h4>Condition for the benefit to arrive</h4><p style="font-size:15px;margin:0">${c.cond}</p></div>`};
$('#who').addEventListener('click',e=>{const b=e.target.closest('button');if(b){who=b.dataset.k;drawW()}});
drawW();

}
if($('#f')){
$('#sc').innerHTML=R.map((r,i)=>`<option value="${i}"${i===2?' selected':''}>${r[0]}:1, ${r[1]}</option>`).join('');
const ids=['n','cap','om','plat','yrs','dr','sc'];const defs={};ids.forEach(i=>defs[i]=$('#'+i).value);
try{const sv=JSON.parse(localStorage.getItem('nwda-calc')||'{}');ids.forEach(i=>{if(sv[i]!=null)$('#'+i).value=sv[i]})}catch(e){}
const usd=v=>v>=1e9?'$'+(v/1e9).toFixed(2)+'B':v>=1e6?'$'+(v/1e6).toFixed(1)+'M':'$'+Math.round(v).toLocaleString();
let summary='';
const calc=()=>{const g=i=>Math.max(0,+$('#'+i).value||0);const n=g('n'),yrs=Math.max(1,g('yrs')),d=g('dr')/100;
  let pv=n*g('cap');for(let t=1;t<=yrs;t++)pv+=(n*g('om')+g('plat'))/((1+d)**t);
  const hi=+$('#sc').value;$('#pv').textContent=usd(pv);
  const mx=pv*R[3][0];
  $('#bars').innerHTML=R.map((r,i)=>`<div class="bar${i===hi?' hl':''}"><span>${r[0]}:1</span><div class="tr"><div class="fl" style="width:${Math.max(.5,pv*r[0]/mx*100)}%"></div></div><b>${usd(pv*r[0])}</b></div>`).join('');
  const net=pv*R[hi][0]-pv;
  summary=`${n} sites over ${yrs} years at ${g('dr')}%: present-value cost ${usd(pv)}. At ${R[hi][0]}:1 (${R[hi][1]}), implied benefits ${usd(pv*R[hi][0])}, net ${net<0?'-':''}${usd(Math.abs(net))}.`;
  $('#out').textContent=summary;
  try{const o={};ids.forEach(i=>o[i]=$('#'+i).value);localStorage.setItem('nwda-calc',JSON.stringify(o))}catch(e){}};
$('#f').addEventListener('input',calc);$('#f').addEventListener('submit',e=>e.preventDefault());
$('#reset').addEventListener('click',()=>{ids.forEach(i=>$('#'+i).value=defs[i]);calc()});
$('#copy').addEventListener('click',async e=>{try{await navigator.clipboard.writeText(summary);e.target.textContent='Copied'}catch(x){e.target.textContent='Copy blocked'}setTimeout(()=>e.target.textContent='Copy summary',1600)});
calc();

}
if($('#hm')){
const HM=[
 ['1. Data are essential','State','Watershed (HUC8)','Spending on monitoring per state; monitoring sites per watershed, to find areas with no coverage'],
 ['2. Modern infrastructure','Data type × state','Producer','Share of datasets with an API, live updates and persistent identifiers'],
 ['3. Data equity','Census tract, tribal lands','State','Coverage and usable tools in overburdened areas compared with everywhere else'],
 ['4. FAIR','Data type × state','Producer','Each dataset scored against the findable, accessible, interoperable and reusable definitions'],
 ['5. Tiered access','Data type','Producer','Whether sensitive types (private wells, grower records, infrastructure, personal or tribal cultural data) reach authorized users rather than being held back'],
 ['6. Standards','Data type','State','Whether a standard exists for the type, and whether producers use it'],
 ['7. Producer control','Producer','Hub','Whether hubs pull live from the producer\'s system or hold stale copies'],
 ['8. Quality and metadata','Dataset, then data type','Producer','Completeness of metadata and quality codes, largely checked automatically'],
 ['9. Federation','Region or basin','State','Hubs linked to the network, cross-state exchanges, identifiers that resolve across boundaries']];
$('#hm').innerHTML=HM.map(r=>`<tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td></tr>`).join('');
$('#rub').innerHTML=['Not online, or no public record found','Online, but as documents or files without metadata; or held back entirely','Machine-readable with metadata, but not in a shared standard or without persistent IDs','Shared standard or API, persistent identifiers, tied to a common hydrography, with tiered access where needed'].map(t=>`<li>${t}</li>`).join('');
const TY=['Surface water','Groundwater','Water quality','Water use','Rights and admin','Farm and discharge reports'];
const TYs=['Surface','Ground','Quality','Use','Rights','Farm'];
const CA=[[3,'Streamflow from USGS and state gages is served by APIs and registered in Geoconnex.'],[2,'Groundwater levels are published on the state open data portals with metadata; persistent site IDs are partial.'],[2,'Monitoring data flow through CEDEN and partly into the national Water Quality Portal, but not every program reports in WQX.'],[2,'Water use reports are published as datasets on the state portals, but not in a shared national standard.'],[2,'Water rights records are online; the western cross-state exchange (WaDE) that carried them is being archived.'],[1,'Grower nitrogen and plan reports sit in GeoTracker; field-level records are released only by Public Records Act request, and the Regulatory Alignment Study found no standard format.']];
const KEY='nwda-grid';
const fresh=()=>({rows:['CA','NM','OR','TX','NC'],sc:{CA:CA.map(c=>c[0])},notes:{CA:CA.map(c=>c[1])}});
let G=fresh();
try{const v=JSON.parse(localStorage.getItem(KEY)||'null');if(v&&v.rows)G=v}catch(e){}
let cur=null;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(G))}catch(e){}};
const avg=a=>{const v=a.filter(x=>x!=null);return v.length?(v.reduce((m,x)=>m+x,0)/v.length).toFixed(1):'–'};
const nm=st=>names[st]||st;
function drawG(){
  const narrow=$('#gt').clientWidth<640;
  let h=`<tr><th></th>${(narrow?TYs:TY).map(t=>`<th>${t}</th>`).join('')}<th>By state</th></tr>`;
  h+=G.rows.map(st=>{const sc=G.sc[st]||[];return `<tr><th class="rh">${esc(st)}</th>${TY.map((t,j)=>{const v=sc[j];return `<td><button data-st="${esc(st)}" data-j="${j}" class="${v==null?'':'s'+v}${cur&&cur[0]===st&&cur[1]===j?' cur':''}" aria-label="${esc(st)} ${t}: ${v==null?'not scored':v}">${v==null?'–':v}</button></td>`}).join('')}<td class="av">${avg(sc)}</td></tr>`}).join('');
  h+=`<tr><th class="rh">By type</th>${TY.map((t,j)=>`<td class="av">${avg(G.rows.map(st=>(G.sc[st]||[])[j]))}</td>`).join('')}<td></td></tr>`;
  $('#gt').innerHTML=h;
  if(cur){const[st,j]=cur;const v=(G.sc[st]||[])[j];const n=(G.notes[st]||[])[j];$('#gnote').innerHTML=`<b>${esc(nm(st))}, ${TY[j]}: ${v==null?'not scored':v}</b><br>${n?esc(n):'No note yet. Select again to set a score.'}`}
  else $('#gnote').textContent='Select a cell to read its note.';
  $('#addst').innerHTML=Object.keys(pos).filter(s=>!G.rows.includes(s)).sort().map(s=>`<option value="${s}">${s}</option>`).join('');
}
$('#gt').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const st=b.dataset.st,j=+b.dataset.j;
  if(cur&&cur[0]===st&&cur[1]===j){const a=G.sc[st]||(G.sc[st]=Array(6).fill(null));a[j]=a[j]==null?0:a[j]===3?null:a[j]+1;save()}
  cur=[st,j];drawG();const nb=document.querySelector(`#gt button[data-st="${st}"][data-j="${j}"]`);if(nb)nb.focus()});
$('#addbtn').addEventListener('click',()=>{const v=$('#addst').value;if(v&&!G.rows.includes(v)){G.rows.push(v);save();drawG()}});
$('#greset').addEventListener('click',()=>{G=fresh();cur=null;save();drawG()});
$('#gcopy').addEventListener('click',async e=>{const csv=['state,'+TY.join(',')].concat(G.rows.map(st=>st+','+TY.map((t,j)=>{const v=(G.sc[st]||[])[j];return v==null?'':v}).join(','))).join('\n');try{await navigator.clipboard.writeText(csv);e.target.textContent='Copied'}catch(x){e.target.textContent='Copy blocked'}setTimeout(()=>e.target.textContent='Copy CSV',1600)});
const roG=new ResizeObserver(()=>drawG());roG.observe($('#gt').parentElement);
drawG();

}
if($('#sec')){
const SEC=[
 ['WEI+','Supply and hydrology','Precipitation, evapotranspiration, runoff, soil moisture, groundwater recharge, flows across borders','USGS streamgages and national assessment models; NOAA climate data; NRCS snow data','Surface, Groundwater'],
 ['WEI+','Withdrawals','Public supply, irrigation, industrial self-supply, power plant cooling','USGS water use estimates, mostly modeled; state water use reports; utility billing','Water use'],
 ['WEI+','Return flows','Treated wastewater discharges; farm and industrial return flows','EPA discharge monitoring reports; little on farm return flows','Water use, Water quality'],
 ['WEI+','Legal entitlements','Water rights and allocations','State water rights systems; the western exchange (WaDE) is archived','Rights and admin'],
 ['WFD status','Biology','Invertebrates, fish, aquatic plants, algae','State bioassessment programs; EPA National Aquatic Resource Surveys; Water Quality Portal','Water quality'],
 ['WFD status','Chemistry and pollutants','Oxygen, temperature, salinity, nitrogen, phosphorus, priority substances such as PFAS, metals and pesticides','Water Quality Portal (WQX); state systems such as CEDEN; farm nitrogen reports','Water quality, Farm and discharge'],
 ['WFD status','Physical habitat and flow','Dams and barriers, flow regime, channel alteration','National Inventory of Dams; streamgages; regional barrier inventories','Surface'],
 ['WFD status','Assessment decisions','Whether each water body meets its standards','EPA ATTAINS (state impaired-waters lists and assessments)','Water quality'],
 ['Cost recovery','Utility finances','Capital and operating costs; revenues by sector','Utility financial reports and rate surveys; no national dataset','Rights and admin'],
 ['Cost recovery','Environmental and resource costs','Treatment upgrades, cleanup, polluter-pays fees, cost of scarcity','EPA Clean Watersheds Needs Survey; state fee programs','Rights and admin'],
 ['Cost recovery','Social and economic context','Household income and affordability, economic output per unit of water, drought and flood losses','Census income data; EPA Drinking Water Needs Survey; federal disaster loss records','Rights and admin, Water use']];
$('#sec').innerHTML=SEC.map(r=>`<tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td class="note">${r[4]}</td></tr>`).join('');
}
if($('#src')){
const SRC=[
 ['Aspen Institute & Nicholas Institute, Internet of Water: Sharing and Integrating Water Data for Sustainability (2017)','https://www.aspeninstitute.org/publications/internet-of-water/'],
 ['Internet of Water Principles (revised 2021; text quoted in full)','https://internetofwater.org/internet-of-water-principles/'],
 ['Internet of Water Coalition announcement and governance','https://internetofwater.org/blog/the-internet-of-water-coalition'],
 ['Gardner, Doyle & Patterson, Estimating the Value of Public Water Data, Nicholas Institute WP 17-05 (2017)','https://nicholasinstitute.duke.edu/content/estimating-value-public-water-data'],
 ['IoW data story: stream gage data improves flood management (reservoir and flood ratios, gage costs)','https://internetofwater.org/blog/data-stories/stream-gage-data-improves-flood-management'],
 ['USGS, flood management benefits of streamgage data','https://water.usgs.gov/osw/pubs/Flood_Management_benefits_complete.pdf'],
 ['NWS, AHPS benefits (2002 forecast valuation)','https://www.weather.gov/media/water/AHPS_Benefits.pdf'],
 ['NRCS, Snow Survey and Water Supply Forecasting program costs','https://www.nrcs.usda.gov/sites/default/files/2022-11/MeasureofSnowSummary_0.pdf'],
 ['EPA, Water Quality Data Download (Water Quality Portal record counts)','https://epa.gov/waterdata/water-quality-data-download'],
 ['USGS, Water quality data for national-scale aquatic research: the Water Quality Portal','https://pubs.usgs.gov/publication/70181999'],
 ['42 U.S.C. §10361, water data sharing pilot program','https://www.law.cornell.edu/uscode/text/42/10361'],
 ['CRS R45695, USGS streamgaging network','https://sgp.fas.org/crs/misc/R45695.pdf'],
 ['Streamgage coalition FY2025 appropriations letter','https://www.amwa.net/system/files/linked-files/USGS%20Streamgage%20Letter%20FY2025_House%20Approps_022324.pdf'],
 ['California DWR, AB 1755 Open and Transparent Water Data Act','https://water.ca.gov/ab1755'],
 ['New Mexico Legislature, Water Data Act update (Aug 2024)','https://nmlegis.gov/handouts/STTC%20082824%20Item%207%20Water%20Data%20Act%20Update.pdf'],
 ['River Network, State Action on Open Water Data','https://www.rivernetwork.org/state-policy-hub/water-data-access-and-availability/'],
 ['Western States Water Council, WaDE program and current status','https://westernstateswater.org/wade/'],
 ['IoW, Geoconnex and the Explorer (2025)','https://internetofwater.org/blog/a-new-way-to-discover-river-data'],
 ['EPA, Clean Water Act §106 Tribal Guidance','https://www.epa.gov/system/files/documents/2022-12/clean-water-act-section-106-tribal-guidance.pdf'],
 ['Center for Policy Innovation, Tribal drinking water data','https://www.policyinnovation.org/tribal-drinking-water-data'],
 ['CDFA and CalEPA Regulatory Alignment Study','https://www.cdfa.ca.gov/RegulatoryAlignment'],
 ['Regulatory Alignment Study, Recommendations and Implementation Steps (final report, 2026)','https://www.cdfa.ca.gov/RegulatoryAlignment/docs/Regulatory_Alignment_Study-Recommendations_and_Implementation_Steps_FINAL_REPORT.pdf'],
 ['Office of the Governor, final recommendations announced (June 4, 2026)','https://www.gov.ca.gov/2026/06/04/california-charts-smarter-path-to-support-farmers-and-ranchers-while-maintaining-food-safety-and-clean-water/'],
 ['Agri-Pulse, California charts regulatory roadmap (18 recommendations)','https://www.agri-pulse.com/articles/24807-california-charts-regulatory-roadmap-to-streamline-water-and-food-safety-reporting'],
 ['CDFA, Nitrogen Tracking and Reporting Task Force final report (2013)','https://www.cdfa.ca.gov/environmentalstewardship/PDFs/NTRSTFFinalReport122013.pdf'],
 ['State Water Board Order WQ 2018-0002 (Eastern San Joaquin)','https://www.waterboards.ca.gov/board_decisions/adopted_orders/water_quality/2018/wqo2018_0002_with_data_fig1_2_appendix_a.pdf'],
 ['State Water Board Order WQ 2023-0081','https://waterboards.ca.gov/board_decisions/adopted_orders/water_quality/2023/wqo2023-0081.pdf'],
 ['Water Boards, Irrigated Lands Regulatory Program','https://water.waterboards.ca.gov/water_issues/programs/agriculture/'],
 ['Second Statewide Agricultural Expert Panel, final report (2026)','https://www.waterboards.ca.gov/water_issues/programs/agriculture/docs/2026/final-panel-report-2026.pdf'],
 ['Central Coast Water Board, grower reporting dashboard guide','https://www.waterboards.ca.gov/centralcoast/water_issues/programs/ilp/docs/dashboard-user-guide.pdf'],
 ['NRDC comment letter to CDFA (Nov 2025)','https://www.cdfa.ca.gov/Climate/docs/Natural_Resources_Defense_Council_Comment_Letter.pdf'],
 ['Marin County comments on the Regulatory Alignment Study (Oct 2025)','https://www.marincounty.gov/departments/executive/budget-and-priority-setting/legislative-support-and-advocacy/legislative-letters/oct-15-comments-cdfa-and-calepas-regulatory-alignment-study'],
 ['Wilkinson et al., The FAIR Guiding Principles for scientific data management and stewardship (2016)','https://doi.org/10.1038/sdata.2016.18'],
 ['EEA, Water exploitation index plus (WEI+) and water scarcity in 2023','https://www.eea.europa.eu/en/analysis/maps-and-charts/water-exploitation-index-plus'],
 ['EEA, Europe\'s state of water 2024','https://www.eea.europa.eu/en/analysis/publications/europes-state-of-water-2024'],
 ['Water Framework Directive 2000/60/EC, Article 9','https://www.legislation.gov.uk/eudr/2000/60/article/9'],
 ['OECD, Cost recovery for water services under the Water Framework Directive','https://www.oecd.org/en/publications/cost-recovery-for-water-services-under-the-water-framework-directive_e2a363e3-en.html'],
 ['EEA, WISE WFD 4th cycle economic analysis reporting (draft, 2026)','https://eeadata.github.io/WISE.WFD.Documentation/_downloads/e9081ced66bada4a0a6372e5deda440d/WFD_4rd_cycle_EconomicAnalysis_v20260220.pdf'],
 ['USGS, National Integrated Water Availability Assessment, water years 2010 to 2020 (2025)','https://pubs.usgs.gov/publication/pp1894A'],
 ['USGS news release on the national water availability assessment','https://usgs.gov/news/national-news-release/usgs-releases-a-comprehensive-look-water-resources-united-states'],
 ['EPA, About ATTAINS integrated reports','https://www.epa.gov/waterdata/about-online-attains-integrated-reports'],
 ['EPA, 7th Drinking Water Infrastructure Needs Survey fact sheet','https://www.epa.gov/system/files/documents/2023-04/Final_DWINSA%20Public%20Factsheet%204.4.23.pdf'],
 ['EPA, 2022 Clean Watersheds Needs Survey release','https://epa.gov/newsreleases/new-epa-survey-highlights-wastewater-infrastructure-needs-protect-waterbodies'],
 ['Pew, water system upgrades could require more than $1 trillion','https://www.pew.org/en/research-and-analysis/articles/2024/09/05/water-system-upgrades-could-require-more-than-$1-trillion-over-next-20-years'],
 ['Native Nations Institute, CARE and California water data governance','https://nni.arizona.edu/news/data-governance-california-water-data-science-symposium']];

$('#src').innerHTML=SRC.map(([t,u])=>`<li><a href="${u}">${t}</a></li>`).join('');
}
}
