// The initial HTML shows the first example even without JavaScript.
for (const example of document.querySelectorAll('[data-example]')) {
  const isFile = example.dataset.example === 'files';
  const controls = example.querySelector('.arch-switch');
  const fields = Array.from(example.querySelectorAll('[data-part]'));
  const initial = fields.map(el => [el.firstChild.textContent, el.querySelector('span')?.textContent]);
  const alternate = isFile ? [
    ['B 版', '算出檔案的 SHA-256'],
    ['版本相符', '雜湊與合計都來自 B 版'],
    ['兩次讀到的都是 B 版，日後用雜湊就能核對這次通過的檔案。']
  ] : [
    ['訂單 B', '另外預扣 7 點'],
    ['14 點', '2 筆任務，2 次預扣'],
    ['使用者要再做一支，內容相同也要給新訂單編號。這次應該再建立一筆任務。']
  ];
  const buttons = Array.from(controls.querySelectorAll('button'));
  buttons.forEach((button, index) => button.addEventListener('click', () => {
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    const values = index === 0 ? initial : alternate;
    fields.forEach((field, i) => {
      field.firstChild.textContent = values[i][0];
      if (values[i][1]) field.querySelector('span').textContent = values[i][1];
      field.classList.toggle('arch-warn', isFile && index === 0 && field.dataset.part === 'last');
    });
  }));
  controls.hidden = false;
}
