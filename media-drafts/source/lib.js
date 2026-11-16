const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const ease=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
const seg=(t,a,b)=>ease(clamp((t-a)/(b-a)));
const lerp=(a,b,k)=>a+(b-a)*k;
const $=s=>document.querySelector(s);
const money=n=>'$'+n.toFixed(2);
// path: [{t,x,y,click,out}] cursor arrives at x,y at time t (moves for the preceding .7s)
function makeCursor(){const c=document.createElement('div');c.id='cur';c.innerHTML='<i></i><svg width="26" height="30" viewBox="0 0 26 30"><path d="M3 2v21l5.6-5 3.6 8.4 4.2-1.8-3.6-8.2H21z" fill="#111" stroke="#fff" stroke-width="2" stroke-linejoin="round"/></svg>';
 c.style.cssText='position:absolute;left:0;top:0;z-index:999;pointer-events:none';const i=c.firstChild;i.style.cssText='position:absolute;left:-19px;top:-19px;width:40px;height:40px;border-radius:50%;background:rgba(30,90,180,.35)';
 document.body.append(c);return c}
function cursorAt(c,path,t){let x=path[0].x,y=path[0].y,op=1,r=0;
 for(let k=1;k<path.length;k++){const p=path[k],q=path[k-1];const s=Math.max(q.t,p.t-(p.d||.75));if(t>=s){const e=seg(t,s,p.t);x=lerp(q.x,p.x,e);y=lerp(q.y,p.y,e)}}
 for(const p of path){if(p.click){const d=t-p.click;if(d>=0&&d<.45)r=d/.45}if(p.hide!==undefined)op=Math.min(op,1-seg(t,p.hide,p.hide+.3))}
 op*=seg(t,.1,.4);c.style.transform=`translate(${x}px,${y}px)`;c.style.opacity=op;const i=c.firstChild;i.style.opacity=r?1-r:0;i.style.transform=`scale(${.3+r})`}
