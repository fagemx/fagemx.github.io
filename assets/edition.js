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
    const intro=document.querySelector('.case-overview');
    if(intro){
      const name=intro.closest('section').id;
      intro.classList.add('shortcut');
      intro.innerHTML='<b>片場工作檯 ↑</b>　5 人 · 12 週 · 108 筆需求';
      if(name==='editor'||name==='retake')intro.parentElement.lastChild.textContent='《雨夜月台》示例　／　'+(name==='editor'?'分鏡編輯':'局部重做');
    }
  }
})();

/* The Tuesday and Wednesday intervals are fixed. Only Monday changes. */
document.querySelectorAll('.usage-example').forEach(figure => {
  const change = figure.querySelector('[data-shift]');
  change.hidden = false;
  change.addEventListener('click', () => {
    const entireDay = figure.classList.toggle('is-full');
    figure.querySelector('[data-from]').textContent = entireDay ? '00:00' : '14:00';
    figure.querySelector('[data-source]').textContent = entireDay ? '讀日報' : '查明細';
    change.textContent = entireDay ? '改從週一 14:00 查' : '改從週一 00:00 查';
    figure.querySelector('[aria-live]').textContent = entireDay
      ? '週一和週二都是完整的一天，可以直接讀兩天的日報。週三仍只算上午十點前的任務。'
      : '週一從下午兩點起逐筆算，週二讀日報，週三只算上午十點前的任務。';
  });
});
