/* measuring lines in the picture of the window carry the visitor's own size; the points are the true corners of the rendered window */
{
const {q,cm}=TC,s=K.$('.mp svg'),lab=(id,x,y,t)=>{const g=K.$('#'+id),r=K.$('rect',g),e=K.$('text',g);e.textContent=t;const f=parseFloat(getComputedStyle(e).fontSize),w=e.getComputedTextLength()+f*.9,h=f*1.55;e.setAttribute('x',x);e.setAttribute('y',y+f*.35);r.setAttribute('x',x-w/2);r.setAttribute('y',y-h/2);r.setAttribute('width',w);r.setAttribute('height',h)};
const up=()=>{lab('gw',702,240,`${q.w} ${cm()}`);lab('gh',1048,570,`${q.h} ${cm()}`)};
TC.on(up);K.onLang(up);new ResizeObserver(up).observe(s);document.fonts&&document.fonts.ready.then(up);
}
