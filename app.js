const TOTAL=28, STORAGE='medicine28progress';
// Course began Nov 30, 2026: day 2 is pre-marked for Dec 1, 2026.
const initial={1:true,2:true};
let done=JSON.parse(localStorage.getItem(STORAGE)||'null')||initial;
// Store completion timestamps so each calendar tile shows the exact marked time.
let times=JSON.parse(localStorage.getItem(STORAGE+'_times')||'null')||{1:'3:13',2:'3:13'};
const grid=document.getElementById('grid');
function render(){grid.innerHTML='';for(let i=1;i<=TOTAL;i++){let b=document.createElement('button');b.className='day'+(done[i]?' done':'')+(i===2?' today':'');b.setAttribute('aria-pressed',!!done[i]);b.innerHTML=`<div class="num">${i}</div><div class="label">${done[i]?'✓ Done':'Mark'}</div>${done[i]&&times[i]?`<div class="time">${times[i]}</div>`:''}`;b.onclick=()=>{done[i]=!done[i];if(done[i]){const now=new Date();times[i]=now.toLocaleTimeString([], {hour:'numeric',minute:'2-digit'});}else{delete times[i];}localStorage.setItem(STORAGE,JSON.stringify(done));localStorage.setItem(STORAGE+'_times',JSON.stringify(times));render()};grid.appendChild(b)}let count=Object.values(done).filter(Boolean).length;document.getElementById('status').textContent=`Day ${count} of ${TOTAL} completed`;let p=Math.round(count/TOTAL*100);document.getElementById('percent').textContent=p+'%';document.getElementById('barFill').style.width=p+'%';document.getElementById('remaining').textContent=`${TOTAL-count} days remaining`}
document.getElementById('reset').onclick=()=>{if(confirm('Reset all checked days?')){done={};times={};localStorage.setItem(STORAGE,JSON.stringify(done));localStorage.setItem(STORAGE+'_times',JSON.stringify(times));render()}};render();if('serviceWorker' in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js'));
