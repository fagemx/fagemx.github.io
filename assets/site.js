// Old links used route names and project slugs in the fragment.
(() => {
  const body = document.body;
  const root = body.dataset.root;
  const view = body.dataset.view;
  const landings = ['fde','rd','fullstack'];
  function path(name) {
    return root + (name ? name + '/' : '') + (location.protocol === 'file:' ? 'index.html' : '');
  }
  function redirect() {
    const hash = location.hash;
    const oldCase = hash.match(/^#case-(edda|gstack|pgs)$/);
    if (oldCase) {
      const slug = {edda:'edda', gstack:'gstack-game', pgs:'pgs-mis'}[oldCase[1]];
      if (view !== slug) location.replace(path('cases/' + slug));
      return;
    }
    const legacy = hash.match(/^#\/(fde|rd|fullstack)\/?$/);
    const role = legacy ? legacy[1] : new URLSearchParams(location.search).get('route');
    if (landings.includes(role) && view !== role) {
      location.replace(path(role) + (legacy ? '' : hash));
    }
  }
  const selector = document.querySelector('.version');
  if (selector) {
    document.addEventListener('click', e => {
      if (!selector.contains(e.target)) selector.open = false;
    });
    selector.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        selector.open = false;
        selector.querySelector('summary').focus();
      }
    });
    selector.addEventListener('focusout', e => {
      if (e.relatedTarget && !selector.contains(e.relatedTarget)) selector.open = false;
    });
  }
  redirect();
  window.addEventListener('hashchange', redirect);
  const isLanding = view === 'home' || landings.includes(view);
  if (isLanding) {
    try { sessionStorage.setItem('portfolio-route',view); } catch {}
  } else {
    let last = '';
    try { last = sessionStorage.getItem('portfolio-route'); } catch {}
    const origin = new URLSearchParams(location.search).get('via');
    if (landings.includes(origin)) last = origin;
    if (landings.includes(last)) {
      document.querySelectorAll('[data-return]').forEach(link => {
        link.href = path(last) + link.dataset.return;
      });
    }
  }
  const sim = document.querySelector('.sim');
  if (!sim) return;
  // Example revisions, independent of the actual source files or schedule.
  const examples = [
    [[8,8,7,7],'同事改完製作表，本機也收到第 8 版。儀表板還在讀第 7 版，按重新整理也一樣。下一次排程才會把新內容整理進去。'],
    [[8,8,8,8],'排程讀到第 8 版，整理後發布。儀表板和代理現在都能查到新編號。'],
    [[8,7,7,7],'排程複製成功，讀到的卻是舊版。第一個差異出現在本機副本，先核對同步狀態，再用新增的素材編號驗收。']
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
      edit.querySelector('.explain').textContent = result + '。';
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
      return {label: task + ' · ' + limit + ' tokens', samples};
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
        text: total + ' 次中有 ' + count + ' 次達標。只計算完成時間與正文有無，答案品質需另外評估。'
      };
    });
  }
})();
