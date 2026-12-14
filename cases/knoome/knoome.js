(() => {
  const mail = document.getElementById('mail');
  const board = mail.querySelector('.mail-board');
  const [prev, next] = mail.querySelectorAll('.mail-controls button');
  let count = 88, size = 3, page = 0;
  function draw() {
    const first = page * size, end = Math.min(first + size, count);
    const selected = end - first;
    const pages = Math.ceil(count / size);
    board.classList.toggle('small', count === 4);
    [...board.children].forEach((column, side) => {
      column.querySelector('b').textContent = (side ? selected : count) + ' 封';
      const icons = Array.from({length: count}, (_, i) => {
        const active = !side || (i >= first && i < end);
        return '<svg viewBox="0 0 26 18" class="' + (active ? 'opened' : '') + '" focusable="false"><rect width="26" height="18" rx="2" fill="currentColor"/><path d="M1 1.5 13 10 25 1.5" fill="none" stroke="var(--surface)" stroke-width="1.7"/></svg>';
      });
      column.querySelector('.letters').innerHTML = icons.join('');
    });
    prev.disabled = page === 0;
    next.disabled = page === pages - 1;
    mail.querySelector('.mail-controls span').textContent = '第 ' + (page + 1) + ' / ' + pages + ' 頁';
    const range = selected === 1 ? '第 ' + end + ' 封' : '第 ' + (first + 1) + ' 到 ' + end + ' 封';
    mail.querySelector('.explain').textContent = '這頁顯示' + range + '。原本要讀 ' + count + ' 封原文，現在只讀 ' + selected + ' 封，未讀總數仍顯示 ' + count + ' 封。';
  }
  function choose(element, apply) {
    const buttons = [...element.querySelectorAll('.options button')];
    const select = i => {
      buttons.forEach((btn, n) => btn.setAttribute('aria-pressed', String(i === n)));
      apply(i);
    };
    buttons.forEach((btn, i) => btn.addEventListener('click', () => select(i)));
    select(0);
    element.hidden = false;
  }
  prev.addEventListener('click', () => {page--; draw();});
  next.addEventListener('click', () => {page++; draw();});
  choose(mail, i => {
    count = i ? 4 : 88;
    size = i ? 2 : 3;
    page = 0;
    draw();
  });
  const handover = document.getElementById('handover');
  const states = [
    ['已收到', '還沒交', '代理回報完成，後端只收到比較頁。這筆委託仍缺一份 Excel，不能結案。'],
    ['已收到', '已收到', '兩項交付紀錄與指定格式都符合，可以結案。試算表裡的數字對不對，還得另外檢查。'],
    ['保留', '拒收', '收到比較頁後，使用者取消了委託。原本的頁面還在，晚到的 Excel 無法寫入，任務維持取消。']
  ];
  choose(handover, i => {
    const state = states[i];
    handover.querySelectorAll('dd').forEach((item, j) => {
      item.textContent = state[j];
      item.classList.toggle('wait', j === 1 && i !== 1);
    });
    handover.querySelector('.explain').textContent = state[2];
  });

  // These examples use fixed inputs. No account or service is contacted.
  function example(id, scenarios) {
    const panel = document.getElementById(id);
    const list = panel.querySelector('.rows');
    choose(panel, i => {
      const {rows, note} = scenarios[i];
      list.replaceChildren(...rows.map(([name, value, emphasis]) => {
        const row = document.createElement('div');
        const label = document.createElement('dt');
        const detail = document.createElement('dd');
        label.textContent = name;
        detail.textContent = value;
        if (emphasis) detail.className = emphasis;
        row.append(label, detail);
        return row;
      }));
      panel.querySelector('.explain').textContent = note;
    });
  }
  example('assignment', [
    {
      rows: [['想去的店','島嶼咖哩 · 赤峰街'],['上次推薦','手工餛飩'],['私人備註','想帶妹妹來慶生，先別告訴她。','notice']],
      note: '這是自己的收藏。切換到「代理收到的工單」，看看哪些內容會跟著送出去。'
    },
    {
      rows: [['可選的店','島嶼咖哩 · 赤峰街'],['上次推薦','手工餛飩'],['私人備註','工單沒有這個欄位','match']],
      note: '代理可以參考先前推薦過的店。這次選了島嶼咖哩，交回一頁推薦和更新後的清單。'
    },
    {
      rows: [['已推薦','手工餛飩、島嶼咖哩'],['去過','手工餛飩'],['這週沒新店','靜默結案 · 新增 0 封收件','match']],
      note: '推薦過不等於去過。下次接手時，代理能分辨哪些店提過、哪些店真的吃過。'
    }
  ]);
  example('check-claim', [
    {
      rows: [['第一輪','沒有呼叫提醒工具','notice'],['檢查結果','這句承諾還缺一筆工具紀錄'],['下一步','帶著提醒工具再問一次']],
      note: '測試先記下原句，後續就算補救成功，第一輪漏掉的動作仍可回查。'
    },
    {
      rows: [['補問後','offer_reminder','match'],['工具參數','回信 · 上午 09:00'],['檢查結果','補上提醒提案，保留原句','match']],
      note: '這一題用固定的工具結果，確認評測能辨認補問後送出的提醒。'
    },
    {
      rows: [['先前的呼叫','查詢記憶三次，沒有建立提醒'],['剩餘額度','0 / 3','notice'],['下一步','只改寫文字，移除無依據的承諾']],
      note: '額度按呼叫次數累計。就算模型一次提出四個呼叫，第四個也不能拿來通過檢查。'
    }
  ]);

  // A replay of the version check, using the two central intersections.
  const moves = document.getElementById('moves');
  const grid = Array.from({length:15}, (_,i) => 'M' + (10+i*14) + ' 10v196M10 ' + (10+i*14) + 'h196').join('');
  function picture(name, rev, target) {
    const positions = ['空棋盤','中央一顆黑棋','中央一顆黑棋，右邊一顆白棋'];
    return '<div><span><b>' + name + '</b> · 版本 ' + rev + '</span>' +
      '<svg role="img" aria-label="' + positions[rev] + (target ? '，虛線是想下的位置' : '') + '" viewBox="0 0 216 216">' +
      '<rect width="216" height="216" fill="#edd3a2"/><path d="' + grid + '" stroke="#896538" stroke-width=".85" fill="none"/>' +
      (rev ? '<circle cx="108" cy="108" r="6.7" fill="#1d211d"/>' : '') +
      (rev > 1 ? '<circle cx="122" cy="108" r="6.6" stroke="#625346" fill="white"/>' : '') +
      (target ? '<circle cx="122" cy="108" r="6.8" stroke="#a63a0a" stroke-width="2.6" stroke-dasharray="4 2" fill="#fff9"/>' : '') +
      '</svg></div>';
  }
  choose(moves, i => {
    const accepted = i === 2;
    moves.querySelector('.boards').innerHTML = picture('白棋的手機',accepted ? 1 : 0,true) + picture('伺服器',accepted ? 2 : 1,false);
    moves.querySelector('.explain').textContent = [
      '虛線是白棋想下的位置。手機上的版本是 0，伺服器已經存好黑棋的第一手，版本是 1。',
      '409 · 拒絕落子。手機送來版本 0，與現有的版本 1 不同。重新讀盤，仍只有黑棋一顆。',
      '手機先取得版本 1，再送出白棋。這次輪次、版本和位置都正確，伺服器寫入第二顆棋，版本變成 2。'
    ][i];
  });
})();

(() => {
  const modal = document.getElementById('enlarge');
  const large = modal.querySelector('img');
  const trial = modal.querySelector('.modal-play');
  function gallery(selector, items) {
    const controls = document.querySelector(selector);
    const frame = controls.closest('.k-spread').querySelector('figure');
    const image = frame.querySelector('img');
    const links = frame.querySelectorAll('.magnify');
    const label = frame.querySelector('figcaption span');
    const buttons = [...controls.querySelectorAll('button')];
    buttons.forEach((button,i) => {
      button.addEventListener('click', () => {
        const [url,caption,alt] = items[i];
        image.src = url;
        image.alt = alt;
        label.textContent = caption;
        links.forEach(link => link.href=url);
        buttons.forEach((other,j) => other.setAttribute('aria-pressed',String(i===j)));
      });
    });
    controls.hidden = false;
  }
  if (typeof modal.showModal === 'function') {
    document.querySelectorAll('.magnify').forEach(link => link.addEventListener('click', e => {
      if (e.ctrlKey || e.altKey || e.metaKey || e.shiftKey) return;
      const image = link.closest('figure').querySelector('img');
      e.preventDefault();
      const game = link.closest('figure').querySelector('.play-link');
      trial.hidden = !game;
      if (game) {
        trial.textContent = '試玩' + game.textContent + ' ↗';
        trial.href = game.href;
      } else {
        trial.removeAttribute('href');
        trial.textContent = '';
      }
      large.src = image.src;
      large.alt = image.alt;
      modal.showModal();
    }));
  }
  gallery('.k-steps',[
    ['step-1-saved.jpg','產品示例 · 第一次收藏','使用者傳來拉麵貼文，Bop 存下麵屋小雀的想去卡'],
    ['step-2-again.jpg','產品示例 · 再次遇見','同一家店又出現，Bop 找回舊卡並補上營業時間'],
    ['step-3-visited.jpg','產品示例 · 記下造訪','吃完以後傳回拉麵照片，卡片上多了一次造訪紀錄'],
    ['step-4-list.jpg','產品示例 · 街區清單','永康街的店家清單和地圖，能按想去和去過篩選']
  ]);
  gallery('.lot-scenes',[
    ['lot-chief.png','空地實機 · 里長伯','里長伯根據目前缺少的材料，提醒大家喝完的杯子不要丟'],
    ['lot-seat.jpg','空地實機 · 坐一下','角色坐在倒扣的外帶杯上，對話框顯示留下杯子的玩家稱號']
  ]);
  gallery('.k-scenes',[
    ['house.jpg','開發版實機 · 出牌前','四名室友分散在老公寓，玩家手上有一張布丁事件牌'],
    ['pudding.jpg','開發版實機 · 出牌後','阿哲和小晴在共用冰箱前爭執，畫面列出三步連鎖反應']
  ]);
  modal.addEventListener('click',e => { if(e.target===modal) modal.close(); });
})();

(() => {
  const side = document.querySelector('.k-side');
  const toggle = side.querySelector('.k-toggle');
  const links = [...side.querySelectorAll('#chapters a')];
  const sections = links.map(link => document.querySelector(link.hash));
  const entry = document.body.dataset.entry;
  const routes = new Map([['home','AI 應用'],['fde','FDE'],['rd','AI 研發'],['fullstack','全端'],['creative','廣告與影片製作'],['game-dev','遊戲開發與技術美術']]);
  if (routes.has(entry)) {
    for (const back of document.querySelectorAll('.return,.back-to-entry')) {
      back.hash='knoome';
      back.textContent=entry==='game-dev' ? '← 遊戲開發與技術美術' : '← '+routes.get(entry)+' 作品';
    }
  }
  const collapse = () => toggle.setAttribute('aria-expanded','false');
  toggle.addEventListener('click',()=>toggle.setAttribute('aria-expanded',String(toggle.getAttribute('aria-expanded')!=='true')));
  side.addEventListener('click',e=>{ if(e.target.closest('a')) collapse(); });
  document.addEventListener('click',e=>{ if(!side.contains(e.target)) collapse(); });
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape' && toggle.getAttribute('aria-expanded')==='true'){
      collapse();
      toggle.focus();
    }
  });
  side.addEventListener('focusout',e=>{ if(e.relatedTarget && !side.contains(e.relatedTarget)) collapse(); });
  toggle.hidden=false;
  side.classList.add('ready');
  let selected;
  let queued = false;
  function update() {
    queued=false;
    const end = window.scrollY+innerHeight>=document.documentElement.scrollHeight-2;
    let active = 0;
    const edge = Math.min(164,innerHeight*.4);
    sections.forEach((section,i) => {
      if (end || section.querySelector('.k-tag').getBoundingClientRect().top < edge) active=i;
    });
    if (selected===active) return;
    selected=active;
    links.forEach((a,i)=>i===active ? a.setAttribute('aria-current','location') : a.removeAttribute('aria-current'));
  }
  function schedule(){
    if(!queued) requestAnimationFrame(update);
    queued=true;
  }
  window.addEventListener('scroll',schedule,{passive:true});
  window.addEventListener('resize',schedule);
  window.addEventListener('load',schedule);
  window.addEventListener('hashchange',schedule);
  schedule();
})();

// Share the public destinations even from an offline copy of the portfolio.
(() => {
  const copy = document.querySelector('.copy-play');
  const status = document.querySelector('.play-status');
  const manual = document.querySelector('#manual-copy');
  const village = document.getElementById('village-link');
  const games = [...document.querySelectorAll('.play-grid .play-link')];
  copy.hidden = false;
  copy.addEventListener('click', async () => {
    const text = [
      'knoome｜一吋里與溜搭遊戲試玩',
      '一吋里　' + village.href,
      ...games.map(game => game.querySelector('b').textContent + '　' + game.href)
    ].join('\n');
    try {
      await navigator.clipboard.writeText(text);
      manual.hidden = true;
      status.textContent = '已複製一吋里與八款遊戲各自的試玩連結。';
    } catch {
      status.textContent = '請複製下方的試玩資訊。';
      manual.value = text;
      manual.hidden = false;
      manual.focus();
      manual.select();
    }
  });
})();
