/** 이미지 확대 보기. 원본 크기 전환 지원 */
export function initLightbox() {
  const dialog = document.getElementById('lightbox') as HTMLDialogElement;
  const img = document.getElementById('lb-img') as HTMLImageElement;
  const size = document.getElementById('lb-size') as HTMLButtonElement;
  const close = document.getElementById('lb-close')!;
  const stage = dialog.querySelector<HTMLElement>('.lb-stage')!;

  const setFull = (full: boolean) => {
    dialog.classList.toggle('is-full', full);
    size.setAttribute('aria-pressed', String(full));
    stage.scrollTo(0, 0);
  };

  document.querySelectorAll<HTMLButtonElement>('[data-zoom]').forEach((button) => {
    button.addEventListener('click', () => {
      img.src = button.dataset.zoom!;
      img.alt = button.dataset.alt ?? '';
      setFull(false);
      dialog.showModal();
      document.documentElement.classList.add('is-locked');
    });
  });

  size.addEventListener('click', () => setFull(!dialog.classList.contains('is-full')));
  img.addEventListener('click', () => setFull(!dialog.classList.contains('is-full')));
  close.addEventListener('click', () => dialog.close());
  stage.addEventListener('click', (e) => e.target === stage && dialog.close());
  dialog.addEventListener('close', () => document.documentElement.classList.remove('is-locked'));

  // 파일을 불러오지 못한 경우 대체 화면 표시
  document.querySelectorAll<HTMLImageElement>('img[data-fallback]').forEach((el) => {
    const fail = () => {
      const frame = el.closest('.zoom-frame')!;
      const source = el.parentElement?.querySelector('source');
      if (source) {
        source.remove(); // WebP 실패 시 원본 PNG로 한 번 더 시도
        el.src = el.src;
      } else frame.classList.add('is-missing');
    };
    el.addEventListener('error', fail);
    if (el.complete && el.currentSrc && el.naturalWidth === 0) fail();
  });
}
