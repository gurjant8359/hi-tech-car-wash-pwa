const $ = (id) => document.getElementById(id);
const WHATSAPP = '917400000694';
const serviceNames = ['Foam Wash','Steam Cleaning','Chemical Wash','Interior Cleaning','Vacuum Cleaning','Dashboard / Body / Tyre Polish','Rubbing, Waxing & Compounding','Denting / Painting / Repair','Dealer Wash'];
$('serviceList').innerHTML = serviceNames.map((name, i) => `<article class="service"><span class="tag">SERVICE ${String(i+1).padStart(2,'0')}</span><h3>${name}</h3><span class="muted">Contact us for a vehicle-specific quote.</span></article>`).join('');
function showPage(name){document.querySelectorAll('.page').forEach(p=>p.classList.toggle('hidden',p.id!==name));document.querySelectorAll('.tab').forEach(t=>t.classList.toggle('active',t.dataset.page===name));window.scrollTo({top:0,behavior:'smooth'});}
document.querySelectorAll('[data-page]').forEach(b=>b.addEventListener('click',()=>showPage(b.dataset.page)));
document.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',()=>showPage(b.dataset.go)));
$('date').min = new Date().toISOString().slice(0,10);
$('bookingForm').addEventListener('submit',e=>{
  e.preventDefault(); const date=$('date').value, time=$('time').value;
  if(!date||!time) return;
  if(time<'07:00'||time>'22:00'){alert('Please choose a time between 7:00 AM and 10:00 PM.');return;}
  const message = `Hello HI-TECH CAR WASHING CENTER! I would like to request a booking.\nName: ${$('name').value.trim()}\nPhone: ${$('phone').value.trim()}\nVehicle: ${$('vehicle').value}\nService: ${$('service').value}\nPreferred date: ${date}\nPreferred time: ${time}\nDetails: ${$('notes').value.trim()||'None'}\nPlease confirm availability and price.`;
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`,'_blank','noopener');
});
let stamps = Number(localStorage.getItem('htcw_demo_stamps')||0);
function renderStamps(){ $('stamps').innerHTML=Array.from({length:10},(_,i)=>`<span class="stamp ${i<stamps?'done':''}">${i<stamps?'✓':i+1}</span>`).join('');$('stampCount').textContent=`${stamps} of 10 stamps`;$('localVisits').textContent=stamps; }
$('addStamp').addEventListener('click',()=>{stamps=Math.min(10,stamps+1);localStorage.setItem('htcw_demo_stamps',String(stamps));renderStamps();});
$('resetStamp').addEventListener('click',()=>{if(confirm('Reset demo stamps on this device?')){stamps=0;localStorage.removeItem('htcw_demo_stamps');renderStamps();}});
$('exportData').addEventListener('click',()=>{const blob=new Blob([JSON.stringify({demoStamps:stamps,exportedAt:new Date().toISOString()},null,2)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='hi-tech-car-wash-demo-data.json';a.click();URL.revokeObjectURL(a.href);});
renderStamps();
if('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('./sw.js').catch(console.error);
