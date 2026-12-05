/** 스크롤 방향에 따른 메뉴 표시, 현재 섹션 표시, TOP 버튼 */
export function initNav() {
  const header = document.getElementById('site-nav')!;
  const top = document.getElementById('to-top')!;
  const links = [...header.querySelectorAll<HTMLAnchorElement>('[data-nav]')];
  const sections = links.map((a) => document.getElementById(a.dataset.nav!)!);
  let last = window.scrollY;
  let queued = false;

  const update = () => {
    queued = false;
    const y = Math.max(window.scrollY, 0);
    if (y <= 8) header.classList.remove('is-hidden');
    else if (y > last + 4) header.classList.add('is-hidden');
    else if (y < last - 4) header.classList.remove('is-hidden');
    if (Math.abs(y - last) > 4 || y <= 8) last = y;

    header.classList.toggle('is-scrolled', y > 8);
    top.classList.toggle('is-visible', y > window.innerHeight * 0.8);

    const atEnd = y + window.innerHeight >= document.documentElement.scrollHeight - 4;
    let current = 0;
    sections.forEach((s, i) => {
      if (s.getBoundingClientRect().top <= window.innerHeight * 0.4) current = i;
    });
    if (atEnd) current = sections.length - 1;
    links.forEach((a, i) => {
      if (i === current) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!queued) {
        queued = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true },
  );
  update();
}
