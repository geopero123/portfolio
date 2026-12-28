/* Offer for the owner of the business, shown on the concept sites. Price and terms live here and in /ka/index.html. */
(()=>{
const PRICE='180 ₾',FOR='180'+String.fromCharCode(160)+'ლარად',TEL='995557021402',slug=location.pathname.split('/')[1]||'';
const strip=document.querySelector('.k-strip');if(!strip||!/^[a-z0-9-]+$/.test(slug))return;
const wa='https://wa.me/'+TEL+'?text='+encodeURIComponent('გამარჯობა, გიორგი! ვნახე საიტის ნიმუში madebygio.dev/'+slug+'/ და მაინტერესებს.'),more='/ka/?s='+slug;
const base=':host{all:initial}*{box-sizing:border-box;margin:0}.f{font-family:"Noto Sans Georgian",system-ui,sans-serif}a,button{font:inherit;cursor:pointer}:focus-visible{outline:3px solid #f28b63;outline-offset:3px}';
const go='.go{display:flex;align-items:center;justify-content:center;min-height:52px;padding:10px 20px;border:0;border-radius:10px;background:#f28b63;color:#160c07;font-weight:600;font-size:17px;text-decoration:none;text-align:center}.go:hover{background:#ff9f79}';
const host=(html,css)=>{const h=document.createElement('div');h.attachShadow({mode:'open'}).innerHTML='<style>'+base+css+'</style>'+html;return h};
const d=host('<dialog class="f" aria-labelledby="t"><button class="x" type="button" aria-label="დახურვა">×</button><h2 id="t" tabindex="-1" autofocus>ეს საიტი თქვენი გახდება '+FOR+'</h2><ul><li>ერთჯერადად, ყოველთვიური გადასახადის გარეშე</li><li>თქვენი ფოტოებითა და ფასებით</li><li>იხდით მხოლოდ მაშინ, როცა მზადაა და მოგწონთ</li></ul><a class="go" href="'+wa+'">მომწერეთ WhatsApp-ზე</a><div class="r"><a href="tel:+'+TEL+'">დამირეკეთ</a><a href="'+more+'">დეტალები და პირობები</a></div></dialog>',
 go+'dialog{margin:auto;border:0;border-radius:16px;padding:26px 24px 16px;width:min(420px,calc(100vw - 32px));color:#1a1815;background:#fff;font-size:17px;line-height:1.5}dialog::backdrop{background:rgba(10,9,8,.6)}h2{font-size:23px;line-height:1.3;font-weight:600;padding-right:36px;text-wrap:balance}h2:focus-visible{outline:0}ul{padding:0;list-style:none;margin:16px 0 20px}li{padding:9px 0;border-top:1px solid #e3e0da}li:first-child{border:0}.r{display:flex;justify-content:space-between;gap:12px;margin-top:8px;flex-wrap:wrap}.r a{display:inline-flex;align-items:center;min-height:44px;color:#a8431c;text-underline-offset:3px;font-size:16px}.x{position:absolute;right:8px;top:8px;width:44px;height:44px;border:0;background:none;font-size:28px;line-height:1;color:#5d5850}');
const dlg=d.shadowRoot.querySelector('dialog'),open=()=>dlg.showModal();
d.shadowRoot.querySelector('.x').onclick=()=>dlg.close();dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
const b=host('<button class="f" type="button">თქვენი ბიზნესია? <b>'+PRICE+'</b></button>','button{position:relative;border:0;border-radius:99px;background:#f28b63;color:#160c07;font-size:14px;line-height:1.3;font-weight:600;padding:5px 14px;white-space:nowrap}button::after{content:"";position:absolute;inset:-9px 0}');
b.shadowRoot.querySelector('button').onclick=open;b.style.alignSelf='center';strip.append(b);document.body.append(d);
const foot=document.querySelector('footer');
if(foot&&/^\/[a-z0-9-]+\/(en\/)?(index\.html)?$/.test(location.pathname)){
 const c=host('<div class="f o"><div><h2>თქვენი ბიზნესია? ეს საიტი თქვენი გახდება '+FOR+'</h2><p>თქვენს ფოტოებსა და ფასებს ჩავსვამ. იხდით ერთხელ და მხოლოდ მაშინ, როცა მოგეწონებათ.</p></div><button class="go" type="button">როგორ მივიღო საიტი</button></div>',
  go+'.o{display:flex;flex-wrap:wrap;gap:20px 40px;align-items:center;justify-content:center;background:#0f0e0c;color:#f3efe7;padding:36px 24px}.o>div{flex:0 1 620px}h2{font-size:23px;line-height:1.35;font-weight:600;text-wrap:balance}p{margin-top:8px;font-size:17px;line-height:1.55;color:#c9c2b6}');
 c.shadowRoot.querySelector('button').onclick=open;foot.before(c)}
const fix=()=>document.querySelectorAll('.k-strip a[href*="madebygio.dev"],footer a[href*="madebygio.dev"]').forEach(a=>{if(/^https?:\/\/(www\.)?madebygio\.dev\/?$/.test(a.href))a.href=more});
fix();new MutationObserver(()=>setTimeout(fix)).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();
