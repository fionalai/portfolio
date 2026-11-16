const C=makeCursor();window.DUR=10;let H=0;
function seek(t){t%=DUR;const back=seg(t,9.3,9.9);const k=$('#kx');k.style.height='auto';H=k.offsetHeight;const col=seg(t,5.5,6.1)*(1-back);k.style.height=H*(1-col)+'px';k.style.overflow='hidden';
const four=t>=4.25&&back<.5;const st=(e,v)=>{e.style.background=v?'#D7E2FB':'#fff';e.style.borderColor=v?'#D7E2FB':'#74777F';e.style.color=v?'#111':'#44474E'};st($('#t1'),!four);st($('#t4'),four);
$('#ki').style.opacity=1-.5*col;$('#k').style.borderColor=col>.5?'#C4C6D0':'#0060B4';$('#rd').style.opacity=1-col;$('#kb').style.opacity=col;
const yc=seg(t,6.5,6.8)*(1-back);$('#yi').style.opacity=1-.55*yc;const yr=$('#y').getBoundingClientRect();const yb=$('#yb'),yq=$('#yr');yb.style.left=(yr.right-24-yb.offsetWidth)+'px';yb.style.top=(yr.top+20)+'px';yb.style.transform='scale('+(1+.14*Math.sin(Math.PI*clamp((t-6.5)/.5)))+')';yb.style.opacity=yc;yq.style.left=(yr.right-46)+'px';yq.style.top=(yr.top+27)+'px';yq.style.opacity=1-yc;
const tp=seg(t,1.75,1.95)*(1-seg(t,3.35,3.55));const t3=$('#t1').nextElementSibling.getBoundingClientRect();const T=$('#tip');T.style.left=(t3.left-13)+'px';T.style.top=(t3.top-82)+'px';T.style.opacity=tp;
const n=seg(t,5.5,6)*(1-back);const ni=$('#ni');ni.style.height='auto';const nh=ni.offsetHeight;ni.style.height=nh*n+'px';ni.style.opacity=n;$('#nb').style.background='rgba(215,226,251,'+(1-seg(t,7.2,8.2))+')';$('#sub').textContent=money(lerp(150,250,n));
$('#add').style.background=t>5.35&&t<5.5?'#00498A':'#0060B4';cursorAt(C,P,t)}
let P=[{t:0,x:640,y:690}];seek(0);const mid=s=>{const r=s.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2+4]};
{const a=mid($('#t1').nextElementSibling),b=mid($('#t4')),c=mid($('#add'));P=[{t:0,x:640,y:690},{t:1.7,x:a[0]-8,y:a[1],d:1.1},{t:4.1,x:b[0],y:b[1],click:4.2,d:.6},{t:5.2,x:c[0],y:c[1],click:5.35,d:.8},{t:7.1,x:560,y:720,hide:6.3,d:.8}]}seek(0)
