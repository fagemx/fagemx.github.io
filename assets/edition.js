(() => {
  const all = (q,el=document) => [...el.querySelectorAll(q)];
  const arrowNav=(group,btns)=>{
    group.addEventListener('keydown',e=>{
      const i=btns.indexOf(e.target);
      if(i<0||e.altKey||e.metaKey||e.ctrlKey)return;
      const to={ArrowLeft:i-1,ArrowUp:i-1,ArrowRight:i+1,ArrowDown:i+1,Home:0,End:btns.length-1}[e.key];
      if(to===undefined)return;
      e.preventDefault();
      const target=btns[(to+btns.length)%btns.length];target.click();target.focus();
    });
  };
  all('.chooser,.cutrail').forEach(nav=>{
    const btns=all('button',nav);arrowNav(nav,btns);
    for(const button of btns){
      const id=button.getAttribute('aria-controls');
      if(id)document.getElementById(id).hidden=button.getAttribute('aria-pressed')!=='true';
    }
    btns.forEach(btn=>btn.addEventListener('click',()=>{
      btns.forEach(b=>{
        b.setAttribute('aria-pressed',String(btn===b));
        const id=b.getAttribute('aria-controls');
        if(id)document.getElementById(id).hidden=b!==btn;
      });
      if(btn.dataset.still){
        const index=btn.dataset.still;
        const frame=document.querySelector('.filmframe');
        frame.dataset.frame=index;
        const description=[
          '第一段保留。列車進站，雨傘擋住了主角的臉。',
          '第二段原稿。主角收起雨傘，從正面拍他上車。',
          '第二段改稿。鏡頭留在月台，只看見他走進車廂的背影。'
        ][index];
        frame.setAttribute('aria-label',description);
        document.querySelector('.shotline').textContent=description;
      }
    }));
    nav.hidden=false;
    const fullBoard=nav.parentNode.querySelector('.all-stills');
    if(fullBoard)fullBoard.hidden=true;
  });
  // Keep the image links usable if the browser does not support dialogs.
  const modal=document.querySelector('#gallery-zoom, #bench-zoom');
  if(modal?.showModal){
    const viewport=modal.querySelector('div[tabindex]');
    const photo=viewport.querySelector('img');
    const scale=modal.querySelector('[data-scale]');
    const title=modal.querySelector('strong,form span');
    function resize(actual,x=.5,y=.5){
      viewport.dataset.actual=String(actual);
      scale.textContent=actual?'符合視窗':'原始尺寸';
      viewport.scrollLeft=photo.clientWidth*x-viewport.clientWidth/2;
      viewport.scrollTop=photo.clientHeight*y-viewport.clientHeight/2;
    }
    all('.screenbox,.zoom-link,.bench-view a').forEach(a=>{
      const figure=a.closest('figure');
      const src=figure.querySelector('img');
      a.setAttribute('aria-haspopup','dialog');
      if(a.classList.contains('zoom-link'))a.setAttribute('aria-label','放大'+src.alt);
      a.addEventListener('click',e=>{
        if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
        e.preventDefault();
        title.textContent=figure.dataset.choice||src.alt;
        photo.alt=src.alt;
        // Open at the start of the main editor column, past the project list.
        const open=()=>{
          if(!modal.open)return;
          const narrow=window.matchMedia('(max-width:735px)').matches;
          resize(narrow,0,0);
          if(narrow && figure.matches('#view-storyboard, #artbench figure')){
            viewport.scrollLeft=photo.naturalWidth*.17;
            viewport.scrollTop=photo.naturalHeight*.07;
          }
        };
        photo.src=a.href;
        modal.showModal();
        if(photo.complete)open();
        else photo.onload=open;
      });
    });
    const isFit=()=>viewport.dataset.actual!=='true';
    scale.addEventListener('click',()=>resize(isFit()));
    photo.addEventListener('click',e=>resize(isFit(),e.offsetX/photo.clientWidth,e.offsetY/photo.clientHeight));
    modal.querySelector('[data-close]')?.addEventListener('click',()=>modal.close());
    modal.addEventListener('close',()=>{photo.onload=null});
    modal.addEventListener('click',e=>{if(e.target===modal)modal.close()});
  }
  if(document.body.dataset.view==='artbench'){
    const entry=document.body.dataset.entry;
    const back=document.querySelector('.backlink');
    if(entry==='home')back.hash='artbench';
    document.querySelectorAll('.next a[data-return]').forEach(a=>{if(entry==='home')a.hash='artbench'});
    const intro=document.querySelector('.case-overview');
    if(intro){
      const name=intro.closest('section').id;
      intro.classList.add('shortcut');
      intro.innerHTML='<b>片場工作檯 ↑</b>　5 人 · 12 週 · 108 筆需求';
      if(name==='editor'||name==='retake')intro.parentElement.lastChild.textContent='《雨夜月台》示例　／　'+(name==='editor'?'分鏡編輯':'局部重做');
    }
    const jump=()=>{
      const node=document.getElementById(location.hash.slice(1));
      if(node?.matches('main.story section'))node.scrollIntoView({block:'start'});
    };
    if(location.hash){
      const first=location.hash;
      let user=false;
      ['wheel','touchstart','keydown','pointerdown'].forEach(ev=>window.addEventListener(ev,()=>user=true,{once:true,passive:true}));
      window.addEventListener('load',()=>requestAnimationFrame(()=>{if(!user&&location.hash===first)jump()}),{once:true});
    }
  }
})();

(() => {
 const nav = document.querySelector('.directions');
 if (!nav) return;
 const summary = nav.querySelector('summary');
 document.addEventListener('click',e => { if(!nav.contains(e.target)) nav.open=false; });
 document.addEventListener('keydown',e => {
   if(e.key==='Escape' && nav.open) {nav.open=false;summary.focus();}
 });
 document.addEventListener('focusin',e => { if(!nav.contains(e.target)) nav.open=false; });
})();
