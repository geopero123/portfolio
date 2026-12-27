/* plans on the page of houses */
{const $$=K.$$;const go=()=>{$$('[data-plan]').forEach(e=>H.plan(e,e.dataset.plan,+e.dataset.lvl,true,0));$$('[data-room]').forEach(e=>e.textContent=H.roomsay(e.dataset.room))};
H.on(go);let t;addEventListener('resize',()=>{clearTimeout(t);t=setTimeout(go,150)})}
