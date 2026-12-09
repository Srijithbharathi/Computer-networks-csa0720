(()=>{"use strict";
const $=id=>document.getElementById(id);
const rates={H100:3.2,A100:1.8,L40S:1.1,L4:.65};
const specs=[{id:"H100",name:"NVIDIA H100",memory:"80 GB HBM3",rate:3.2,tag:"AI training",popular:true},{id:"A100",name:"NVIDIA A100",memory:"80 GB HBM2e",rate:1.8,tag:"Deep learning"},{id:"L40S",name:"NVIDIA L40S",memory:"48 GB GDDR6",rate:1.1,tag:"Inference"},{id:"L4",name:"NVIDIA L4",memory:"24 GB GDDR6",rate:.65,tag:"Efficient compute"}];
let selected="H100",toastTimer;
function money(n){return "$"+Number(n).toFixed(2)}
function toast(message){const el=$("toast");el.textContent=message;el.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),3200)}
function updateEstimate(){const gpu=$("quick-gpu").value,hours=Number($("quick-hours").value);$("estimate").innerHTML=money(rates[gpu]*hours)+' <small>est. demo</small>'}
function renderCards(){const root=$("gpu-grid");root.replaceChildren();for(const gpu of specs){const card=document.createElement("article");card.className="gpu-card"+(selected===gpu.id?" selected":"");const head=document.createElement("div");head.className="gpu-head";const chip=document.createElement("span");chip.className="gpu-chip";chip.textContent="▦";const availability=document.createElement("span");availability.className="availability";availability.textContent="● PREVIEW";head.append(chip,availability);const title=document.createElement("h4");title.textContent=gpu.name;const memory=document.createElement("div");memory.className="gpu-memory";memory.textContent=gpu.memory+" · "+gpu.tag;const price=document.createElement("div");price.className="gpu-price";price.textContent=money(gpu.rate);const unit=document.createElement("small");unit.textContent=" / hour · sample rate";price.append(unit);const button=document.createElement("button");button.className="gpu-select";button.type="button";button.textContent=selected===gpu.id?"Selected ✓":"Select instance";button.addEventListener("click",()=>{selected=gpu.id;$("quick-gpu").value=gpu.id;updateEstimate();renderCards();toast(gpu.name+" selected for preview.");});card.append(head,title,memory,price,button);root.append(card)}}
$("quick-gpu").addEventListener("change",()=>{selected=$("quick-gpu").value;updateEstimate();renderCards()});
$("quick-hours").addEventListener("change",updateEstimate);
$("launch-demo").addEventListener("click",()=>{const gpu=$("quick-gpu").value,hours=Number($("quick-hours").value);toast("Preview only: "+gpu+" for "+hours+" hour"+(hours===1?"":"s")+". No GPU was launched and no payment was made.")});
$("notice-close").addEventListener("click",()=>document.querySelector(".notice").remove());
$("menu-toggle").addEventListener("click",()=> $("sidebar").classList.toggle("open"));
document.querySelectorAll(".nav-link").forEach(link=>link.addEventListener("click",()=> $("sidebar").classList.remove("open")));
renderCards();updateEstimate();
})();