'use strict';
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const menu=$('.menu'), nav=$('nav');
function toggle(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open))}
menu.onclick=()=>toggle(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape' && nav.classList.contains('open')){toggle(false);menu.focus()}});
// Website-only daily greetings. Based on the visitor's device clock.
const times=all('.time button'),periods=['朝','昼','夕方','夜'];
const greetings=[
 [['おはよう','ございます！'],['今日も','良い一日に。'],['朝ですよ、','起きました？'],['おはよう。','いい朝ですね。'],['ゆっくり','始めましょう。'],['今日も','お元気で。'],['朝から','お疲れさまです。']],
 [['お昼、','食べました？'],['あっ、','こんにちは！'],['少し休憩、','しませんか？'],['午後も','ほどほどにね。'],['今日の調子は','どうですか？'],['ひと息','つきましょう。'],['こんにちは。','いい午後を！']],
 [['おかえり','なさい！'],['今日も','お疲れさま。'],['もう','夕方ですね。'],['少し','休みませんか？'],['帰り道、','気をつけて。'],['ふぅ、','もう夕方。'],['今日も一日、','お疲れさまです。']],
 [['こんばんは。','今日もお疲れ。'],['まだ起きて','ますか？'],['夜も','更けましたね。'],['お疲れ','さまでした。'],['ゆっくり','休んでください。'],['静かな','夜ですね。'],['明日も','いい日だといいな。']]
];
const dailyMessages=[
 '今日も、良い一日になりますように。',
 '急いでばかりだと疲れちゃいますよ。ひと息つきましょう。',
 'あっという間に一日が過ぎますね。今日はどんな日でしたか？',
 'ちょっとしたことでも、うまくいくとうれしいですよね。',
 '今日の予定、無理に詰め込みすぎないでくださいね。',
 '忙しいときこそ、深呼吸です。……ふぅ。',
 'お疲れさまです。少しだけ、のんびりしていきませんか？',
 '今日は、何かいいことがあるといいですね。',
 '何気ない一日も、あとから思い出すことってありますよね。',
 'たまには、ゆっくり空を見上げるのもいいですよ。',
 '思ったとおりにいかない日もあります。明日に回してもいいですから。',
 'ふふっ。今日も見に来てくれたんですね。',
 '今日の空、どんな色ですか？',
 'お帰りのときは、気をつけてくださいね。'
];
function pick(list,i){list.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)))}
function dayNumber(d){return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000)}
function rotating(n,length){return ((n%length)+length)%length}
function period(h){return h<5||h>=20?3:h<11?0:h<16?1:2}
let preview=null,lastGreeting='',lastDay=null;
const dateFormat=new Intl.DateTimeFormat('ja-JP',{month:'long',day:'numeric',weekday:'short'});
function refreshTime(){
 const now=new Date(),day=dayNumber(now),actual=period(now.getHours()),i=preview===null?actual:preview;
 const key=day+':'+i;
 if(key!==lastGreeting){
  lastGreeting=key;pick(times,i);$('.hero').dataset.time=String(i);$('#daily-note').dataset.time=String(i);
  const line=document.createElement('b'),words=greetings[i][rotating(day,greetings[i].length)];
  line.textContent=words[0];$('.greet span').replaceChildren(line,words[1]);
 }
 if(day!==lastDay){lastDay=day;$('#daily-date').textContent=dateFormat.format(now);$('#daily-text').textContent=dailyMessages[rotating(day,dailyMessages.length)];const topic=$('#chat-today');if(topic&&typeof chats!=='undefined')topic.textContent='今日のお題：'+tabs[rotating(day,chats.length)].textContent}
 $('#daily-clock').textContent=String(now.getHours()).padStart(2,'0')+':'+String(now.getMinutes()).padStart(2,'0');
 $('#daily-mode').textContent=preview===null?'現在の時間帯：'+periods[actual]+'（端末時刻）':periods[i]+'のプレビュー';
 $('#live-time').hidden=preview===null;
}
times.forEach((b,i)=>b.onclick=()=>{preview=i;refreshTime()});
$('#live-time').onclick=()=>{preview=null;refreshTime();times[period(new Date().getHours())].focus({preventScroll:true})};
const spark=$('.daily-spark'),secret=$('#secret-note');
spark.onclick=()=>{const show=secret.hidden;secret.hidden=!show;spark.setAttribute('aria-expanded',String(show));spark.textContent=show?'✦':'✧'};
// All conversations are original examples for this website, not taken from the game.
const chats=[
['10:30　ひと休み','今朝は、ちゃんと出かけられましたか？',
 ['ちょっと慌ただしかったよ。','やっぱり朝は時間が過ぎるのが早いですね。','今朝、慌ただしかったって言ってましたよね。明日は少し余裕があるといいですね。'],
 ['今日はゆっくりできたよ。','それはよかったです。余裕がある朝っていいですね。','今日は朝から余裕があったんですね。夜もゆっくりできるといいですね。']],
['12:05　昼休み','そっちの空は、どんな感じですか？',
 ['いい天気だよ。','そうなんですね。少し窓を開けたくなりますね。','お昼にいい天気だって言ってましたよね。帰り道、なんだか空が明るく見えました。'],
 ['ちょっと曇ってるよ。','そうですか。雨が降らないといいですね。','空が曇ってるって言ってましたから、帰り道に空を見ていたんです。雲って、少しずつ形が変わるんですね。']],
['12:20　昼休み','お昼ご飯、もう食べましたか？',
 ['うん、もう食べたよ。','よかったです。午後もがんばれそうですね。','お昼、ちゃんと食べたって言ってましたよね。夕食もそろそろにしましょうか。'],
 ['これから食べるところ。','そうなんですね。ゆっくり食べてください。','お昼、あれから食べられました？　忙しかったら、無理しないでくださいね。']],
['15:10　ひと休み','今、少しだけ休憩中です。そっちはどうですか？',
 ['自分も休憩してるよ。','ふふっ、一緒ですね。少しだけのんびりしましょう。','今日、ちょうど同じときに休憩してましたよね。ちょっと面白かったです。'],
 ['もうひと頑張りかな。','お疲れさまです。終わったらひと息ついてくださいね。','あのあと、無事に終わりました？　お疲れさまでした。']],
['16:50　帰る前','そろそろ帰る時間です。何か買って帰るもの、ありますか？',
 ['特にないよ。気をつけて帰ってね。','はい、ありがとうございます。','ただいまです。寄り道せずに帰ってきましたよ。'],
 ['自分もそろそろ帰るよ。','そうなんですね。お互い気をつけましょう。','おかえりなさい。ちゃんと無事に帰れましたね。']],
['16:15　放課後','今日の夕食、どうしましょうか？',
 ['温かいものがいいな。','いいですね。何にしましょうか。','温かいものがいいって言ってましたよね。じゃあ、そろそろ夕食のことを考えましょうか。'],
 ['一緒に考えよう。','はいっ。帰ってから相談しましょう。','夕食の相談、まだでしたね。今日はどんな気分ですか？']]
];
let active=0,timer;
const tabs=all('.tabs button'),thread=$('.thread'),choices=$('.choices'),stage=$('#chat-stage');
function add(el,type,t,c=''){let n=document.createElement(type);n.className=c;n.textContent=t;if(type==='button')n.type='button';el.append(n);return n}
function start(i,moveFocus=false){
 clearTimeout(timer);active=i;pick(tabs,i);stage.textContent='チャットで返信する';let [time,question,...options]=chats[i];
 thread.replaceChildren();choices.replaceChildren();add(thread,'small',time+'　めい');add(thread,'p',question);
 options.forEach(([msg,reply,after])=>{add(choices,'button',msg).onclick=()=>{
  choices.replaceChildren();add(thread,'p',msg,'you');let wait=add(thread,'small','めいが入力中…');
  timer=setTimeout(()=>{
   wait.remove();add(thread,'p',reply);stage.textContent='返信が届きました';
   const home=add(choices,'button','帰宅後の会話を見る');
   home.onclick=()=>{
    thread.replaceChildren();choices.replaceChildren();stage.textContent='帰宅後の会話';add(thread,'small','19:15　リビングで、めいと');
    add(thread,'p','「'+after+'」');
    const next=add(choices,'button','別の話題を試す');next.onclick=()=>start((active+1)%tabs.length,true);next.focus();
   };
   if(document.activeElement===document.body)home.focus();
  },550);
 }});
 if(moveFocus)choices.querySelector('button')?.focus();
}
tabs.forEach((b,i)=>b.onclick=()=>start(i));$('.reset').onclick=()=>start(active,true);
refreshTime();start(rotating(lastDay,chats.length));
setInterval(refreshTime,15000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshTime()});
const dlg=$('#gallery-zoom');let group,index;
function render(){let [src,t]=group[index];$('#gallery-zoom img').src=src;$('#gallery-zoom img').alt=t;$('#gallery-zoom span').textContent=t;all('#gallery-zoom div button').forEach(b=>b.hidden=group.length===1)}
function zoom(items,i){group=items;index=i;render();dlg.showModal()}
const postcard=$('.postcard');
if(postcard && typeof dlg.showModal==='function'){
 postcard.addEventListener('click',e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
  e.preventDefault();
  zoom([[postcard.href,'2027年　新年のご挨拶']],0);
 });
}
function move(n){index=(index+n+group.length)%group.length;render()}
$('.prev').onclick=()=>move(-1);$('.next').onclick=()=>move(1);
dlg.onkeydown=e=>{if(e.key==='ArrowRight')move(1);if(e.key==='ArrowLeft')move(-1)};
dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
function shots(sel,prefix,ext,arr){const items=arr.map(([s,t])=>['assets/'+prefix+s+ext,t]);items.forEach(([src,t],i)=>{let b=add($(sel),'button','');let img=document.createElement('img');img.loading='lazy';img.src=src;img.alt='';b.append(img,t);b.onclick=()=>zoom(items,i)})}
shots('#shots','screenshot-','.jpg',[['title','タイトル'],['gameplay','めいとの会話'],['location','場所移動'],['sns','メッセージ'],['homecoming','おかえりなさい']]);
shots('.trio','chat-','.webp',[['inbox','めいから届く'],['choice','返事を選ぶ'],['reply','めいからの返事']]);

function openNews(){if(location.hash==='#life') $('#life').open=true}
window.addEventListener('hashchange',openNews);openNews();
$('.news a[href="#life"]').addEventListener('click',()=>{$('#life').open=true});

// Pause other clips if another gameplay video is started.
const movies=all('.movie-card video');
movies.forEach(movie=>movie.addEventListener('play',()=>movies.forEach(other=>{if(other!==movie)other.pause()})));

// Website-only short story. Decisions live only until this page is closed.
function setupHoliday() {
 const panel = $('.morning');
 if (!panel) return;
 const hours = all('.hours button');
 const pictures = all('.still img');
 const heading = $('.moment h3');
 const quote = $('.mei-words p');
 const actions = $('.morning-actions');
 const opening = quote.textContent;
 const intro = $('.morning-text');
 const narration = [
  intro.textContent,
  'ソファには、しおりを挟んだ本が一冊。ベランダから、じょうろの水が葉っぱを打つ音がする。',
  'テーブルに並んだカップはふたつ。めいが本を開いたまま、ソファの端に少し詰めてくれた。'
 ];
 const scenes = [
  ['リビング', '読みかけの本', [opening, opening]],
  ['ベランダ', 'ミントの新芽', [
   'さっきの人、私も怪しいと思ってたんです。……あっ、お水、あげすぎちゃった。',
   'さっきのお茶、ミントティーにしませんか？　ほら、葉っぱを指でそっと触ってみてください。いい香りでしょう？'
  ]],
  ['リビング', 'しおりの先', [
   'さっきの人、最初のページにもう出てましたよ。ほら、ここ！　……一緒に、最初から読みます？',
   'はい、ミントティー。……あっ、そこ、しおりを挟んでおいてください。せっかくのお茶、一緒にゆっくり飲みたいですから。'
  ]]
 ];
 let choice = 0, reached = 0;
 function show(i, focusHeading) {
  const [place, title, words] = scenes[i];
  panel.dataset.scene = String(i);
  reached = Math.max(reached, i);
  hours.forEach((button, j) => { button.disabled = j > reached; });
  pick(hours, i);
  pictures.forEach((image, j) => { image.hidden = i !== j; });
  $('.moment-place').textContent = place;
  $('.moment-title').textContent = title;
  intro.textContent = narration[i];
  quote.textContent = words[choice];
  actions.replaceChildren();
  const option = (label, run) => { add(actions, 'button', label).onclick = run; };
  if (i === 0) {
   ['この人、怪しくない？', 'あとでお茶にしようか。'].forEach((label, j) => {
    option(label, () => { choice = j; reached = 0; show(1, true); });
   });
  } else if (i === 1) {
   option('09:38　リビングに戻る →', () => show(2, true));
  } else {
   option('もう一度、朝から', () => { reached = 0; show(0, true); });
   const link = add(actions, 'a', 'チャットも体験する →');
   link.href = '#chat-demo';
  }
  if (focusHeading) {
   heading.focus({preventScroll:true});
   const rect = heading.getBoundingClientRect();
   if (rect.top < $('header').offsetHeight || rect.bottom > window.innerHeight) {
    heading.scrollIntoView({block:'start'});
   }
  }
 }
 hours.forEach((button, i) => { button.onclick = () => show(i, false); });
 show(0, false);
}
setupHoliday();

// The 23 rectangles use coordinates in the original 1448 × 1086 illustration.
function setupWalkMap() {
 const modal = $('#walk-map');
 if (!modal || !modal.showModal) return;
 const view = $('.walk-view'), paper = $('.walk-paper'), pin = $('.walk-mark');
 const list = $('.walk-bar select'), scaleText = $('.walk-tools output');
 const width = 1448, height = 1086;
 const groups={
 '家の近く':[['主人公の家',132,814,207,187],['児童公園',261,973,229,135],['パン屋さん',318,687,154,132],['お花屋さん',510,683,167,128],['踏切',370,531,68,92]],
 '駅と商店街':[['最寄り駅',829,533,410,139],['駅前商店街',804,657,170,146],['駅前スーパー',1041,662,186,149],['本屋さん',709,784,143,129],['ケーキ屋さん',876,791,149,119],['文具店',1016,808,127,119],['和菓子屋さん',962,917,168,129],['喫茶店',1184,929,201,159]],
 '線路の北側':[['住宅街のスーパー',275,351,205,150],['ハーブ園',178,185,168,125],['図書館',408,208,178,147],['神社',558,168,132,146],['教会',805,204,196,239],['雑貨屋さん',861,376,146,124],['都立橘南高校',1021,237,207,230]],
 '公園と川沿い':[['大きな公園',1277,255,309,389],['アイス屋さん',1160,422,161,125],['川沿いの遊歩道',1350,723,176,259]]
};
const places=new Map();
for(const [area,points] of Object.entries(groups)){
 const group=document.createElement('optgroup');group.label=area;list.append(group);
 for(const [name,...coords] of points){group.append(new Option(name,name));places.set(name,coords)}
}

 const scaleButton = mode => modal.querySelector('[data-scale="'+mode+'"]');
 let scale = 1, mode = 'fit', press;
 const fit = () => Math.min(view.offsetWidth/width,view.offsetHeight/height,1);
 function change(target, x=width/2, y=height/2) {
  const min = fit();
  scale = Math.max(min,Math.min(4,target));
  paper.style.width = width*scale+'px';
  paper.style.height = height*scale+'px';
  view.scrollLeft = x*scale-view.clientWidth/2;
  view.scrollTop = y*scale-view.clientHeight/2;
  scaleText.textContent = Math.round(scale*100)+'%';
  scaleButton('out').disabled = scale <= min+.001;
  scaleButton('in').disabled = scale >= 4;
 }
 function reset() {
  mode = 'fit';
  list.value = '';
  pin.hidden = true;
  change(fit());
 }
 function manual(target) {
  const r = paper.getBoundingClientRect(), v = view.getBoundingClientRect();
  const x = (v.left+view.clientWidth/2-r.left)/scale;
  const y = (v.top+view.clientHeight/2-r.top)/scale;
  mode = 'custom';
  change(target,x,y);
 }
 function locate(name) {
  const box = places.get(name);
  if (!box) return reset();
  mode = 'place';
  list.value = name;
  const [x,y,w,h] = box;
  Object.assign(pin.style,{
   left:(x-w/2)*100/width+'%',top:(y-h/2)*100/height+'%',
   width:w*100/width+'%',height:h*100/height+'%'
  });
  pin.hidden = false;
  change(Math.min(2.5,view.clientWidth*.81/w,view.clientHeight*.8/h),x,y);
 }
 function open(name) {
  modal.showModal();
  // Always start with the map fitted so scrollbars from an earlier visit don't affect it.
  paper.style.width = '0px';
  paper.style.height = '0px';
  locate(name);
 }
 for (const a of all('.walk-intro a')) {
  a.onclick = e => {
   if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
   e.preventDefault();
   open('');
  };
 }
 for (const b of all('.walk-picks button')) b.onclick = () => open(b.textContent.trim());
 $('.walk-picks').hidden = false;
 list.onchange = () => locate(list.value);
 scaleButton('fit').onclick = reset;
 scaleButton('actual').onclick = () => manual(1);
 scaleButton('in').onclick = () => manual(scale*1.4);
 scaleButton('out').onclick = () => manual(scale/1.4);
 function at(e) {
  const rect = paper.getBoundingClientRect();
  const dx = (e.clientX-rect.left)/scale, dy = (e.clientY-rect.top)/scale;
  let best, distance = Infinity;
  for (const [name,[x,y,w,h]] of places) {
   const a = Math.abs(dx-x)/w, b = Math.abs(dy-y)/h;
   if (a<=.5 && b<=.5 && a*a+b*b<distance) {
    distance = a*a+b*b;
    best = name;
   }
  }
  return best;
 }
 // Native touch scrolling, plus mouse dragging and a tap on any landmark.
 view.onpointerdown = e => {
  if (!e.isPrimary || e.button!==0 || e.target!==paper) {press=null; return;}
  press = {x:e.clientX,y:e.clientY,left:view.scrollLeft,top:view.scrollTop,id:e.pointerId};
  view.setPointerCapture(e.pointerId);
 };
 view.onpointermove = e => {
  if (e.pointerType!=='mouse') return;
  if (!press) {view.style.cursor = at(e) ? 'zoom-in' : 'grab'; return;}
  view.style.cursor = 'grabbing';
  view.scrollLeft = press.left+press.x-e.clientX;
  view.scrollTop = press.top+press.y-e.clientY;
 };
 view.onpointerup = e => {
  if (press && press.id===e.pointerId && Math.hypot(press.x-e.clientX,press.y-e.clientY)<6) {
   const name = at(e);
   if (name) locate(name);
  }
  press = null;
 };
 view.onlostpointercapture = view.onpointercancel = () => {press=null;view.style.cursor=''};
 modal.onclick = e => {if (e.target===modal) modal.close()};
 window.addEventListener('resize',()=>{
  if (!modal.open) return;
  if (mode==='fit') reset();
  else if (mode==='place') locate(list.value);
  else manual(scale);
 });
}
setupWalkMap();
