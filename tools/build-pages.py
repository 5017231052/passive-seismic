"""Writes the page of every language (en/index.html, id/index.html, …) and the start page index.html.

Run it from any folder after changing a script, a style or the lists below:

    python3 tools/build-pages.py

It also stamps every link to a script or style with a version (?v=…), so that a browser
never mixes files from before and after a change.
"""

import hashlib
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SITE = 'https://5017231052.github.io/passive-seismic/'
KATEX = 'https://cdn.jsdelivr.net/npm/katex@0.19.4/dist/katex.min'

# code: (own name, title, description)
LANGUAGES = {
    'en': (
        'English',
        'ANT and ANAT explained',
        'Interactive lessons on passive seismology, from what a wave is to ambient noise tomography (ANT) and attenuation tomography (ANAT).',
    ),
    'id': (
        'Bahasa Indonesia',
        'Penjelasan ANT dan ANAT',
        'Pelajaran interaktif seismologi pasif, dari pengertian gelombang sampai ambient noise tomography (ANT) dan ambient noise attenuation tomography (ANAT).',
    ),
    'ar': (
        'العربية',
        'شرح ANT و ANAT',
        'دروس تفاعلية في الزلزالية السلبية، من معنى الموجة إلى التصوير المقطعي بالضوضاء المحيطة (ANT) والتصوير المقطعي للتوهين (ANAT).',
    ),
    'pt': (
        'Português',
        'ANT e ANAT explicados',
        'Lições interativas de sísmica passiva, do que é uma onda até a tomografia de ruído ambiental (ANT) e a tomografia de atenuação (ANAT).',
    ),
    'es': (
        'Español',
        'ANT y ANAT explicados',
        'Lecciones interactivas de sísmica pasiva, desde qué es una onda hasta la tomografía de ruido ambiental (ANT) y la tomografía de atenuación (ANAT).',
    ),
    'nl': (
        'Nederlands',
        'ANT en ANAT uitgelegd',
        'Interactieve lessen over passieve seismologie, van wat een golf is tot tomografie met omgevingsruis (ANT) en dempingstomografie (ANAT).',
    ),
    'de': (
        'Deutsch',
        'ANT und ANAT erklärt',
        'Interaktive Lektionen zur passiven Seismologie, von der Frage, was eine Welle ist, bis zur Tomographie mit Umgebungsrauschen (ANT) und zur Dämpfungstomographie (ANAT).',
    ),
    'is': (
        'Íslenska',
        'ANT og ANAT útskýrt',
        'Gagnvirkar lexíur um óvirka skjálftafræði, frá því hvað bylgja er til sneiðmyndunar með bakgrunnssuði (ANT) og deyfingarsneiðmyndunar (ANAT).',
    ),
}

# Order matters: a later style wins, and a script can use what an earlier one defines.
STYLES = """
tokens base layout controls frame posters
pages/home pages/methods pages/field
motion pages/math languages devices
""".split()

SCRIPTS = {
    'text': """
        text/language text/formulas
    """,
    'building blocks and frame': """
        ui/markup ui/frame
    """,
    'physics': """
        physics/random physics/surface-waves physics/tomography physics/virtual-source physics/coda
        physics/layered-earth physics/fourier physics/noise-records physics/depth-kernels
    """,
    'drawing, controls and navigation': """
        ui/colors ui/canvas ui/animation ui/motion ui/sliders ui/buttons ui/drag ui/pages ui/menu
        ui/paint-lab
    """,
    'home page': """
        pages/home/island pages/home/1-arrival-time pages/home/2-wave-anatomy pages/home/3-wave-types
        pages/home/4-seismometer pages/home/5-inside-the-earth pages/home/6-rock
        pages/home/7-noise-makers pages/home/8-virtual-earthquake pages/home/choose-a-method
    """,
    'Basics page': """
        pages/basics/tools pages/basics/intro pages/basics/1-locate pages/basics/2-speed
        pages/basics/3-surface-waves pages/basics/4-sensor pages/basics/5-inside-the-earth
        pages/basics/6-attenuation pages/basics/7-noise pages/basics/8-virtual-earthquake
        pages/basics/terms
    """,
    'ANT page': """
        pages/ant/1-network pages/ant/2-workflow pages/ant/3-prepare pages/ant/4-correlate
        pages/ant/5-directions pages/ant/6-stack pages/ant/7-reach pages/ant/8-dispersion
        pages/ant/9-map pages/ant/10-depth pages/ant/11-plan
    """,
    'ANAT page': """
        pages/anat/cracks pages/anat/1-energy-packets pages/anat/2-three-losses
        pages/anat/3-quality-factor pages/anat/4-fluid pages/anat/5-coda pages/anat/6-checks
        pages/anat/7-kernel pages/anat/8-map pages/anat/9-depth pages/anat/10-interpretation
        pages/anat/11-problems
    """,
    'The Math': """
        pages/math/tools pages/math/equations/01-arrival-time pages/math/equations/02-wavelength
        pages/math/equations/03-rock-speed pages/math/equations/04-sensor-response
        pages/math/equations/05-ray-parameter pages/math/equations/06-quality-factor
        pages/math/equations/07-delay-and-angle pages/math/equations/08-running-mean
        pages/math/equations/09-correlation pages/math/equations/10-signal-and-noise
        pages/math/equations/11-gaussian-filter pages/math/equations/12-travel-time-integral
        pages/math/equations/13-inversion pages/math/equations/14-coda-decay
        pages/math/equations/15-kernels pages/math/layout pages/math/board-tools
        pages/math/growing-board pages/math/finished-board
    """,
    'field studies': """
        pages/field/1-section pages/field/2-studies pages/field/3-limits
    """,
    'list of sources, after all pages': """
        sources
    """,
}

ICON = (
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 34 34'%3E"
    "%3Crect width='34' height='34' rx='6' fill='%2314140f'/%3E"
    "%3Cpath d='M3 17h4l3-8 4 18 4-21 4 19 3-8h6' fill='none' stroke='%23f6d51f' stroke-width='3'/%3E%3C/svg%3E"
)

LANGUAGE_PAGE = """<!DOCTYPE html>
<html lang="{code}" dir="{direction}" data-page="home">
<head>
<meta charset="utf-8">
<title>{title}</title>
<meta name="description" content="{description}">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{description}">
<meta property="og:type" content="website">

<link rel="canonical" href="{site}{code}/">
{alternates}
<link rel="alternate" hreflang="x-default" href="{site}">
<link rel="icon" href="{icon}">

<meta name="viewport" content="width=device-width,initial-scale=1">
<script>
  // a phone that asks for the desktop site gets the laptop design
  const isSmallTouchScreen = navigator.maxTouchPoints && Math.min(screen.width, screen.height) < 600;
  if (isSmallTouchScreen && !/Mobi|Android|iPhone/.test(navigator.userAgent)) {{
    document.querySelector('meta[name=viewport]').content = 'width=1100';
  }}
</script>

<link rel="stylesheet" href="https://fonts.googleapis.com/css2?{fonts}&display=swap">
<link rel="stylesheet" href="{katex}.css" integrity="sha384-nlzWi9YwcXO4IOKWHnKc+U6Uh754Ql8KWUBUwJPgFpqCR0ChfpE448iLCZAkLg3z" crossorigin="anonymous">
{styles}
</head>
<body>
<script src="{katex}.js" integrity="sha384-thazbaCpP+I6tVPDyFZFqjnu9Pqd1h2QBusTc8yYsmRgA5X1x4igiZRq5vt5BxU5" crossorigin="anonymous"></script>
{scripts}
<script>startSite()</script>
</body>
</html>
"""

START_PAGE = """<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>{title}</title>
<meta name="description" content="{description}">
<meta name="viewport" content="width=device-width,initial-scale=1">
<script>
  // Opens the language read last time, or the browser's language, or English.
  // Old links keep their section.
  const available = {codes};
  let last;
  try {{
    last = localStorage.getItem('lang');
  }} catch {{}}
  const wanted = [last, ...navigator.languages.map(tag => tag.slice(0, 2))];
  const chosen = wanted.find(code => available.includes(code)) || 'en';
  location.replace(chosen + '/' + location.hash);
</script>
</head>
<body>
<ul>
{links}
</ul>
</body>
</html>
"""


def version():
    """A short fingerprint of all scripts and styles."""
    files = sorted([*ROOT.glob('js/**/*.js'), *ROOT.glob('css/**/*.css')])
    return hashlib.sha256(b''.join(file.read_bytes() for file in files)).hexdigest()[:8]


def script_tags(code, stamp):
    def tag(name):
        path = f'js/{name}.js'
        assert (ROOT / path).exists(), f'{path} is listed but does not exist'
        return f'<script src="../{path}?v={stamp}"></script>'

    # English and Indonesian stand in the code itself, the others have a file of translations
    lines = [] if code in ('en', 'id') else ['<!-- translations -->', tag(f'i18n/{code}')]
    for group, names in SCRIPTS.items():
        lines += ['', f'<!-- {group} -->', *(tag(name) for name in names.split())]
    return '\n'.join(lines).strip()


def language_page(code, stamp):
    _, title, description = LANGUAGES[code]
    fonts = 'family=Archivo:wdth,wght@62..125,400..800&family=STIX+Two+Text:ital@1'
    if code == 'ar':
        fonts += '&family=Noto+Sans+Arabic:wght@400..800'
    return LANGUAGE_PAGE.format(
        code=code,
        direction='rtl' if code == 'ar' else 'ltr',
        title=title,
        description=description,
        site=SITE,
        icon=ICON,
        katex=KATEX,
        fonts=fonts,
        alternates='\n'.join(
            f'<link rel="alternate" hreflang="{other}" href="{SITE}{other}/">' for other in LANGUAGES
        ),
        styles='\n'.join(
            f'<link rel="stylesheet" href="../css/{name}.css?v={stamp}">' for name in STYLES
        ),
        scripts=script_tags(code, stamp),
    )


def start_page():
    _, title, description = LANGUAGES['en']
    return START_PAGE.format(
        title=title,
        description=description,
        codes=json.dumps(list(LANGUAGES)),
        links='\n'.join(
            f'<li><a href="{code}/" lang="{code}">{name}</a></li>'
            for code, (name, *_) in LANGUAGES.items()
        ),
    )


def main():
    listed = {f'{name}.js' for names in SCRIPTS.values() for name in names.split()}
    present = {str(file.relative_to(ROOT / 'js')) for file in ROOT.glob('js/**/*.js')}
    forgotten = {name for name in present - listed if not name.startswith('i18n/')}
    assert not forgotten, f'not in SCRIPTS: {sorted(forgotten)}'

    stamp = version()
    for code in LANGUAGES:
        folder = ROOT / code
        folder.mkdir(exist_ok=True)
        (folder / 'index.html').write_text(language_page(code, stamp), encoding='utf-8')
    (ROOT / 'index.html').write_text(start_page(), encoding='utf-8')
    print(f'{len(LANGUAGES)} pages written, version {stamp}')


if __name__ == '__main__':
    main()
