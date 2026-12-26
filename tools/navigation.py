"""Render the shared navigation into plain HTML. No build or JS needed when serving."""
import argparse
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[1]
ROLES = {
    "home": ("AI 應用", "AI Applications"),
    "rd": ("AI 研發", "AI Research"),
    "fde": ("FDE", "Forward Deployed Engineering"),
    "fullstack": ("全端", "Full Stack"),
    "creative": ("創意技術", "Creative Technology"),
    "game-dev": ("遊戲開發", "Game Development"),
}
MORE_ROLES = ("fullstack", "creative", "game-dev")


def navigation(root, view):
    english = view == "en"
    main_links, more_links = [], []
    for route, (name, title) in ROLES.items():
        current = ' aria-current="page"' if view == route else ''
        href = root + ('' if route == 'home' else route + '/') + 'index.html'
        label = f' aria-label="{title} (Chinese)"' if english else ''
        link = f'<a data-route="{route}" href="{href}" title="{title}"{label}{current}>{name}</a>'
        if route in MORE_ROLES:
            more_links.append('          ' + link)
        else:
            main_links.append('      ' + link)
    picker_label = ROLES[view][0] if view in MORE_ROLES else '其他方向'
    picker_hint = ' aria-label="其他方向 · Other roles (Chinese)"' if english else ''
    selected = ' aria-current="page"' if english else ''
    nav_label = 'Roles in Chinese' if english else '作品方向'
    contact = 'Contact' if english else '聯絡我'
    return '\n'.join([
        '<header class="site-head">',
        '  <div class="wrap">',
        f'    <a class="site-name" href="{root}index.html"><span lang="zh-Hant">陳凱法</span> Kai Chen</a>',
        f'    <nav class="site-roles" lang="zh-Hant" aria-label="{nav_label}">',
        *main_links,
        '      <details class="role-picker">',
        f'        <summary{picker_hint}><span>{picker_label}</span></summary>',
        '        <div class="role-options">',
        *more_links,
        '        </div>',
        '      </details>',
        '    </nav>',
        '    <div class="site-actions">',
        f'      <a data-route="en" lang="en" hreflang="en" href="{root}en/index.html" title="Selected work in English"{selected}>English</a>',
        f'      <a href="mailto:synvoke@gmail.com">{contact} ↗</a>',
        '    </div>',
        '  </div>',
        '</header>',
    ])


def render(path):
    html = path.read_text(encoding="utf-8")
    view = path.parent.name if path.parent != ROOT else 'home'
    root = '../../' if path.parent.parent == ROOT / 'cases' else './' if view == 'home' else '../'
    body = re.search(r'<body\b[^>]*>', html)[0]
    if f'data-view="{view}"' not in body or f'data-root="{root}"' not in body:
        raise ValueError(f'Check route metadata in {path}')
    up = 'Back to top' if view == 'en' else '回頁首'
    end = (f'<footer class="wrap signoff" id="contact"><p>Kai Chen</p>'
           f'<a href="mailto:synvoke@gmail.com">synvoke@gmail.com</a>'
           f'<a href="https://github.com/fagemx">GitHub ↗</a><a href="#top">{up} ↑</a></footer>')
    out, headers = re.subn(r'<header class="site-head">.*?</header>', navigation(root, view), html, flags=re.S)
    out, footers = re.subn(r'<footer class="wrap signoff" id="contact">.*?</footer>', end, out, flags=re.S)
    if (headers, footers) != (1, 1):
        raise ValueError(f'Expected one site header and footer in {path}')
    return html, out


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true', help='Fail on drift without editing files')
    opts = parser.parse_args()
    pages = [ROOT / 'index.html'] + sorted(ROOT.glob('*/index.html')) + sorted(ROOT.glob('cases/*/index.html'))
    changes = 0
    for page in pages:
        before, after = render(page)
        if before != after:
            changes += 1
            print(page.relative_to(ROOT))
            if not opts.check:
                page.write_text(after, encoding='utf-8', newline='\n')
    print(f'{len(pages)} pages, {changes} differences')
    raise SystemExit(int(opts.check and changes > 0))
