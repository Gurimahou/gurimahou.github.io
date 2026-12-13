(()=>{
 const id=new URLSearchParams(location.search).get('id'),page=decodeURIComponent(location.pathname.split('/').pop());
 const item=(window.PORTFOLIO_DATA?.projects||[]).find(p=>id?p.id===id:p.builtin&&p.page===page);
 const main=document.querySelector('.project-page');if(!main||!Array.isArray(item?.blocks))return;
 const title=main.querySelector('h1'),nav=main.querySelector('.project-nav'),meta=main.querySelector('.project-meta');
 if(!title)return;
 let current=title.nextElementSibling;while(current){const next=current.nextElementSibling;if(current!==nav&&current!==meta)current.remove();current=next}
 const host=document.createElement('div');host.className='custom-project-blocks media-stack';if(nav)main.insertBefore(host,nav);else main.append(host);
 function render(){host.replaceChildren();const en=document.documentElement.lang==='en';for(const b of item.blocks){let el;
  if(b.type==='heading'||b.type==='text'){el=document.createElement(b.type==='heading'?'h2':'p');el.textContent=(en?b.en:b.es)||b.es||b.en||'';el.style.whiteSpace='pre-line'}
  else if(b.type==='image'){el=document.createElement('img');el.src=b.url;el.alt=item.title;el.loading='lazy'}
  else if(b.type==='link'){el=document.createElement('a');el.className='source-link';el.href=b.url;el.target='_blank';el.rel='noopener noreferrer';el.textContent=(en?b.en:b.es)||b.url}
  else if(b.type==='model'){el=document.createElement('iframe');el.src=b.url;el.title=item.title+' — 3D';el.loading='lazy';el.allow='autoplay; fullscreen; xr-spatial-tracking';el.allowFullscreen=true}
  else if(b.type==='video'){let u;try{u=new URL(b.url)}catch{continue}if(u.hostname==='vimeo.com'){const match=u.pathname.match(/^\/(\d+)/);if(!match)continue;u=new URL('https://player.vimeo.com/video/'+match[1])}if(u.hostname==='youtu.be'){u=new URL('https://www.youtube-nocookie.com/embed/'+u.pathname.slice(1))}if(u.hostname==='www.youtube.com'&&u.pathname==='/watch'){u=new URL('https://www.youtube-nocookie.com/embed/'+u.searchParams.get('v'))}if(u.hostname==='cdn.artstation.com'){el=document.createElement('video');el.controls=true;el.playsInline=true;el.preload='metadata'}else{el=document.createElement('iframe');el.title=item.title+' — video';el.loading='lazy';el.allow='autoplay; fullscreen; picture-in-picture';el.allowFullscreen=true}el.src=u.href}
  if(el)host.append(el)
 }}
 render();document.querySelectorAll('[data-lang]').forEach(x=>x.addEventListener('click',()=>queueMicrotask(render)));
})();
