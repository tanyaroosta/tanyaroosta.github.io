(() => {
'use strict';
const $=id=>document.getElementById(id);
const n=id=>Number($(id).value);
const fmt=(x,d=2)=>Number.isFinite(x)?x.toLocaleString(undefined,{maximumFractionDigits:d,minimumFractionDigits:d}):'—';
const nonneg=(...xs)=>xs.every(x=>Number.isFinite(x)&&x>=0);
const positive=(...xs)=>xs.every(x=>Number.isFinite(x)&&x>0);
const integer=(...xs)=>xs.every(x=>Number.isInteger(x)&&x>0);
const warn=(id,msg)=>{$(id).textContent=msg};
function output(id,value){$(id).textContent=value}
function listen(id,fn){const form=$(id);if(form){form.addEventListener("input",fn);form.addEventListener("change",fn);form.addEventListener("submit",e=>e.preventDefault());fn()}}
function memory(){
const P=n("parameters"),w=n("weight-bytes"),L=n("layers"),T=n("tokens"),G=n("kv-heads"),D=n("head-dim"),k=n("kv-bytes"),B=n("concurrency"),extra=n("workspace"),N=n("devices"),cap=n("capacity");
if(!positive(P,w,k,cap)||!integer(L,T,G,D,B,N)||!nonneg(extra)){warn("memory-note","Enter positive dimensions, precision and capacity, with nonnegative workspace.");["weight-out","kv-out","total-out","device-out"].forEach(id=>output(id,"—"));return}
const weights=P*1e9*w/2**30,cache=2*L*T*G*D*k*B/2**30,workspace=extra*N,total=weights+cache+workspace,per=total/N;
output("weight-out",fmt(weights)+" GiB");output("kv-out",fmt(cache)+" GiB");output("total-out",fmt(total)+" GiB");output("device-out",fmt(per)+" GiB");
warn("memory-note",(per<=cap?"Within the entered idealized capacity. ":"Exceeds the entered idealized capacity. ")+"Assumes perfectly balanced weight/cache sharding and workspace on every device. Real weights may include metadata, replicated tensors and allocator overhead.");
const bars=[weights,cache,workspace];bars.forEach((v,i)=>{$("mbar"+i).style.width=(100*v/Math.max(1,...bars))+"%";output("mval"+i,fmt(v)+" GiB")});
}
function attention(){
const H=n("query-heads"),G=n("attention-kv"),T=n("seq"),window=n("window");
if(!integer(H,G,T,window)||G>H||H%G){warn("attention-note","KV heads must divide query heads, and dimensions must be positive.");$("head-map").replaceChildren();$("matrix").replaceChildren();output("attention-ratio","—");return}
const mode=$("attention-mode").value,colors=["#abddd6","#b8d3ef","#f3dca8","#d4c6ef","#b4dfad","#f0c8bb","#a6cddb","#ead09e"];
const map=$("head-map");map.style.gridTemplateColumns="repeat("+Math.min(H,8)+",minmax(0,1fr))";map.replaceChildren();for(let i=0;i<H;i++){const g=Math.floor(i/(H/G)),el=document.createElement("span");el.style.background=colors[g%colors.length];el.textContent="Q"+(i+1)+" → K/V"+(g+1);map.append(el)}
const grid=$("matrix");grid.replaceChildren();grid.style.gridTemplateColumns="repeat("+T+",minmax(0,1fr))";let active=0;for(let r=0;r<T;r++){for(let c=0;c<T;c++){const on=c<=r&&(mode==="dense"||r-c<window);const e=document.createElement("div");e.className="attention-cell"+(on?" on":"");e.title="Query "+(r+1)+", key "+(c+1)+": "+(on?"attended":"masked");grid.append(e);if(on)active++}}
output("attention-ratio",fmt(G/H*100,1)+"%");output("attention-positions",active+" / "+(T*T));warn("attention-note","Cache relative to MHA with identical dimensions and precision. The matrix depicts connectivity, not learned attention weights or speed. Sharing KV heads does not change the causal mask.");
}
function reliability(){
const p=n("success-prob")/100,steps=n("required-steps"),k=n("trial-count");
if(!nonneg(p)||p>1||!integer(steps,k)){["chain-out","any-out","all-out"].forEach(id=>output(id,"—"));warn("reliability-note","Enter a probability from 0 to 100 and positive integer step/trial counts.");return}
const chain=p**steps,any=1-(1-p)**k,all=p**k;
output("chain-out",fmt(chain*100)+"%");output("any-out",fmt(any*100)+"%");output("all-out",fmt(all*100)+"%");
[[chain,"rbar0"],[any,"rbar1"],[all,"rbar2"]].forEach(([v,id])=>$(id).style.width=(100*v)+"%");
warn("reliability-note","Independent identical step/trial probabilities are an illustrative assumption. For real agents, estimate per-task outcomes over repeated runs and account for correlation and recovery.");
}
function cost(){
const input=n("input-tokens"),out=n("output-tokens"),requests=n("requests-day"),priceIn=n("price-in"),priceOut=n("price-out"),hour=n("gpu-hour"),replicas=n("replicas"),runtime=n("hours"),throughput=n("replica-rph"),success=n("cost-success")/100;
if(!nonneg(input,out,requests,priceIn,priceOut,hour)||!integer(replicas)||!positive(runtime,throughput,success)||runtime>24||success>1){["api-out","serve-out","per-request-out","capacity-out"].forEach(id=>output(id,"—"));warn("cost-note","Use nonnegative costs/tokens and positive replica, runtime, throughput and success values.");return}
const api=requests*(input*priceIn+out*priceOut)/1e6,serve=hour*replicas*runtime,capacity=replicas*runtime*throughput,complete=Math.min(requests,capacity),per=complete>0?serve/(complete*success):NaN;
output("api-out","$"+fmt(api));output("serve-out","$"+fmt(serve));output("per-request-out",Number.isFinite(per)?"$"+fmt(per,4):"—");output("capacity-out",fmt(capacity,0)+" requests/day");warn("cost-note",(requests>capacity?"Entered workload exceeds modeled capacity. ":"Entered workload is within modeled capacity. ")+"This compares hypothetical token-priced API spend with replica compute only. Excludes storage, network, taxes, idle periods beyond the entered hours, retries and operational costs. Enter throughput measured at your target SLO.");
}
listen("memory-form",memory);listen("attention-form",attention);listen("reliability-form",reliability);listen("cost-form",cost);
})();
