'use strict';

const root = document.documentElement;
const $ = selector => document.querySelector(selector);
const $$ = selector => Array.from(document.querySelectorAll(selector));
const publicLink = /^https?:$/.test(location.protocol) &&
  !['localhost', '127.0.0.1', '[::1]'].includes(location.hostname)
  ? new URL(location.pathname, location.origin).href.replace(/\/index\.html$/, '/')
  : '';
const invitation = document.querySelector('meta[property="og:title"]').content;
const description = document.querySelector('meta[name="description"]').content;
const shareText = [invitation, description, $('.destination p').textContent].join('\n');

function updateCountdown() {
  // Compare civil dates in Korea, even if the guest is abroad.
  const day = 86400000;
  const today = Math.floor((Date.now() + 9 * 3600000) / day);
  const remaining = Date.UTC(2027, 4, 9) / day - today;
  const counter = $('#countdown');
  if (remaining === 0) {
    counter.textContent = '오늘, 저희 두 사람이 결혼합니다.';
  } else if (remaining > 0) {
    const days = document.createElement('b');
    days.textContent = remaining + '일';
    counter.replaceChildren('결혼식까지 ', days, ' 남았습니다.');
  } else {
    counter.textContent = '축하해 주셔서 감사합니다.';
  }
}
updateCountdown();
setInterval(updateCountdown, 60000);
document.addEventListener('visibilitychange', updateCountdown);

const menu = $$('nav a');
const chapters = menu.map(link => $(link.hash));
const nav = $('nav');
let frame;
function setActiveChapter() {
  frame = null;
  const line = nav.offsetHeight + Math.min(innerHeight * .28, 190);
  let current = -1;
  chapters.forEach((section, i) => {
    if (section.getBoundingClientRect().top <= line) current = i;
  });
  menu.forEach((link, i) => {
    if (current === i) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
function requestChapterUpdate() {
  if (!frame) frame = requestAnimationFrame(setActiveChapter);
}
addEventListener('scroll', requestChapterUpdate, { passive: true });
addEventListener('resize', requestChapterUpdate);
addEventListener('pageshow', requestChapterUpdate);
setActiveChapter();

const viewer = $('#viewer');
const photo = $('#viewer .current');
const photos = $$('.album a');
const options = $('#calendar-options');
const manual = $('#manual-copy');
const hasDialog = typeof viewer.showModal === 'function';

function openDialog(dialog) {
  dialog.showModal();
  root.classList.add('has-dialog');
}
for (const dialog of $$('dialog')) {
  dialog.querySelector('.close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => {
    if (!$('dialog[open]')) root.classList.remove('has-dialog');
  });
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) dialog.close();
  });
}

let index = 0;
function showPhoto(target) {
  index = (target + photos.length) % photos.length;
  photo.src = photos[index].href;
  photo.alt = photos[index].querySelector('img').alt;
  $('.position').textContent = (index + 1) + ' / ' + photos.length;
}
if (hasDialog) {
  photos.forEach((link, i) => {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      showPhoto(i);
      openDialog(viewer);
    });
  });
  $('#save').addEventListener('click', event => {
    event.preventDefault();
    openDialog(options);
  });
  $$('#calendar-options a').forEach(action => {
    action.addEventListener('click', () => options.close());
  });
}
$('.prev').addEventListener('click', () => showPhoto(index - 1));
$('.next').addEventListener('click', () => showPhoto(index + 1));
viewer.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') showPhoto(index - 1);
  if (event.key === 'ArrowRight') showPhoto(index + 1);
});

let start;
photo.addEventListener('touchstart', event => {
  start = event.touches.length === 1 ? event.touches[0] : null;
}, { passive: true });
photo.addEventListener('touchcancel', () => { start = null; });
photo.addEventListener('touchend', event => {
  if (!start || window.visualViewport?.scale > 1) return;
  const dx = event.changedTouches[0].clientX - start.clientX;
  const dy = event.changedTouches[0].clientY - start.clientY;
  start = null;
  if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.4) {
    showPhoto(index + (dx < 0 ? 1 : -1));
  }
}, { passive: true });

let toastTimer;
function notify(message) {
  const toast = $('#toast');
  clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add('visible');
  toastTimer = setTimeout(() => toast.classList.remove('visible'), 2300);
}

async function copyText(value, message) {
  try {
    await navigator.clipboard.writeText(value);
    notify(message);
    return;
  } catch {
    // Some in-app browsers have no Clipboard API or restrict its use.
    const previous = document.activeElement;
    const input = document.createElement('textarea');
    input.value = value;
    input.readOnly = true;
    input.style.cssText = 'position:fixed;top:0;left:0;opacity:0;font-size:16px';
    document.body.append(input);
    input.select();
    input.setSelectionRange(0, value.length);
    let copied = false;
    try { copied = document.execCommand('copy'); } catch { /* Show selectable text below. */ }
    input.remove();
    previous?.focus({ preventScroll: true });
    if (copied) return notify(message);
  }
  if (hasDialog) {
    const field = $('#manual-copy textarea');
    field.value = value;
    openDialog(manual);
    field.select();
  } else {
    window.prompt('아래 내용을 복사해 주세요.', value);
  }
}

$('.text-copy').addEventListener('click', event =>
  copyText(event.currentTarget.dataset.copy, '예식장 주소를 복사했습니다.'));
for (const button of $$('.account .copy')) {
  button.addEventListener('click', () => {
    const account = button.closest('.account');
    const number = account.querySelector('.number').textContent.replace(/\D/g, '');
    const name = account.querySelector('strong').textContent;
    copyText(number, name + ' 님의 계좌번호를 복사했습니다.');
  });
}
function copyInvitation() {
  return publicLink ? copyText(publicLink, '청첩장 링크를 복사했습니다.')
    : copyText(shareText, '예식 정보를 복사했습니다.');
}
if (!publicLink) $('#copy-link span').textContent = '예식 정보 복사';
$('#copy-link').addEventListener('click', copyInvitation);
for (const button of $$('[data-share]')) {
  button.addEventListener('click', async () => {
    if (navigator.share) {
      const data = { title: invitation, text: shareText };
      if (publicLink) data.url = publicLink;
      try {
        await navigator.share(data);
        return;
      } catch (error) {
        if (error.name === 'AbortError') return;
      }
    }
    await copyInvitation();
  });
}
root.classList.add('js');
