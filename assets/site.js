// Old links used route names and project slugs in the fragment.
(() => {
  const body = document.body;
  const root = body.dataset.root;
  const view = body.dataset.view;
  const landings = ['fde','rd','fullstack','creative','game-dev','en'];
  function path(name) {
    return root + (name ? name + '/' : '') + (location.protocol === 'file:' ? 'index.html' : '');
  }
  function redirect() {
    const hash = location.hash;
    const oldCase = hash.match(/^#case-(edda|gstack|pgs|character|channel|studio|delivery)$/);
    if (oldCase) {
      const slug = {
        edda:'edda',
        gstack:'gstack-game',
        pgs:'pgs-mis',
        character:'character-runtime',
        channel:'channel-studio',
        studio:'studio-hub',
        delivery:'agent-delivery'
      }[oldCase[1]];
      if (view !== slug) location.replace(path('cases/' + slug));
      return;
    }
    const legacy = hash.match(/^#\/(fde|rd|fullstack|creative|game-dev)\/?$/);
    const role = legacy ? legacy[1] : new URLSearchParams(location.search).get('route');
    if (landings.includes(role) && view !== role) {
      location.replace(path(role) + (legacy ? '' : hash));
    }
  }
  redirect();
  window.addEventListener('hashchange', redirect);
  const isLanding = view === 'home' || landings.includes(view);
  const validEntry = name => name === 'home' || landings.includes(name);
  let entry = view;
  if (!isLanding) {
    const via = new URLSearchParams(location.search).get('via');
    // A shared URL must work the same way in a fresh tab and after browsing the games.
    const defaults = new Map([
      ['artbench','fullstack'], ['studio-hub','fullstack'], ['okou','fullstack'],
      ['pgs-mis','fde'], ['zerofield','creative'], ['channel-studio','creative'],
      ['sentinel-ops','rd'], ['model-tuning','rd'], ['inference','rd'], ['agent-delivery','rd']
    ]);
    const chapters = new Map([
      ['#games','game-dev'], ['#village','game-dev'], ['#roommates','game-dev'],
      ['#play','game-dev'], ['#delivery','fde'], ['#claims','rd'], ['#receipts','fullstack']
    ]);
    const chapter = view === 'knoome' ? chapters.get(location.hash) : null;
    entry = validEntry(via) ? via : chapter || defaults.get(view) || 'home';
  }
  body.dataset.entry = entry;
  const track = ['creative','game-dev'].includes(entry) ? 'creative' : 'engineering';
  document.querySelectorAll('[data-track-only]').forEach(el => {
    el.hidden = el.dataset.trackOnly !== track;
  });
  if (!isLanding) {
    // Readers arriving at a chapter may have skipped the introduction.
    // Add one link at load time only. knoome already has a pinned index.
    const chapter = document.getElementById(location.hash.slice(1));
    if (view !== 'knoome' && chapter?.matches('main.story section')) {
      const overview = document.createElement('a');
      const name = document.querySelector('main.story h1').firstChild.textContent.split('｜')[0].trim();
      overview.className = 'case-overview';
      overview.href = '#top';
      overview.textContent = entry === 'en' ? '↑ About ' + name : '↑ ' + name + ' 專案簡介';
      // Keep side-by-side layouts intact by reusing the caption above the heading.
      const caption = chapter.querySelector('.ad-label, .bench-label, .growth-kicker');
      (caption || chapter).prepend(overview);
    }
    // Keep the selected route when opening a related case in a new tab.
    const casesRoot = new URL(root + 'cases/',location.href);
    document.querySelectorAll('a[href^="../"]').forEach(a => {
      const url = new URL(a.href);
      if (url.pathname.startsWith(casesRoot.pathname) && /\/(?:index\.html)?$/.test(url.pathname) && !url.searchParams.has('via')) {
        url.searchParams.set('via',entry);
        a.href = url.href;
      }
    });
    const active = document.querySelector('.site-head [data-route="' + entry + '"]');
    active.setAttribute('aria-current', 'location');
    // Named cards take precedence. The four engineering directories have a row
    // for every other case except the replenishment desk on the research page.
    const destinations = {
      home: {adfactory:'adfactory',artbench:'artbench','pgs-mis':'ad-growth',okou:'okou',
             replenishment:'replenishment',knoome:'knoome','character-runtime':'character-runtime',
             'sentinel-ops':'sentinel-ops',arch:'arch'},
      rd: {'model-tuning':'tuning','sentinel-ops':'sentinel-ops',arch:'arch',inference:'more-rd',
           knoome:'knoome',replenishment:'cases'},
      fde: {'pgs-mis':'cases',replenishment:'replenishment',knoome:'knoome',zerofield:'zerofield'},
      fullstack: {artbench:'cases','pgs-mis':'cases',adfactory:'cases','studio-hub':'studio',knoome:'knoome',
                  okou:'okou','channel-studio':'channel-studio'},
      creative: {adfactory:'adfactory',artbench:'artbench','channel-studio':'cases',zerofield:'zerofield',
                 'character-runtime':'work-character-runtime',conversapix:'work-conversapix',knoome:'knoome',
                 'pgs-mis':'work-pgs-mis','studio-hub':'work-studio-hub','gstack-game':'opensource'},
      'game-dev': {knoome:'knoome'},
      en: {adfactory:'adfactory',artbench:'artbench','pgs-mis':'ad-growth','studio-hub':'studio',okou:'opensource',
           'sentinel-ops':'sentinel-ops','character-runtime':'character-runtime','model-tuning':'model-tuning',
           arch:'arch',replenishment:'replenishment'}
    };
    const directory = ['home','rd','fde','fullstack'].includes(entry);
    const destination = destinations[entry][view] || (directory ? 'work-' + view : null);
    const label = entry === 'en' ? 'English portfolio' : active.textContent + ' 作品';
    document.querySelectorAll('[data-return]').forEach(link => {
      link.href = path(entry === 'home' ? '' : entry) + (destination ? '#' + destination : link.dataset.return);
      link.textContent = '← ' + label;
    });
    if (entry === 'en') document.documentElement.classList.add('from-en');

    // Offer one concrete continuation without changing the selected role.
    const related = {
      adfactory: ['channel-studio', 'Channel Studio · 改片頭時，哪些畫面能沿用？', 'Channel Studio · Recutting the opening with existing footage'],
      'channel-studio': ['zerofield', 'ZeroField Studio · 短劇只換一段，前後怎麼接？', 'ZeroField Studio · Reshooting a single scene'],
      zerofield: ['conversapix', 'ConversaPix · 換角色造型，保留選好的背景', 'ConversaPix · Changing the costume without redrawing the set'],
      conversapix: ['artbench', '片場工作檯 · 重畫分鏡，保留手改的台詞', 'Storyboard editor · Keeping dialogue when a shot changes'],
      artbench: ['adfactory', 'AdFactory · 重剪後，審片意見怎麼跟著鏡頭走？', 'AdFactory · Keeping review notes on the right frame'],
      'pgs-mis': ['okou', 'Okou · 少一天日報，整週用量重新算', 'Okou · What if a daily usage report is missing?'],
      okou: ['studio-hub', 'Studio Hub · 把點數留給排隊中的影片任務', 'Studio Hub · Reserving credits for concurrent video jobs'],
      'studio-hub': ['arch', 'Arch Skill · 影片送出逾時，再按一次會扣兩次嗎？', 'Arch Skill · Retrying a video order after a timeout'],
      arch: ['agent-delivery', '代理交付驗收 · 補交試算表，保留驗過的網頁', 'Delivery checks · Replacing a missing spreadsheet'],
      'agent-delivery': ['knoome', 'knoome · 確認助理真的排好了提醒', 'knoome · Checking whether a reminder was really saved'],
      knoome: ['character-runtime', 'Character Runtime · 玩家收回一句話，角色還記得嗎？', 'Character Runtime · What happens when a player retracts a line?'],
      'character-runtime': ['model-tuning', '角色記憶 · 誤報變少了，為什麼留下原模型？', 'Character memory · Why keep the original model?'],
      'model-tuning': ['inference', '地端推論工作台 · 等了 27 秒，對話框仍是空白', 'Local inference · Why the reply was blank after 27 seconds'],
      inference: ['sentinel-ops', 'SentinelOps · 模型逾時，變更單送出去了嗎？', 'SentinelOps · Did the request go through before the timeout?'],
      'sentinel-ops': ['edda', 'edda · 找到正確文件，為什麼還是沒拿到分數？', 'edda · When a correct match gets no credit'],
      edda: ['gstack-game', 'gstack-game · 找出企劃沒達標卻能交稿的原因', 'gstack-game · A game proposal that slipped past review'],
      'gstack-game': ['arch', 'Arch Skill · 有一條審查意見，後來撤回了', 'Arch Skill · Deciding which review findings to keep'],
      replenishment: ['pgs-mis', 'AD Growth · 同一張圖改了三種尺寸，週報算幾件？', 'AD Growth · Counting resized ads in a weekly report']
    };
    const next = document.querySelector('.story .next');
    if (next && related[view]) {
      const [slug, zh, en] = related[view];
      const link = next.querySelector('a:not([data-return])') || document.createElement('a');
      if (!link.hasAttribute('href')) link.href = path('cases/' + slug) + '?via=' + entry;
      link.className = 'case-related';
      link.hreflang = 'zh-Hant';
      const english = entry === 'en';
      link.lang = english ? 'en' : 'zh-Hant';
      const caption = document.createElement('span');
      caption.textContent = english ? 'Read next · in Chinese' : '延伸閱讀';
      const title = document.createElement('strong');
      title.textContent = (english ? en : zh) + '\u00a0→';
      link.replaceChildren(caption, title);
      next.append(link);
    }
  } else {
    // Give each directory row a stable fragment even if the list is reordered.
    document.querySelectorAll('#catalog li:not([id])').forEach(row => {
      const link = row.querySelector('a[href*="cases/"]');
      const item = link?.pathname.match(/\/cases\/([\w-]+)\/(?:index\.html)?$/);
      if (item) row.id = 'work-' + item[1];
    });
  }

  // Keep secondary roles visible when a shared case inherits its referring page.
  const picker = document.querySelector('.site-roles .role-picker');
  if (picker) {
    const trigger = picker.querySelector('summary');
    const selected = picker.querySelector('a[aria-current]');
    if (selected) trigger.querySelector('span').textContent = selected.textContent;
    const closeOutside = e => {
      if (picker.open && !picker.contains(e.target)) picker.open = false;
    };
    document.addEventListener('click', closeOutside, true);
    document.addEventListener('focusin', closeOutside);
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && picker.open) {
        e.preventDefault();
        picker.open = false;
        trigger.focus();
      }
    });
    window.addEventListener('pagehide', () => { picker.open = false; });
  }

  // Tabs, drawers and diagrams change height while a linked chapter is loading.
  // Re-align after layout settles, unless the visitor has already taken control.
  const initialHash = location.hash;
  const target = document.getElementById(initialHash.slice(1));
  const historyVisit = performance.getEntriesByType('navigation')[0]?.type === 'back_forward';
  if (target?.matches('main.story section, .portfolio main [id]') && !historyVisit && view !== 'knoome') {
    const controller = new AbortController();
    const stop = () => controller.abort();
    for (const event of ['wheel','touchstart','keydown','pointerdown','hashchange','pagehide']) {
      window.addEventListener(event, stop, {once:true, passive:true, signal:controller.signal});
    }
    window.addEventListener('load', async () => {
      await document.fonts.ready;
      requestAnimationFrame(() => {
        if (!controller.signal.aborted && initialHash === location.hash && target.getClientRects().length) {
          target.scrollIntoView({block:'start'});
        }
        stop();
      });
    }, {once:true, signal:controller.signal});
  }
  // Each poster is also a regular clip link if the dialog API is unavailable.
  const player = document.querySelector('#player');
  if (player && typeof player.showModal === 'function') {
    const films = [...document.querySelectorAll('.still')];
    const video = player.querySelector('video');
    const heading = player.querySelector('h2');
    let selected = 0;
    function play(index) {
      selected = (index + films.length) % films.length;
      const film = films[selected];
      heading.textContent = film.dataset.film;
      video.setAttribute('aria-label', film.dataset.film + '，前八秒，含中文字幕');
      video.poster = film.querySelector('img').src;
      video.src = film.href;
      if (!player.open) player.showModal();
      // Native controls stay visible if the browser declines automatic playback.
      video.play().catch(() => {});
    }
    films.forEach((film, i) => {
      film.setAttribute('aria-haspopup', 'dialog');
      film.addEventListener('click', e => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        play(i);
      });
    });
    player.querySelector('[data-next]').addEventListener('click', () => play(selected + 1));
    player.querySelector('[data-prev]').addEventListener('click', () => play(selected - 1));
    player.addEventListener('click', e => {
      if (e.target === player) player.close();
    });
    player.addEventListener('close', () => {
      video.pause();
      video.removeAttribute('src');
      video.load();
    });
  }
  const sim = document.querySelector('.sim');
  if (!sim) return;
  // Example revisions, independent of the actual source files or schedule.
  const examples = [
    [[8,8,7,7],'同事改完製作表，本機也收到第 8 版。儀表板還在讀第 7 版，按重新整理也看不到新編號。等下一輪排程跑完再查。'],
    [[8,8,8,8],'這輪排程讀到第 8 版。現在打開儀表板，或直接問助理，都查得到新編號。'],
    [[8,7,7,7],'原檔已經到第 8 版，本機還停在第 7 版。先讓 OneDrive 同步，再查一次那筆新編號。']
  ];
  const buttons = sim.querySelectorAll('button');
  function select(index) {
    const [versions, explanation] = examples[index];
    sim.querySelectorAll('dd').forEach((item, n) => {
      item.textContent = 'v' + versions[n];
      item.parentElement.classList.toggle('stale', versions[n] !== versions[0]);
    });
    buttons.forEach((button, n) => button.setAttribute('aria-pressed', String(n === index)));
    document.getElementById('outcome').textContent = explanation;
  }
  buttons.forEach((button, n) => button.addEventListener('click', () => select(n)));
  sim.querySelector('.actions').hidden = false;
  select(0);
})();

// Each example runs locally. The articles keep the evidence in HTML for no-script readers.
(() => {
  function selectOption(lab, update) {
    const options = lab.querySelector('.options');
    const buttons = [...options.querySelectorAll('button')];
    function select(i) {
      buttons.forEach((button, n) => button.setAttribute('aria-pressed', String(i === n)));
      update(i);
    }
    buttons.forEach((button, i) => button.addEventListener('click', () => select(i)));
    select(Math.max(0, buttons.findIndex(button => button.getAttribute('aria-pressed') === 'true')));
    options.hidden = false;
    lab.hidden = false;
  }
  const tuning = document.querySelector('#tuning-lab');
  if (tuning) {
    // Reuse the validation table so both views show the same counts.
    const rows = document.querySelector('#tuning-results tbody').rows;
    const meters = tuning.querySelectorAll('meter');
    selectOption(tuning, i => {
      const candidate = rows[i + 1].cells;
      [rows[0].cells, candidate].forEach((cells, n) => {
        const count = cells[1].textContent;
        meters[n].value = parseInt(count, 10);
        meters[n].nextElementSibling.textContent = count;
      });
      tuning.querySelector('.explain').textContent =
        candidate[0].textContent + ' 的一般請求通過 ' + candidate[2].textContent +
        '。另有 ' + candidate[3].textContent + '，微調後才開始誤稱付款成功或已經取得方案權益。';
    });
  }
  const ranking = document.querySelector('#ranking-lab');
  if (ranking) {
    const status = ranking.querySelector('.explain');
    const defaultText = status.textContent;
    selectOption(ranking, i => {
      ranking.querySelectorAll('.meters > div').forEach(row => {
        const count = Number(i ? row.dataset.two : row.dataset.first);
        row.querySelector('meter').value = count;
        row.querySelector('b').textContent = count + '/10';
      });
      status.textContent = i ? defaultText : '只看第一段時，向量檢索命中 5 題，比混合檢索多 1 題。';
    });
  }
  function showRows(lab, rows) {
    const lines = rows.map(([label, value]) => {
      const item = document.createElement('div');
      const name = document.createElement('span');
      const result = document.createElement('b');
      name.textContent = label;
      result.textContent = value;
      item.append(name, result);
      return item;
    });
    lab.querySelector('.breakdown').replaceChildren(...lines);
  }
  const edit = document.querySelector('#edit-lab');
  if (edit) {
    const grid = document.querySelector('#merge .data-grid');
    const rows = [...grid.querySelectorAll('tbody tr')];
    selectOption(edit, i => {
      const [change, check, result] = [...rows[i].cells].map(cell => cell.textContent);
      showRows(edit, [['送審後', change], ['逐格檢查', check]]);
      edit.querySelector('.explain').textContent = /[。！？]$/.test(result) ? result : result + '。';
    });
    grid.classList.add('print-table');
  }
  function slider(lab, compute) {
    const input = lab.querySelector('input');
    function update() {
      const {reading, rows, text} = compute(Number(input.value));
      lab.querySelector('.reading').textContent = reading;
      input.setAttribute('aria-valuetext', reading);
      showRows(lab, rows);
      lab.querySelector('.explain').textContent = text;
    }
    input.addEventListener('input', update);
    update();
    lab.hidden = false;
  }
  const usage = document.querySelector('#usage-lab');
  if (usage) {
    const records = [[8, 3000], [14, 5000]];
    slider(usage, start => {
      const included = records.filter(([hour]) => hour >= start);
      const ms = included.reduce((sum, [, time]) => sum + time, 0);
      const rows = records.map(([hour, time]) => [
        String(hour).padStart(2, '0') + ':00 · ' + time / 1000 + ' 秒',
        hour >= start ? '計入' : '排除'
      ]);
      return {
        reading: String(start).padStart(2, '0') + ':00',
        rows,
        text: '從所選時間起，到隔日零點前，共 ' + included.length + ' 筆、' + ms.toLocaleString('zh-TW') + ' 毫秒。'
      };
    });
  }
  const deadline = document.querySelector('#deadline-lab');
  if (deadline) {
    const groups = [...document.querySelectorAll('#results tbody tr')].map(tr => {
      const [task, limit, sizes, times] = [...tr.cells].map(cell => cell.textContent);
      const lengths = sizes.split('／').map(Number);
      const samples = times.split('／').map((time, n) => ({time: Number(time), size: lengths[n]}));
      return {label: task + '，' + limit + ' tokens', samples};
    });
    slider(deadline, seconds => {
      let total = 0, count = 0;
      const rows = groups.map(({label, samples}) => {
        const pass = samples.filter(({time, size}) => time <= seconds && size > 0).length;
        total += samples.length;
        count += pass;
        return [label, pass + ' / ' + samples.length];
      });
      return {
        reading: seconds + ' 秒',
        rows,
        text: total + ' 次裡有 ' + count + ' 次在時限內寫出了正文。這裡只看有沒有等到回答，還沒評對錯。'
      };
    });
  }
  // Labels, output fields and explanations stay together for each sample.
  function scenarios(id, states) {
    const lab = document.getElementById(id);
    if (!lab) return;
    selectOption(lab, i => {
      showRows(lab, states[i].rows);
      lab.querySelector('.explain').textContent = states[i].text;
    });
  }
  scenarios('reveal-lab', [
    {
      rows: [
        ['修錶師傅看得到', '錶停在三點十七分，內蓋有撬痕'],
        ['還沒給他的資料', '內蓋的刻字和後面三段線索'],
        ['劇情進度', '留在開場（first_reply）']
      ],
      text: '玩家一進門就問刻字，這時模型手上只有錶的外觀。'
    },
    {
      rows: [
        ['修錶師傅多看到', '第一段線索，錶蓋裡的刻字'],
        ['記錄員要附上', '符合條件的那句對話原文'],
        ['引文核對通過', '存下這一輪的進度，進入第二段']
      ],
      text: '這回合只給第一條線索。後面三段仍然留在伺服器。'
    },
    {
      rows: [
        ['玩家說的話', '「外公留下的」'],
        ['假設記錄員寫成', '「外公送我的」'],
        ['劇情進度', '留在第一段（evidence_not_in_turn）']
      ],
      text: '「留下」不一定是「送」。後端在這輪對話裡找不到記錄員引用的原句。'
    }
  ]);
  scenarios('coldopen-lab', [
    {
      rows: [
        ['前兩支', '蒙娜麗莎失竊、唐朝的冰窖'],
        ['第一句', '先交代故事發生的時間和地點']
      ],
      text: '從第三支開始，改成先講結局，再回頭交代事情的起因。'
    },
    {
      rows: [
        ['畫面', '取用原片後段的畫面，洪災這集剪了 5 秒'],
        ['聲音', '補一句旁白，再接回原來的故事']
      ],
      text: '這 11 支沿用原來的畫面。新旁白錄好後，程式重排字幕，再混一次音。'
    },
    {
      rows: [
        ['另外兩支', '賣掉艾菲爾鐵塔、宋朝的樹皮紙被'],
        ['補了什麼', '各做一個新的開場鏡頭']
      ],
      text: '這兩集的舊鏡頭單獨拿出來，講不清楚發生了什麼。新做的部分只有開頭。'
    }
  ]);
  scenarios('ledger-lab', [
    {
      rows: [
        ['錢包裡有 100 點', '50 筆任務同時各要 7 點'],
        ['排進佇列', '14 筆，另有 36 筆餘額不足'],
        ['最後餘額', '可用 2 點，凍結 98 點']
      ],
      text: '14 筆就用掉 98 點。剩下的 2 點不夠再接一筆。'
    },
    {
      rows: [
        ['同一筆送了 20 次', '每次都要求預扣 30 點'],
        ['實際預扣', '1 次，其餘 19 次收到第一次的結果'],
        ['最後餘額', '可用 70 點，凍結 30 點']
      ],
      text: '同一個請求編號如果改成扣 40 點，伺服器會拒絕。'
    },
    {
      rows: [
        ['第一筆預扣 50 點', '用了 35 點，退回 15 點'],
        ['第二筆預扣 20 點', '廠商回報用了 35 點，仍只收 20 點'],
        ['最後餘額', '可用 45 點，沒有凍結的點數']
      ],
      text: '使用者同意第二筆最多付 20 點，多出來的費用由服務端吸收。'
    },
    {
      rows: [
        ['接著用剩下的 45 點', '預扣 25 點，任務失敗'],
        ['同時送出 10 筆退款請求', '只退一次，共 25 點'],
        ['最後餘額', '回到 45 點，沒有凍結的點數']
      ],
      text: '這筆任務還沒結帳，可以退回預扣金額。已經結帳的任務走這條路會被拒絕。'
    }
  ]);
  scenarios('delivery-lab', [
    {
      rows: [
        ['代理回報「已完成」', '實際只交了 HTML 比較頁，少了 Excel'],
        ['佇列工作 vs 任務裁決', '檢查工作 succeeded ／ 任務退回 needs_fix（MISSING_SHEET）'],
        ['保留範圍', '比較頁已合格保留（kept: page），後續補件不再重驗']
      ],
      text: '背景檢查程式順利跑完只代表檢查完成，不代表代理交齊了委託內容。'
    },
    {
      rows: [
        ['代理回報「補好了」', '傳來一份空白的 .xlsx 試算表'],
        ['這次檢查的範圍', '只排入 sheet 檢查，直接沿用第一次合格的比較頁'],
        ['任務裁決', '再次退回 needs_fix（EMPTY_SHEET）']
      ],
      text: '已合格的比較頁不會被重跑，後端只針對缺漏的那份試算表退回。'
    },
    {
      rows: [
        ['代理回報「這次對了」', '試算表合計欄填 24，三列明細加總卻是 23'],
        ['任務裁決', '第三次未過，轉為待人工處理 needs_human（TOTAL_MISMATCH）'],
        ['先前成果', '第 1 次通過的比較頁仍保留可讀，不再自動無限重試']
      ],
      text: '連續三次交付不合格就停止自動重試，交由人工接手判斷。'
    },
    {
      rows: [
        ['對照：補交正確試算表', '三列金額與總額和第 1 次比較頁一致'],
        ['檢查範圍與結果', '只驗新交的 Excel 即轉為 accepted'],
        ['專案分工', '此為 Python 交付驗收原型；點數預扣與 MinIO 隔離在 Go 專案 studio-hub']
      ],
      text: '缺什麼就只補驗什麼，兩個佇列儲存庫各自驗證不同邊界。'
    }
  ]);
})();
