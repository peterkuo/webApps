'use strict';
(() => {
  const one = selector => document.querySelector(selector);
  const buttons = [...document.querySelectorAll('[data-answer]')];
  const board = one('#position');
  const status = one('#feedback');
  const result = one('#result');
  const reset = one('#reset');
  const flip = one('#flip');
  const before = board.getAttribute('src');
  const alt = board.alt;
  function show(after) {
    board.src = after ? 'after.png' : before;
    board.alt = after ? board.dataset.after : alt;
    board.parentElement.href = board.src;
    flip.textContent = after ? flip.dataset.back : flip.dataset.next;
    one('#phase').textContent = after ? flip.dataset.next : flip.dataset.back;
    flip.dataset.frame = after ? 'after' : 'before';
  }
  buttons.forEach(button => button.addEventListener('click', () => {
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    const ok = button.dataset.answer === 'yes';
    show(ok);
    status.textContent = ok ? status.dataset.right : status.dataset.hint;
    result.hidden = flip.hidden = !ok;
    reset.hidden = false;
  }));
  flip.onclick = () => show(flip.dataset.frame !== 'after');
  reset.onclick = () => {
    show(false);
    buttons.forEach(b => b.removeAttribute('aria-pressed'));
    result.hidden = flip.hidden = reset.hidden = true;
    status.textContent = '';
    buttons[0].focus();
  };
  one('#answers').hidden = false;
  result.hidden = true;
  const choices = one('.choices');
  if (choices) {
    const topics = [...choices.querySelectorAll('button')];
    const select = current => {
      for (const topic of topics) {
        const selected = topic === current;
        topic.setAttribute('aria-pressed', String(selected));
        document.getElementById(topic.getAttribute('aria-controls')).hidden = !selected;
      }
    };
    for (const topic of topics) topic.onclick = () => select(topic);
    select(topics[0]);
    choices.hidden = false;
  }
  const dialog = one('dialog');
  const image = dialog.querySelector('img');
  if (dialog.showModal) {
    document.querySelectorAll('a.photo').forEach(link => {
      link.onclick = event => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        image.src = link.href;
        image.alt = link.querySelector('img').alt;
        dialog.classList.remove('full');
        one('#zoom').setAttribute('aria-pressed', 'false');
        dialog.showModal();
        image.parentElement.scrollTo(0, 0);
      };
    });
    one('#close').onclick = () => dialog.close();
    one('#zoom').onclick = () => {
      one('#zoom').setAttribute('aria-pressed', String(dialog.classList.toggle('full')));
    };
    image.onclick = () => one('#zoom').click();
  }
  const links = [...document.querySelectorAll('nav a')];
  function mark() {
    let active = links[0];
    for (const a of links) if (one(a.hash).getBoundingClientRect().top < Math.min(96, innerHeight * .2)) active = a;
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 3) active = links.at(-1);
    for (const a of links) {
      if (a === active) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    }
  }
  mark();
  addEventListener('scroll', mark, { passive: true });
  addEventListener('resize', mark);
})();
