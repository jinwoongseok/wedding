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
  promptAtVenue();
}
function requestChapterUpdate() {
  if (!frame) frame = requestAnimationFrame(setActiveChapter);
}
addEventListener('scroll', requestChapterUpdate, { passive: true });
addEventListener('resize', requestChapterUpdate);
addEventListener('pageshow', requestChapterUpdate);

const options = $('#calendar-options');
const manual = $('#manual-copy');
const hasDialog = typeof options.showModal === 'function';

function openDialog(dialog) {
  if (hasDialog) dialog.showModal();
  else {
    dialog.setAttribute('open', '');
    dialog.classList.add('fallback-dialog');
    dialog.querySelector('.close').focus({ preventScroll: true });
  }
  root.classList.add('has-dialog');
}

function closeDialog(dialog) {
  if (hasDialog) return dialog.close();
  dialog.removeAttribute('open');
  dialog.classList.remove('fallback-dialog');
  dialog.dispatchEvent(new Event('close'));
}
for (const dialog of $$('dialog')) {
  dialog.querySelector('.close').addEventListener('click', () => closeDialog(dialog));
  dialog.addEventListener('close', () => {
    if (!$('dialog[open]')) root.classList.remove('has-dialog');
  });
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) closeDialog(dialog);
  });
}

if (hasDialog) {
  $('#save').addEventListener('click', event => {
    event.preventDefault();
    openDialog(options);
  });
  $$('#calendar-options a').forEach(action => {
    action.addEventListener('click', () => options.close());
  });
}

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
// The address book supplies both the contact sheet and the RSVP recipient.
const family = {
  groom: [
    { role: '신랑', name: '석진웅', phone: '000-0000-0000' },
    { role: '어머니', name: '이은주', phone: '000-0000-0000' },
  ],
  bride: [
    { role: '신부', name: '박신영', phone: '000-0000-0000' },
    { role: '아버지', name: '박성근', phone: '000-0000-0000' },
    { role: '어머니', name: '정지화', phone: '000-0000-0000' },
  ],
};
const digits = phone => phone.replace(/\D/g, '');
const callable = phone => /^0\d{8,10}$/.test(digits(phone)) && !/^0+$/.test(digits(phone));
const track = $('#soundtrack');
const music = $('#music');
music.hidden = !track.hasAttribute('src');
track.volume = .35;
function positionMusic() {
  music.classList.toggle('playing-away', !track.paused && scrollY > 100);
}
function indicatePlayback(playing) {
  music.setAttribute('aria-pressed', String(playing));
  music.setAttribute('aria-label', playing ? '배경음악 일시 정지' : '배경음악 재생');
  positionMusic();
}
track.addEventListener('playing', () => indicatePlayback(true));
track.addEventListener('pause', () => indicatePlayback(false));
addEventListener('scroll', positionMusic, { passive: true });

// If the browser requires a gesture, retry until playback or an explicit choice.
const startEvents = ['click', 'touchend', 'keydown'];
function stopAutoStart() {
  for (const name of startEvents) document.removeEventListener(name, tryAutoStart, true);
}
function tryAutoStart(event) {
  if (event && (!event.isTrusted || music.contains(event.target))) return;
  if (track.paused) track.play().catch(() => {});
}
if (!music.hidden) {
  track.addEventListener('playing', stopAutoStart, { once: true });
  for (const name of startEvents) {
    document.addEventListener(name, tryAutoStart, { capture: true, passive: true });
  }
  tryAutoStart();
}
music.addEventListener('click', async () => {
  stopAutoStart();
  track.autoplay = false;
  if (!track.paused) return track.pause();
  try {
    if (track.error || track.networkState === 3) track.load();
    await track.play();
  } catch (error) {
    indicatePlayback(false);
    if (error.name !== 'AbortError') notify('배경음악을 재생하지 못했습니다. 다시 눌러 주세요.');
  }
});

const photos = $$('.album [data-photo]');
const more = $('#more');
const initialCount = 9;
function gallerySize(expanded) {
  photos.forEach((photo, i) => { photo.hidden = !expanded && i >= initialCount; });
  more.setAttribute('aria-expanded', String(expanded));
  $('#more span').textContent = expanded ? '사진 접기' : '사진 더보기';
  $('#more small').textContent = (expanded ? photos.length : initialCount) + ' / ' + photos.length;
}
more.hidden = photos.length <= initialCount;
gallerySize(false);
more.addEventListener('click', () => {
  const expand = more.getAttribute('aria-expanded') !== 'true';
  gallerySize(expand);
  if (expand) {
    photos[initialCount].scrollIntoView({ block: 'nearest' });
  } else {
    $('#gallery').scrollIntoView({ block: 'start' });
  }
});

const viewer = $('#viewer');
const bigPhoto = $('#viewer-photo');
const photoControls = $('.viewer-controls');
const photoCounter = $('.viewer-controls span');
let selectedPhoto;
let touchStart;
let photoOrigin;

function displayPhoto(button) {
  selectedPhoto = button;
  const index = photos.indexOf(button);
  const thumb = button.querySelector('img');
  photoControls.hidden = index < 0 || photos.length < 2;
  photoCounter.textContent = index < 0 ? '' : (index + 1) + ' / ' + photos.length;
  bigPhoto.alt = thumb.alt;
  bigPhoto.src = button.dataset.photo;
}
function stepPhoto(direction) {
  if (photoControls.hidden) return;
  const index = (photos.indexOf(selectedPhoto) + direction + photos.length) % photos.length;
  displayPhoto(photos[index]);
}
for (const button of $$('[data-photo]')) {
  button.setAttribute('aria-label', button.querySelector('img').alt + ' 크게 보기');
  button.addEventListener('click', () => {
    const box = button.getBoundingClientRect();
    photoOrigin = { button, position: (box.top + box.height / 2) / innerHeight };
    displayPhoto(button);
    openDialog(viewer);
  });
}
bigPhoto.addEventListener('error', () => {
  if (!selectedPhoto) return;
  const fallback = selectedPhoto.querySelector('img').src;
  if (bigPhoto.src !== fallback) bigPhoto.src = fallback;
});
photoControls.querySelector('button:first-child').addEventListener('click', () => stepPhoto(-1));
photoControls.querySelector('button:last-child').addEventListener('click', () => stepPhoto(1));
viewer.addEventListener('click', event => {
  if (event.target === viewer) closeDialog(viewer);
});
viewer.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') stepPhoto(-1);
  if (event.key === 'ArrowRight') stepPhoto(1);
  if (!hasDialog && event.key === 'Escape') closeDialog(viewer);
});
viewer.addEventListener('close', () => {
  if (viewer.hasAttribute('open')) return;
  touchStart = null;
  selectedPhoto = null;
  bigPhoto.removeAttribute('src');
  // Restore the original thumbnail's position even after rotating the phone.
  const { button, position } = photoOrigin;
  button.focus({ preventScroll: true });
  const box = button.getBoundingClientRect();
  window.scrollBy({ top: box.top + box.height / 2 - position * innerHeight, behavior: 'instant' });
  photoOrigin = null;
});

// Ignore multi-touch gestures, including WebKit's separate pinch events.
viewer.addEventListener('touchstart', event => {
  touchStart = event.touches.length === 1 ? event.touches[0] : null;
  if (!touchStart) event.preventDefault();
}, { passive: false });
viewer.addEventListener('touchcancel', () => { touchStart = null; });
viewer.addEventListener('touchend', event => {
  if (!touchStart) return;
  const dx = event.changedTouches[0].clientX - touchStart.clientX;
  const dy = event.changedTouches[0].clientY - touchStart.clientY;
  touchStart = null;
  if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.5) {
    event.preventDefault();
    stepPhoto(dx < 0 ? 1 : -1);
  }
}, { passive: false });
for (const type of ['gesturestart', 'gesturechange', 'dblclick']) {
  viewer.addEventListener(type, event => event.preventDefault(), { passive: false });
}
viewer.addEventListener('wheel', event => {
  if (event.ctrlKey || event.metaKey) event.preventDefault();
}, { passive: false });

function showContactSection(side, members) {
  const list = $('#contact-list');
  const heading = document.createElement('h3');
  heading.textContent = side;
  list.append(heading);
  for (const person of members) {
    const row = document.createElement('div');
    row.className = 'contact-line';
    const info = document.createElement('div');
    const role = document.createElement('small');
    const name = document.createElement('strong');
    const phone = document.createElement('span');
    phone.className = 'phone';
    role.textContent = person.role;
    name.textContent = person.name;
    phone.textContent = person.phone;
    info.append(role, name, phone);
    row.append(info);
    for (const [scheme, label, symbol] of [['tel', '전화', 'phone'], ['sms', '문자', 'text']]) {
      const link = document.createElement('a');
      link.setAttribute('aria-label', person.name + ' ' + label);
      link.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#i-' + symbol + '"/></svg>';
      if (callable(person.phone)) {
        link.href = scheme + ':' + digits(person.phone);
      } else {
        link.setAttribute('aria-disabled', 'true');
        $('#sample-warning').hidden = false;
      }
      row.append(link);
    }
    list.append(row);
  }
}
showContactSection('신랑 측', family.groom);
showContactSection('신부 측', family.bride);
$('#show-contacts').addEventListener('click', () => {
  if (hasDialog) openDialog($('#contacts'));
  else window.alert(Object.values(family).flat().map(p => p.role + ' ' + p.name + ' ' + p.phone).join('\n'));
});

const form = $('#rsvp-form');
const count = $('#people');
const guest = form.elements.guest;
function updateParty() {
  const attending = form.elements.attend.value === 'yes';
  $('#party').hidden = !attending;
  count.disabled = !attending;
  $('[data-change="-1"]').disabled = Number(count.value) <= 1;
  $('[data-change="1"]').disabled = Number(count.value) >= Number(count.max);
}
form.addEventListener('change', updateParty);
count.addEventListener('input', updateParty);
guest.addEventListener('input', () => guest.setCustomValidity(''));
for (const button of $$('[data-change]')) {
  button.addEventListener('click', () => {
    count.value = Math.min(Number(count.max), Math.max(1, Number(count.value) + Number(button.dataset.change)));
    updateParty();
  });
}
addEventListener('pageshow', updateParty);
updateParty();

const rsvp = $('#rsvp');
const status = $('#rsvp-status');
const confirmation = $('#rsvp-success');
const submit = form.querySelector('[type="submit"]');
const venue = $('#venue');
const venueTitle = $('#venue-title');
const endpoint = $('meta[name="rsvp-endpoint"]')?.content;
let responseId;
// Returning from the route guide should leave the map unobstructed.
let seenPrompt = location.hash === '#venue-map' || history.state?.returningFromGuide === true;
for (const link of $$('.venue-map, .venue-link')) {
  link.addEventListener('click', () => {
    history.replaceState({ ...history.state, returningFromGuide: true }, '');
  });
}

function showRsvp() {
  if (rsvp.hasAttribute('open')) return;
  seenPrompt = true;
  openDialog(rsvp);
  rsvp.scrollTop = 0;
}
$$('[data-rsvp]').forEach(button => button.addEventListener('click', showRsvp));
$('[data-rsvp-done]').addEventListener('click', () => closeDialog(rsvp));
$('[data-rsvp-edit]').addEventListener('click', () => {
  confirmation.hidden = true;
  form.hidden = false;
  guest.focus();
});
function promptAtVenue() {
  if (seenPrompt || $('dialog[open]')) return;
  const reachedTitle = venueTitle.getBoundingClientRect().top <= innerHeight * .55;
  if (reachedTitle && venue.getBoundingClientRect().bottom > innerHeight * .5) showRsvp();
}

setActiveChapter();
form.addEventListener('submit', async event => {
  event.preventDefault();
  if (submit.disabled) return;
  const name = guest.value.trim();
  if (!name) {
    guest.setCustomValidity('성함을 입력해 주세요.');
    guest.reportValidity();
    return;
  }

  if (!endpoint || !publicLink) {
    status.textContent = '미리보기에서는 회신을 저장하지 않습니다.';
    return;
  }

  status.textContent = '';
  const values = new FormData(form);
  const attending = values.get('attend') === 'yes';
  responseId ??= crypto.randomUUID();
  const answers = {
    id: responseId,
    guest: name,
    side: values.get('side'),
    attending,
    people: attending ? Number(values.get('people')) : 0,
    message: values.get('message').trim(),
  };

  submit.disabled = true;
  submit.setAttribute('aria-busy', 'true');
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12000);
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(answers),
      signal: controller.signal,
    });
    const receipt = await response.json();
    if (!response.ok || receipt.saved !== true) throw new Error('RSVP was not confirmed');
    form.hidden = true;
    confirmation.hidden = false;
    if (rsvp.open) confirmation.querySelector('p').focus();
  } catch {
    status.textContent = '접수 여부를 확인하지 못했습니다. 잠시 뒤 다시 보내주세요.';
  } finally {
    clearTimeout(timeout);
    submit.disabled = false;
    submit.removeAttribute('aria-busy');
  }
});

$('#open-tmap').addEventListener('click', () => {
  const tmap = $('#tmap-options');
  if (hasDialog) openDialog(tmap);
  else location.href = tmap.querySelector('a').href;
});
$('#tmap-options [data-copy]').addEventListener('click', event => {
  $('#tmap-options').close();
  copyText(event.currentTarget.dataset.copy, '목적지를 복사했습니다.');
});

root.classList.add('js');

// Leave content visible on older browsers and when motion is reduced.
if ('IntersectionObserver' in window && matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  const reveal = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      reveal.unobserve(target);
      target.classList.add('entered');
    }
  });
  for (const item of $$(`
    .paper section > h2, .letter-bloom, .letter p, .family, .contact-open,
    .full-date, .calendar, #countdown, #save, .album button, #more,
    .destination, .venue-map, .map-actions, .directions > div, .venue-rsvp,
    .gratitude, .accounts, footer p
  `)) reveal.observe(item);
}
