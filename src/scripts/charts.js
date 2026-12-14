// Turns a Markdown table into a horizontal bar chart, with the table one click away in a popup.
// In a post, wrap the table in a div (blank lines around the table so Markdown still parses it):
//
//   <div class="chart" data-title="Loudness by frequency (dB)">
//
//   | Frequency | Old base | New base |
//   |---|---|---|
//   | 100 Hz | −22 dB | −18 dB |
//
//   </div>
//
// Column 1 is the row label. Every other column with numbers becomes a series (bars in one colour).
// Cells can be "−22 dB", "+9", "0 to +4 dB" (drawn as a floating bar), or "66 / 66" with
// data-percent (drawn as a share of 100%). Anything else ("—") counts as no data.
// Without JavaScript the plain table stays, so nothing is lost.

const num = (s) => parseFloat(s.replace(/−/g, '-').replace(/,/g, ''));

function parse(text, percent) {
  const t = text.replace(/−/g, '-').trim();
  let m;
  if ((m = t.match(/^([+-]?\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)/))) {
    const v = (num(m[1]) / num(m[2])) * (percent ? 100 : 1);
    return { lo: Math.min(0, v), hi: Math.max(0, v), v };
  }
  if ((m = t.match(/^([+-]?\d+(?:\.\d+)?)\s*to\s*([+-]?\d+(?:\.\d+)?)/))) {
    const a = num(m[1]), b = num(m[2]);
    return { lo: Math.min(a, b), hi: Math.max(a, b), range: true };
  }
  if ((m = t.match(/^([+-]?\d+(?:\.\d+)?)/))) {
    const v = num(m[1]);
    return { lo: Math.min(0, v), hi: Math.max(0, v), v };
  }
  return null;
}

function niceStep(span, whole) {
  const raw = span / 5, p = 10 ** Math.floor(Math.log10(raw));
  return [1, 2, 2.5, 5, 10].map((k) => k * p).filter((s) => !whole || Number.isInteger(s)).find((s) => span / s <= 6) || Math.max(1, p * 10);
}

const el = (tag, cls, text) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = text;
  return e;
};

function build(box) {
  const table = box.querySelector('table');
  if (!table) return;
  const percent = box.hasAttribute('data-percent');
  const heads = [...table.querySelectorAll('thead th')].map((th) => th.textContent.trim());
  const rows = [...table.querySelectorAll('tbody tr')].map((tr) => [...tr.children].map((td) => td.textContent.trim()));
  const cols = heads.map((_, i) => i).filter((i) => i > 0 && rows.some((r) => r[i] && parse(r[i], percent)));
  if (!cols.length) return;

  const cells = rows.map((r) => cols.map((i) => (r[i] ? parse(r[i], percent) : null)));
  const all = cells.flat().filter(Boolean);
  let min = Math.min(0, ...all.map((c) => c.lo)), max = Math.max(0, ...all.map((c) => c.hi));
  if (percent) { min = 0; max = 100; }
  const whole = !percent && all.every((c) => Number.isInteger(c.lo) && Number.isInteger(c.hi));
  const step = niceStep(max - min || 1, whole);
  min = Math.floor(min / step) * step; max = Math.ceil(max / step) * step;
  const x = (v) => ((v - min) / (max - min)) * 100;
  const unit = box.dataset.unit || (percent ? '%' : '');
  const title = box.dataset.title || heads.slice(1).join(', ');

  const fig = el('figure', 'chart-fig');
  const head = el('div', 'chart-head');
  head.append(el('p', 'chart-title', title));
  if (cols.length > 1) {
    const legend = el('ul', 'chart-legend');
    cols.forEach((c, k) => {
      const li = el('li');
      li.append(el('span', `chart-key s${k + 1}`), document.createTextNode(heads[c]));
      legend.append(li);
    });
    head.append(legend);
  }
  fig.append(head);

  const plot = el('div', 'chart-plot');
  plot.setAttribute('role', 'img');
  plot.setAttribute('aria-label', `${title}. ` + rows.map((r) => r[0] + ': ' + cols.map((c) => `${heads[c]} ${r[c] && r[c] !== '—' ? r[c] : 'not tested'}`).join(', ')).join('; '));
  const hasNeg = min < 0, hasPos = max > 0;
  plot.style.setProperty('--pad-l', hasNeg ? '4.2rem' : '0px');
  plot.style.setProperty('--pad-r', hasPos ? '4.2rem' : '0px');

  const grid = el('div', 'chart-grid');
  const axis = el('div', 'chart-axis');
  for (let v = min; v <= max + 1e-9; v += step) {
    const g = el('span', v === 0 ? 'zero' : '');
    g.style.left = x(v) + '%';
    grid.append(g);
    const t = el('span', '', (v > 0 && !percent && min < 0 ? '+' : '') + +v.toFixed(2) + (unit ? (unit === '%' ? '%' : ' ' + unit) : ''));
    t.style.left = x(v) + '%';
    axis.append(t);
  }
  plot.append(grid);

  const tip = el('div', 'chart-tip');
  tip.hidden = true;

  rows.forEach((r, ri) => {
    const row = el('div', 'chart-row');
    row.append(el('div', 'chart-label', r[0]));
    cols.forEach((c, k) => {
      const line = el('div', 'chart-line');
      const d = cells[ri][k];
      const label = (r[c] || '').replace(/\*\*/g, '');
      const inner = el('div', 'chart-inner');
      if (d) {
        const bar = el('span', `chart-bar s${k + 1}` + (d.range ? ' range' : d.lo >= 0 ? ' pos' : ' neg'));
        bar.style.left = x(d.lo) + '%';
        bar.style.width = Math.max(0.6, x(d.hi) - x(d.lo)) + '%';
        const val = el('span', 'chart-val', label);
        if (d.hi > 0 || d.range || d.lo >= 0) { val.style.left = `calc(${x(d.hi)}% + 6px)`; }
        else { val.style.right = `calc(${100 - x(d.lo)}% + 6px)`; val.classList.add('left'); }
        inner.append(bar, val);
      } else {
        const val = el('span', 'chart-val none', label && label !== '—' ? label : 'not tested');
        val.style.left = x(0) + '%';
        inner.append(val);
      }
      line.append(inner);
      const say = `${r[0]} · ${cols.length > 1 ? heads[c] + ': ' : ''}${label && label !== '—' ? label : 'not tested'}`;
      line.addEventListener('pointerenter', () => { tip.textContent = say; tip.hidden = false; });
      line.addEventListener('pointermove', (e) => {
        const b = fig.getBoundingClientRect();
        tip.style.left = Math.min(e.clientX - b.left + 12, b.width - tip.offsetWidth - 4) + 'px';
        tip.style.top = e.clientY - b.top - 36 + 'px';
      });
      line.addEventListener('pointerleave', () => { tip.hidden = true; });
      row.append(line);
    });
    plot.append(row);
  });
  plot.append(axis);
  fig.append(plot, tip);

  const foot = el('div', 'chart-foot');
  const btn = el('button', 'chart-btn', 'See the numbers');
  btn.type = 'button';
  foot.append(btn);
  fig.append(foot);

  const dlg = el('dialog', 'chart-dialog');
  dlg.setAttribute('aria-label', title);
  const close = el('button', 'chart-close', '×');
  close.type = 'button';
  close.setAttribute('aria-label', 'Close');
  dlg.append(close, el('p', 'chart-title', title), table);
  btn.addEventListener('click', () => dlg.showModal());
  close.addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });

  box.replaceChildren(fig, dlg);
  box.classList.add('chart-ready');
}

document.querySelectorAll('.prose .chart').forEach(build);
