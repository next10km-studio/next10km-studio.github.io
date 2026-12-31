// Generates site/en, site/ko, site/index.html from one template. Run: node site/_tools/build.mjs
// Optional: SITE_URL=https://example.github.io/repo/ node site/_tools/build.mjs  (adds canonical + absolute og:image)
import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
let cfg = {};
try { cfg = JSON.parse(readFileSync(join(ROOT, '_tools', 'site.config.json'), 'utf8')); } catch { /* no config: placeholders */ }
const RAW_URL = process.env.SITE_URL || cfg.siteUrl || '';
const SITE_URL = RAW_URL.replace(/\/?$/, RAW_URL ? '/' : '');
const CONTACT = process.env.CONTACT_EMAIL || cfg.contactEmail || ''; // empty = placeholder shown
const PLAY = 'https://playgama.ai/play/bx4fwsc4e3sxys';
const YEAR = 2026;

const T = {
  en: {
    lang: 'en', htmlLang: 'en', name: 'English', other: 'ko', otherLabel: '한국어',
    title: 'NEXT10KM | Small games for the browser',
    desc: 'NEXT10KM is a small indie studio making web and mobile browser games. Play Fuse Slide now; Rift Guardian and CINDERWHEEL are on the road.',
    skip: 'Skip to content',
    nav: { games: 'Games', about: 'About', press: 'Press kit', contact: 'Contact' },
    themeLabel: 'Toggle light and dark theme', langLabel: 'Switch language to Korean',
    eyebrow: 'Indie game studio / web + mobile browser',
    lede: 'We make small games that open in a tab, and keep running toward the next one.',
    play: 'Play Fuse Slide', road: 'See the road',
    heroAlt: 'Fuse Slide: a purple board with colourful jellies and a fusing combo',
    laneL: 'KM 0', laneR: 'NEXT 10 KM',
    gamesH: 'Games', gamesKm: 'KM 01',
    fs: {
      tag: 'Out now', name: 'Fuse Slide', kind: 'Puzzle / Browser / Mobile + desktop',
      p1: 'Swipe jellies across the board and fuse the ones that share a colour. Walls, locks and arrows turn every board into a small puzzle of its own.',
      p2: 'Short levels, a satisfying pop on every fuse, one more try.',
      meta: 'Play in your browser on Playgama', cta: 'Play now', alt: 'Fuse Slide key art with a happy jelly character and a glowing fuse', alt2: 'Fuse Slide gameplay on a phone, level 24',
    },
    cw: { tag: 'Coming soon', name: 'CINDERWHEEL', p: 'A wagon carries the last ember down a road gone dark. Working title; the story and the road are still being laid.', alt: 'CINDERWHEEL key art: a glowing wagon, heroes and lava golems' },
    rg: { tag: 'In development', name: 'Rift Guardian', p: 'A 3D combat defense about growing stronger while the rift keeps pushing back.', alt: 'Rift Guardian emblem: a glowing rift cutting through rings' },
    onRoad: 'On the road',
    aboutH: 'About', aboutKm: 'KM 04',
    big: 'A small studio with one habit: finish the next ten kilometres.',
    about: [
      ['Small on purpose', 'NEXT10KM is a small independent studio. We make web and mobile browser games we would want to keep open in a tab.'],
      ['Instant', 'No install and no sign-up wall. A link, a tap, and the game is running on your phone or desktop.'],
      ['Finished, then polished', 'We care about the feel: how a swipe lands, how a reward pops. We ship the game, then keep running.'],
    ],
    pressH: 'Press kit', pressKm: 'KM 07',
    pressP: 'Logos, a fact sheet and screenshots for writers, streamers and platform teams. Free to use when covering our games.',
    pressCta: 'Open the press kit',
    contactH: 'Contact', contactKm: 'KM 09',
    contactP: 'Press, partnerships, or just a hello.',
    mailPh: 'contact email (to be announced)', mailNote: 'The contact address is not published yet.',
    footPrivacy: 'Privacy', footNoCookie: 'No cookies. No trackers.', footPress: 'Press kit', rights: `© ${YEAR} NEXT10KM`,
    press: {
      title: 'Press kit | NEXT10KM', desc: 'Logos, fact sheet and screenshots for NEXT10KM and its games.',
      h1: 'Press kit', intro: 'Everything you need to write about NEXT10KM. Please use the assets as provided and credit the studio.',
      factsH: 'Fact sheet',
      facts: [
        ['Studio', 'NEXT10KM'], ['What we do', 'Small indie studio making web and mobile browser games'],
        ['Released', 'Fuse Slide (puzzle), playable on Playgama'], ['In development', 'Rift Guardian (3D combat defense)'],
        ['Coming soon', 'CINDERWHEEL (working title)'], ['Website', 'This site'], ['Contact', null],
      ],
      logoH: 'Logo', logoP: 'Mark only, SVG. The wordmark is set in the site display type; do not stretch or recolour the mark.',
      darkL: 'Mark, dark', lightL: 'Mark, light',
      shotH: 'Screenshots', shotP: 'Click to open the full size. All images are from our own games.',
      shots: [
        ['fuse-slide-cover-1920.webp', 'fuse-slide-cover.webp', 'Fuse Slide key art (1920x1080)'],
        ['fuse-slide-gameplay-1080x1920.webp', 'fuse-slide-play.webp', 'Fuse Slide gameplay, portrait (1080x1920)'],
        ['fuse-slide-title-1080x1920.webp', 'fuse-slide-title.webp', 'Fuse Slide title screen, portrait (1080x1920)'],
        ['cinderwheel-keyart-1920.webp', 'cinderwheel-keyart.webp', 'CINDERWHEEL key art, working title (1920x1080)'],
      ],
      zipH: 'Download all', zipP: 'Logos, screenshots and fact sheet in one archive.', zip: 'Download press-kit.zip',
    },
    priv: {
      title: 'Privacy | NEXT10KM', desc: 'Privacy policy for the NEXT10KM website. No cookies, no trackers.',
      h1: 'Privacy', upd: `Last updated: ${YEAR}-12-31`,
      body: [
        ['Short version', ['This website does not use cookies, analytics, advertising or tracking scripts. It loads no fonts, scripts or images from other companies.']],
        ['What the site stores', ['One small preference, your light or dark theme choice, may be saved in your browser’s local storage under the key "n10-theme". It never leaves your device and you can clear it in your browser settings. Language is chosen by the link you click; nothing is saved.']],
        ['Hosting', ['The site is a static site hosted on GitHub Pages. Like any web host, GitHub may process technical data such as your IP address when your browser requests a page. See GitHub’s privacy statement for details. We do not receive or use that data.']],
        ['Links to other sites', ['Our games are played on third-party platforms, for example Playgama. Those platforms have their own privacy policies, cookies and advertising, which apply once you leave this site.']],
        ['Contact by email', ['If you write to us, we use your address and message only to reply. We do not share it.']],
        ['Changes', ['If this changes, the date above changes with it.']],
      ],
    },
    redirect: 'Choose your language',
  },
  ko: {
    lang: 'ko', htmlLang: 'ko', name: '한국어', other: 'en', otherLabel: 'EN',
    title: 'NEXT10KM | 브라우저에서 바로 즐기는 작은 게임',
    desc: 'NEXT10KM은 웹과 모바일 브라우저 게임을 만드는 소규모 인디 스튜디오입니다. 퓨즈 슬라이드를 지금 플레이하세요. 리프트 가디언과 CINDERWHEEL이 뒤를 잇습니다.',
    skip: '본문으로 건너뛰기',
    nav: { games: '게임', about: '소개', press: '프레스 키트', contact: '문의' },
    themeLabel: '라이트/다크 테마 전환', langLabel: '언어를 영어로 전환',
    eyebrow: '인디 게임 스튜디오 / 웹 + 모바일 브라우저',
    lede: '탭 하나로 열리는 작은 게임을 만들고, 다음 10km를 계속 달립니다.',
    play: 'Fuse Slide 플레이', road: '다음 길 보기',
    heroAlt: 'Fuse Slide: 보라색 보드 위에서 젤리들이 합쳐지는 장면',
    laneL: 'KM 0', laneR: 'NEXT 10 KM',
    gamesH: '게임', gamesKm: 'KM 01',
    fs: {
      tag: '출시', name: 'Fuse Slide', kind: '퍼즐 / 브라우저 / 모바일 + PC',
      p1: '젤리를 밀어 같은 색끼리 합치세요. 벽, 잠금, 화살표가 보드마다 새로운 작은 퍼즐을 만듭니다.',
      p2: '짧은 레벨, 합칠 때마다 터지는 손맛, 그리고 한 판만 더.',
      meta: 'Playgama에서 브라우저로 바로 플레이', cta: '지금 플레이', alt: '웃는 젤리 캐릭터와 반짝이는 퓨즈가 있는 Fuse Slide 키아트', alt2: '휴대폰으로 본 Fuse Slide 24레벨 플레이 화면',
    },
    cw: { tag: '출시 예정', name: 'CINDERWHEEL', p: '불씨를 실은 마차가 꺼진 길을 달립니다. 가제이며, 이야기와 길은 아직 만들어지는 중입니다.', alt: 'CINDERWHEEL 키아트: 빛나는 마차, 영웅들과 용암 골렘' },
    rg: { tag: '개발 중', name: 'Rift Guardian', p: '균열이 밀어붙일수록 더 강해지는 3D 전투 디펜스.', alt: 'Rift Guardian 엠블럼: 고리를 가르는 빛나는 균열' },
    onRoad: '달리는 중',
    aboutH: '소개', aboutKm: 'KM 04',
    big: '작은 스튜디오, 단 하나의 습관. 다음 10km를 끝까지 달린다.',
    about: [
      ['일부러 작게', 'NEXT10KM은 소규모 독립 스튜디오입니다. 우리가 탭에 계속 열어두고 싶은 웹과 모바일 브라우저 게임을 만듭니다.'],
      ['바로 시작', '설치도, 가입 장벽도 없습니다. 링크를 누르면 휴대폰이든 PC든 바로 게임이 시작됩니다.'],
      ['완성하고, 다듬고', '스와이프가 닿는 느낌, 보상이 터지는 순간까지 신경 씁니다. 게임을 내놓고, 다시 달립니다.'],
    ],
    pressH: '프레스 키트', pressKm: 'KM 07',
    pressP: '기자, 스트리머, 플랫폼 담당자를 위한 로고, 팩트 시트, 스크린샷입니다. 우리 게임을 소개할 때 자유롭게 사용하세요.',
    pressCta: '프레스 키트 열기',
    contactH: '문의', contactKm: 'KM 09',
    contactP: '보도, 제휴, 혹은 가벼운 인사도 좋습니다.',
    mailPh: '문의 메일 (추후 공지)', mailNote: '문의 메일 주소는 아직 공개되지 않았습니다.',
    footPrivacy: '개인정보 처리방침', footNoCookie: '쿠키 없음. 추적 없음.', footPress: '프레스 키트', rights: `© ${YEAR} NEXT10KM`,
    press: {
      title: '프레스 키트 | NEXT10KM', desc: 'NEXT10KM과 게임의 로고, 팩트 시트, 스크린샷.',
      h1: '프레스 키트', intro: 'NEXT10KM을 소개하는 데 필요한 자료입니다. 제공된 그대로 사용하고 스튜디오를 표기해 주세요.',
      factsH: '팩트 시트',
      facts: [
        ['스튜디오', 'NEXT10KM'], ['하는 일', '웹·모바일 브라우저 게임을 만드는 소규모 인디 스튜디오'],
        ['출시작', 'Fuse Slide (퍼즐), Playgama에서 플레이 가능'], ['개발 중', 'Rift Guardian (3D 전투 디펜스)'],
        ['출시 예정', 'CINDERWHEEL (가제)'], ['웹사이트', '이 사이트'], ['문의', null],
      ],
      logoH: '로고', logoP: '마크 단독, SVG 파일입니다. 워드마크는 사이트 표제 서체로 표기하며, 마크를 늘리거나 색을 바꾸지 마세요.',
      darkL: '마크 (다크)', lightL: '마크 (라이트)',
      shotH: '스크린샷', shotP: '클릭하면 원본 크기로 열립니다. 모두 자사 게임 화면입니다.',
      shots: [
        ['fuse-slide-cover-1920.webp', 'fuse-slide-cover.webp', 'Fuse Slide 키아트 (1920x1080)'],
        ['fuse-slide-gameplay-1080x1920.webp', 'fuse-slide-play.webp', 'Fuse Slide 플레이 화면, 세로 (1080x1920)'],
        ['fuse-slide-title-1080x1920.webp', 'fuse-slide-title.webp', 'Fuse Slide 타이틀 화면, 세로 (1080x1920)'],
        ['cinderwheel-keyart-1920.webp', 'cinderwheel-keyart.webp', 'CINDERWHEEL 키아트, 가제 (1920x1080)'],
      ],
      zipH: '전체 다운로드', zipP: '로고, 스크린샷, 팩트 시트를 한 파일로.', zip: 'press-kit.zip 다운로드',
    },
    priv: {
      title: '개인정보 처리방침 | NEXT10KM', desc: 'NEXT10KM 웹사이트 개인정보 처리방침. 쿠키 없음, 추적 없음.',
      h1: '개인정보 처리방침', upd: `최종 수정: ${YEAR}-12-31`,
      body: [
        ['요약', ['이 웹사이트는 쿠키, 분석 도구, 광고, 추적 스크립트를 사용하지 않습니다. 다른 회사의 서버에서 글꼴, 스크립트, 이미지를 불러오지 않습니다.']],
        ['사이트가 저장하는 것', ['라이트/다크 테마 선택값 하나가 브라우저 로컬 저장소("n10-theme" 키)에 저장될 수 있습니다. 이 값은 기기 밖으로 나가지 않으며 브라우저 설정에서 삭제할 수 있습니다. 언어는 누른 링크로 정해지며 아무것도 저장하지 않습니다.']],
        ['호스팅', ['이 사이트는 GitHub Pages에서 제공되는 정적 사이트입니다. 모든 웹 호스트와 마찬가지로 GitHub는 페이지를 요청할 때 IP 주소 등 기술 정보를 처리할 수 있으며, 자세한 내용은 GitHub 개인정보 처리방침을 참고하세요. 우리는 해당 정보를 받거나 사용하지 않습니다.']],
        ['외부 사이트 링크', ['게임은 Playgama 같은 외부 플랫폼에서 플레이됩니다. 해당 플랫폼으로 이동한 뒤에는 그 플랫폼의 개인정보 처리방침, 쿠키, 광고 정책이 적용됩니다.']],
        ['이메일 문의', ['문의 메일을 보내시면 답변 목적으로만 주소와 내용을 사용하며 제3자에게 제공하지 않습니다.']],
        ['변경', ['내용이 바뀌면 위 날짜도 함께 바뀝니다.']],
      ],
    },
    redirect: '언어를 선택하세요',
  },
};

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const arrow = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const themeInit = `<script>try{var t=localStorage.getItem('n10-theme');if(t==='light'||t==='dark')document.documentElement.setAttribute('data-theme',t)}catch(e){}</script>`;

function mail(c, cls) {
  return CONTACT ? `<a class="mail" href="mailto:${esc(CONTACT)}">${esc(CONTACT)}</a>` : `<span class="mail"><span class="ph">${esc(c.mailPh)}</span></span>`;
}

function head(c, { title, desc, depth, sub }) {
  const b = '../'.repeat(depth);
  const own = `${c.lang}/${sub}`;
  const og = SITE_URL ? `${SITE_URL}assets/img/og.png` : `${b}assets/img/og.png`;
  return `<!doctype html>
<html lang="${c.htmlLang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="color-scheme" content="light dark">
<meta name="theme-color" content="#f4f1ea" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#111316" media="(prefers-color-scheme: dark)">
${SITE_URL ? `<link rel="canonical" href="${SITE_URL}${own}">\n<link rel="alternate" hreflang="en" href="${SITE_URL}en/${sub}">\n<link rel="alternate" hreflang="ko" href="${SITE_URL}ko/${sub}">\n` : ''}<link rel="icon" href="${b}favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${b}apple-touch-icon.png">
<meta property="og:type" content="website">
<meta property="og:site_name" content="NEXT10KM">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:locale" content="${c.lang === 'ko' ? 'ko_KR' : 'en_US'}">
<meta property="og:image" content="${og}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
${themeInit}
<link rel="stylesheet" href="${b}assets/css/site.css">
</head>`;
}

function header(c, depth, sub) {
  const b = '../'.repeat(depth);
  const home = sub === '' ? '' : b; // index uses #anchors
  const idx = depth === 1 ? '' : '../';
  const a = (id) => `${idx}#${id}`;
  return `<body>
<a class="skip" href="#main">${c.skip}</a>
<div class="bar" aria-hidden="true"></div>
<header class="top"><div class="wrap">
<a class="brand" href="${idx || './'}" aria-label="NEXT10KM"><img src="${b}assets/logo/logo-mark.svg" alt="" width="32" height="32">NEXT10KM</a>
<nav class="nav" aria-label="Main">
<a href="${a('games')}">${c.nav.games}</a><a href="${a('about')}">${c.nav.about}</a><a href="${idx}press/">${c.nav.press}</a><a href="${a('contact')}">${c.nav.contact}</a>
</nav>
<div class="tools">
<a class="btn-s" href="${depth === 1 ? '../' + c.other + '/' + sub : '../../' + c.other + '/' + sub}" hreflang="${c.other}" lang="${c.other}" aria-label="${c.langLabel}">${c.otherLabel}</a>
<button class="btn-s" id="theme" type="button" aria-label="${c.themeLabel}" aria-pressed="false">&#9728;</button>
</div>
</div></header>`;
}

function footer(c, depth) {
  const idx = depth === 1 ? '' : '../';
  return `<footer class="foot"><div class="wrap">
<span>${c.rights}</span>
<span class="nocookie">${c.footNoCookie}</span>
<nav aria-label="Footer"><a href="${idx}press/">${c.footPress}</a><a href="${idx}privacy/">${c.footPrivacy}</a></nav>
</div></footer>
<script src="${'../'.repeat(depth)}assets/js/site.js" defer></script>
</body>
</html>
`;
}

function rail() {
  return `<div class="rail" aria-hidden="true"><i></i><b></b><output id="km">0.0 km</output></div>`;
}

function indexPage(c) {
  const b = '../';
  return head(c, { title: c.title, desc: c.desc, depth: 1, sub: '' }) + header(c, 1, '') + `
${rail()}
<main id="main">
<div class="hero">
<div class="wrap">
<div>
<p class="eyebrow">${c.eyebrow}</p>
<h1 class="mark" aria-label="NEXT10KM"><span aria-hidden="true">Next</span><span class="ten" aria-hidden="true">10<small>km</small></span></h1>
<p class="lede">${c.lede}</p>
<div class="cta"><a class="btn" href="${PLAY}" target="_blank" rel="noopener">${c.play} ${arrow}</a><a class="btn ghost" href="#games">${c.road}</a></div>
</div>
<div class="hero-art" aria-hidden="false">
<img class="phone b" src="${b}assets/img/fuse-slide-title.webp" alt="" width="540" height="960" loading="lazy">
<img class="phone" src="${b}assets/img/fuse-slide-play.webp" alt="${esc(c.fs.alt2)}" width="540" height="960" fetchpriority="high">
</div>
</div>
<div class="lane" aria-hidden="true"><span class="sign">${c.laneL}</span><span class="sign r">${c.laneR}</span></div>
</div>

<section id="games"><div class="wrap">
<div class="sec-h"><span class="km">${c.gamesKm}</span><h2>${c.gamesH}</h2></div>
<div class="feature">
<div class="shots rv"><img class="cover" src="${b}assets/img/fuse-slide-cover.webp" alt="${esc(c.fs.alt)}" width="1280" height="720" loading="lazy"><img class="ph2" src="${b}assets/img/fuse-slide-title.webp" alt="" width="540" height="960" loading="lazy"></div>
<div class="rv">
<span class="tag live">${c.fs.tag}</span>
<h3>${c.fs.name}</h3>
<p>${c.fs.p1}</p><p>${c.fs.p2}</p>
<p class="meta">${c.fs.kind}<br>${c.fs.meta}</p>
<a class="btn" href="${PLAY}" target="_blank" rel="noopener">${c.fs.cta} ${arrow}</a>
</div>
</div>
<div class="road-g">
<article class="cw rv"><img src="${b}assets/img/cinderwheel-keyart.webp" alt="${esc(c.cw.alt)}" width="1280" height="720" loading="lazy"><div class="in"><span class="tag soon">${c.cw.tag}</span><h3>${c.cw.name}</h3><p>${c.cw.p}</p></div></article>
<article class="rg rv">
<svg viewBox="0 0 160 160" fill="none" stroke="currentColor" stroke-width="3" aria-label="${esc(c.rg.alt)}" role="img"><circle cx="80" cy="80" r="70" opacity=".25"/><circle cx="80" cy="80" r="52" opacity=".5"/><circle cx="80" cy="80" r="34"/><path class="a" d="M92 6L66 62l24 8-30 40 22 6-18 38" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>
<span class="tag dev">${c.rg.tag}</span><h3>${c.rg.name}</h3><p>${c.rg.p}</p>
</article>
</div>
</div></section>

<section id="about"><div class="wrap">
<div class="sec-h"><span class="km">${c.aboutKm}</span><h2>${c.aboutH}</h2></div>
<div class="about">
<p class="big rv">${c.big}</p>
<ol class="rv">${c.about.map(([h, p]) => `<li><strong>${h}</strong>${p}</li>`).join('')}</ol>
</div>
</div></section>

<section id="press" class="band"><div class="wrap">
<div class="sec-h"><span class="km">${c.pressKm}</span><h2>${c.pressH}</h2></div>
<div class="band-in rv"><p>${c.pressP}</p><a class="btn" href="press/">${c.pressCta} ${arrow}</a></div>
</div></section>

<section id="contact"><div class="wrap">
<div class="sec-h"><span class="km">${c.contactKm}</span><h2>${c.contactH}</h2></div>
<div class="rv"><p>${c.contactP}</p>${mail(c)}${CONTACT ? '' : `<p class="note">${c.mailNote}</p>`}</div>
</div></section>
</main>
` + footer(c, 1);
}

function pressPage(c) {
  const p = c.press, b = '../../';
  const facts = p.facts.map(([k, v]) => `<dt>${k}</dt><dd>${v === null ? (CONTACT ? `<a href="mailto:${esc(CONTACT)}">${esc(CONTACT)}</a>` : `<span class="ph">${esc(c.mailPh)}</span>`) : v}</dd>`).join('');
  return head(c, { title: p.title, desc: p.desc, depth: 2, sub: 'press/' }) + header(c, 2, 'press/') + `
<main id="main" class="page"><div class="wrap">
<h1>${p.h1}</h1><p class="prose">${p.intro}</p>
<h2>${p.factsH}</h2><dl class="facts">${facts}</dl>
<h2>${p.logoH}</h2><p class="prose">${p.logoP}</p>
<div class="logos">
<figure><a href="${b}assets/logo/logo-mark.svg" download><img src="${b}assets/logo/logo-mark.svg" alt="NEXT10KM mark" width="120" height="120"></a><figcaption>${p.darkL} (SVG)</figcaption></figure>
<figure><a href="${b}assets/logo/logo-mark-light.svg" download><img src="${b}assets/logo/logo-mark-light.svg" alt="NEXT10KM mark, light" width="120" height="120"></a><figcaption>${p.lightL} (SVG)</figcaption></figure>
</div>
<h2>${p.shotH}</h2><p class="prose">${p.shotP}</p>
<div class="pgrid">${p.shots.map(([full, thumb, cap]) => `<figure><a href="${b}assets/press/${full}"><img src="${b}assets/img/${thumb}" alt="${esc(cap)}" loading="lazy"></a><figcaption>${cap}</figcaption></figure>`).join('')}</div>
</div></main>
` + footer(c, 2);
}

function privacyPage(c) {
  const p = c.priv;
  return head(c, { title: p.title, desc: p.desc, depth: 2, sub: 'privacy/' }) + header(c, 2, 'privacy/') + `
<main id="main" class="page"><div class="wrap prose">
<h1>${p.h1}</h1><p class="note">${p.upd}</p>
${p.body.map(([h, ps]) => `<h2>${h}</h2>${ps.map((t) => `<p>${t}</p>`).join('')}`).join('')}
</div></main>
` + footer(c, 2);
}

function w(rel, s) { const f = join(ROOT, rel); mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, s); }

for (const k of ['en', 'ko']) {
  const c = T[k];
  w(`${k}/index.html`, indexPage(c));
  w(`${k}/press/index.html`, pressPage(c));
  w(`${k}/privacy/index.html`, privacyPage(c));
}

w('index.html', `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>NEXT10KM</title><meta name="description" content="${esc(T.en.desc)}">
<meta name="color-scheme" content="light dark">
${SITE_URL ? `<link rel="alternate" hreflang="en" href="${SITE_URL}en/"><link rel="alternate" hreflang="ko" href="${SITE_URL}ko/"><link rel="alternate" hreflang="x-default" href="${SITE_URL}en/">` : ''}
<link rel="icon" href="favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="apple-touch-icon.png">
<meta property="og:title" content="NEXT10KM"><meta property="og:description" content="${esc(T.en.desc)}"><meta property="og:image" content="${SITE_URL ? SITE_URL + 'assets/img/og.png' : 'assets/img/og.png'}">
<noscript><meta http-equiv="refresh" content="0;url=en/"></noscript>
<script>location.replace(((navigator.language||'en').toLowerCase().indexOf('ko')===0?'ko':'en')+'/'+location.hash)</script>
<link rel="stylesheet" href="assets/css/site.css"></head>
<body><main id="main" class="page"><div class="wrap"><h1 class="mark" style="font-size:clamp(3.5rem,16vw,8rem)">Next<br><span style="color:var(--acc)">10km</span></h1>
<p class="cta"><a class="btn" href="en/">English</a><a class="btn ghost" href="ko/" lang="ko">한국어</a></p></div></main></body></html>
`);

w('404.html', `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>404 | NEXT10KM</title><meta name="robots" content="noindex">
<meta name="color-scheme" content="light dark">
<style>body{font:1.1rem/1.6 system-ui,"Malgun Gothic",sans-serif;margin:0;padding:12vh 1.5rem;background:#111316;color:#efece4}@media(prefers-color-scheme:light){body{background:#f4f1ea;color:#15171b}}h1{font:800 5rem/1 "Bahnschrift","Arial Narrow",sans-serif;margin:0 0 1rem;color:#e8431a}a{color:inherit;font-weight:700}</style></head>
<body><h1>404</h1><p>This stretch of road is empty. / 이 길에는 아무것도 없습니다.</p><p><b>NEXT10KM</b></p></body></html>
`);
console.log('built');
