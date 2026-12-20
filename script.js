'use strict';
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const menu=$('.menu'), nav=$('nav');
function toggle(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open))}
menu.onclick=()=>toggle(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape' && nav.classList.contains('open')){toggle(false);menu.focus()}});
const times=all('.time button'), greetings=[['おはよう','ございます！'],['お昼、','食べました？'],['おかえり','なさい！'],['まだ起きて','ますか？']];
function pick(list,i){list.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)))}
function clock(i){pick(times,i);$('.hero').dataset.time=i;const line=document.createElement('b');line.textContent=greetings[i][0];$('.greet span').replaceChildren(line,greetings[i][1])}
times.forEach((b,i)=>b.onclick=()=>clock(i));
const h=new Date().getHours();clock(h<5||h>=20?3:h<11?0:h<16?1:2);
const chats=[
['12:20　昼休み','昨日読んでた本の続きが気になってます',
['あと一ページ、が止まらないんだよね。','次のページの一行目が見えちゃうんです。','今日はここまでにします。……あの、次の章のタイトルだけ、見てもいいですか？'],
['面白い本、今度自分にも教えてよ。','一冊でいいんですか？　私、三冊くらい浮かんだんですけど。','お昼の本、三冊とも持ってきちゃいました。どれから読みます？']],
['15:45　練習前','今日は放課後に部活があります。がんばってきますね。',
['練習、楽しんでおいで。','はいっ。今日はサーブを丁寧に打ってきます。','楽しんでって言ってくれたの、サーブの前に思い出したんです。肩の力が抜けました。'],
['怪我には気をつけるんだよ。','はい。今のうちにストレッチしておきますね。','怪我に気をつけてって言ってくれましたよね。いつもより丁寧にストレッチしました。']],
['12:10　昼休み','お昼ご飯、何にしましたか？',
['今日はお弁当にしたよ。','ふふっ、お弁当だったんですね。','お弁当の卵焼き、甘いのとしょっぱいの、どっちが好きですか？　明日、作ろうと思って。'],
['今日は軽めに済ませたよ。','足りなかったら何か食べてくださいね。','お昼、軽めだったでしょう？　今日は少し多めに炊きましたから、おかわりしてくださいね。']]];
let active=0,timer;
const tabs=all('.tabs button'),thread=$('.thread'),choices=$('.choices');
function add(el,type,t,c=''){let n=document.createElement(type);n.className=c;n.textContent=t;el.append(n);return n}
function start(i){clearTimeout(timer);active=i;pick(tabs,i);let [time,question,...options]=chats[i];thread.replaceChildren();choices.replaceChildren();add(thread,'small',time+'　めい');add(thread,'p',question);
 options.forEach(([msg,reply,after])=>{add(choices,'button',msg).onclick=()=>{
 choices.replaceChildren();add(thread,'p',msg,'you');let wait=add(thread,'small','めいが入力中…');
 timer=setTimeout(()=>{wait.remove();add(thread,'p',reply);const home=add(choices,'button','帰宅後の会話を見る');home.onclick=()=>{thread.replaceChildren();choices.replaceChildren();add(thread,'small','19:15　リビングで、めいと');add(thread,'p','「'+after+'」');add(choices,'button','別の話題を試す').onclick=()=>start((active+1)%tabs.length)}},550)
 }});}
tabs.forEach((b,i)=>b.onclick=()=>start(i));$('.reset').onclick=()=>start(active);start(0);
const dlg=$('dialog');let group,index;
function render(){let [src,t]=group[index];$('dialog img').src=src;$('dialog img').alt=t;$('dialog span').textContent=t;all('dialog div button').forEach(b=>b.hidden=group.length===1)}
function zoom(items,i){group=items;index=i;render();dlg.showModal()}
function move(n){index=(index+n+group.length)%group.length;render()}
$('.prev').onclick=()=>move(-1);$('.next').onclick=()=>move(1);
dlg.onkeydown=e=>{if(e.key==='ArrowRight')move(1);if(e.key==='ArrowLeft')move(-1)};
dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
function shots(sel,prefix,ext,arr){const items=arr.map(([s,t])=>['assets/'+prefix+s+ext,t]);items.forEach(([src,t],i)=>{let b=add($(sel),'button','');let img=document.createElement('img');img.loading='lazy';img.src=src;img.alt='';b.append(img,t);b.onclick=()=>zoom(items,i)})}
shots('#shots','screenshot-','.jpg',[['title','タイトル'],['gameplay','めいとの会話'],['location','場所移動'],['profile','プロフィール'],['sns','メッセージ'],['homecoming','おかえりなさい']]);
shots('.trio','chat-','.webp',[['inbox','めいから届く'],['choice','返事を選ぶ'],['reply','めいからの返事']]);
$('.map').onclick=()=>zoom([['assets/town-map.jpg','ふたりが暮らす街']],0);
function openNews(){if(location.hash==='#life') $('#life').open=true}
window.addEventListener('hashchange',openNews);openNews();
$('.news a[href="#life"]').addEventListener('click',()=>{$('#life').open=true});

// Pause other clips if another gameplay video is started.
const movies=all('.movie-card video');
movies.forEach(movie=>movie.addEventListener('play',()=>movies.forEach(other=>{if(other!==movie)other.pause()})));
