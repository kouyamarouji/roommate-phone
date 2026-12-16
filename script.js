(() => {
  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.site-nav');
  const progress = document.querySelector('.scroll-progress span');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const updatePageState = () => {
    header?.classList.toggle('scrolled', window.scrollY > 24);
    if (!progress) return;
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const ratio = Math.min(1, Math.max(0, window.scrollY / max));
    progress.style.width = `${ratio * 100}%`;
  };

  const closeMenu = () => {
    if (!toggle || !nav) return;
    toggle.setAttribute('aria-expanded', 'false');
    nav.classList.remove('open');
  };

  toggle?.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!open));
    nav?.classList.toggle('open', !open);
  });

  nav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
  window.addEventListener('resize', () => { if (window.innerWidth > 980) closeMenu(); updatePageState(); });
  window.addEventListener('scroll', updatePageState, { passive: true });
  updatePageState();

  const revealItems = document.querySelectorAll('.reveal');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  } else {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        currentObserver.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -45px' });
    revealItems.forEach((item) => observer.observe(item));
  }

  const lightbox = document.querySelector('#screen-lightbox');
  const lightboxImage = lightbox?.querySelector('img');
  const lightboxCaption = lightbox?.querySelector('p');
  const lightboxClose = lightbox?.querySelector('.lightbox-close');

  document.querySelectorAll('.screen-shot').forEach((shot) => {
    shot.addEventListener('click', () => {
      if (!lightbox || !lightboxImage || !lightboxCaption) return;
      const preview = shot.querySelector('img');
      lightbox.classList.toggle("chat-view", !!shot.closest(".chat-stills"));
      lightboxImage.src = shot.dataset.image || '';
      lightboxImage.alt = preview?.alt || '';
      lightboxCaption.textContent = shot.dataset.caption || '';
      lightbox.showModal();
    });
  });

  lightboxClose?.addEventListener('click', () => lightbox?.close());
  lightbox?.addEventListener('click', (event) => { if (event.target === lightbox) lightbox.close(); });
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape' && lightbox?.open) lightbox.close(); });
})();


// Browser-only preview. No audio, networking, storage or game state.
(() => {
  const panel = document.querySelector('[data-chat-demo]');
  if (!panel) return;
  const scenarios = [{"text": "お昼ご飯、何にしましたか？", "clock": "12:20 / お昼休み", "choices": [{"text": "今日はお弁当にしたよ。", "reply": "ふふっ、お弁当だったんですね。"}, {"text": "今日は軽めに済ませたよ。", "reply": "足りなかったら何か食べてくださいね。"}]}, {"text": "サーブ、今日はちょっと調子よかったです", "clock": "16:40 / 部活のあと", "choices": [{"text": "サーブが決まると気持ちいいだろうね。", "reply": "今日は少し手応えがありました。"}, {"text": "次の練習でもその感覚を思い出せるといいね。", "reply": "フォームも意識しますね。"}]}, {"text": "本屋さんで新刊見つけました。買うか迷ってます", "clock": "17:10 / 帰り道", "choices": [{"text": "気になる本なら少し考えてから決めてもいいね。", "reply": "読みたいかよく考えます。"}, {"text": "積んでいる本との相談かな。", "reply": "読みかけの本もありますからね。"}]}];
  const tabs = Array.from(panel.querySelectorAll('[data-topic]'));
  const thread = panel.querySelector('.chat-demo-thread');
  const status = panel.querySelector('.chat-demo-status');
  const choices = panel.querySelector('.chat-demo-choices');
  const reset = panel.querySelector('.chat-demo-reset');
  let current = 0, timer = null, generation = 0, answered = false;
  const bubble = (text, outgoing = false) => {
    const div = document.createElement('div');
    div.className = `chat-message ${outgoing ? 'outgoing' : 'incoming'}`;
    const name = document.createElement('span'); name.textContent = outgoing ? '自分' : 'めい';
    const body = document.createElement('p'); body.textContent = text;
    div.append(name, body); thread.append(div);
  };
  const start = (index) => {
    clearTimeout(timer); timer = null; generation++; answered = false; current = index;
    const scenario = scenarios[index];
    tabs.forEach((tab,i) => { tab.disabled = false; tab.setAttribute('aria-pressed', String(i === index)); });
    thread.replaceChildren(); choices.replaceChildren();
    const time = document.createElement('p'); time.className = 'chat-demo-time'; time.textContent = scenario.clock; thread.append(time);
    bubble(scenario.text);
    status.textContent = '返信を選んでみてください。';
    scenario.choices.forEach(choice => {
      const button = document.createElement('button'); button.type = 'button'; button.textContent = choice.text;
      button.addEventListener('click', () => {
        if (answered) return; answered = true;
        choices.querySelectorAll('button').forEach(b => { b.disabled = true; });
        bubble(choice.text,true); status.textContent = 'めいからの返信を待っています…（体験用に短縮）';
        const token = generation;
        timer = setTimeout(() => {
          if (token !== generation) return;
          bubble(choice.reply); status.textContent = 'めいから返事が届きました。'; timer = null;
        }, 1600);
      });
      choices.append(button);
    });
    reset.disabled = false;
  };
  tabs.forEach((tab,i) => tab.addEventListener('click', () => start(i)));
  reset.addEventListener('click', () => { start(current); choices.querySelector('button')?.focus(); });
  start(0);
})();
