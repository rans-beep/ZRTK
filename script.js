const feed=document.querySelector('#feed');
const toastEl=document.querySelector('#toast');
let toastTimer;
const seed=[
 {user:'@nightdrive',caption:'Late night energy. 🌙 #zrtk #nightvibes',video:'https://videos.pexels.com/video-files/3129671/3129671-hd_1920_1080_25fps.mp4',likes:12400,comments:['This vibe 🔥','Clean edit!'],reposts:321},
 {user:'@motion.lab',caption:'A little motion goes a long way.',video:'https://videos.pexels.com/video-files/854421/854421-hd_1920_1080_25fps.mp4',likes:8300,comments:['Smooth!'],reposts:204},
 {user:'@wander.exe',caption:'Somewhere you need to be. 🌊',video:'https://videos.pexels.com/video-files/856857/856857-hd_1920_1080_25fps.mp4',likes:25100,comments:['Take me there'],reposts:980},
 {user:'@zrtk',caption:'Welcome to ZRTK. Your world, your feed.',video:'',likes:420,comments:['First post!'],reposts:34}
];
let posts=load('zrtk_posts',seed);
let liked=load('zrtk_liked',{});
let username=load('zrtk_username','@zrtk_user');
let following=load('zrtk_following',{});
let activeCommentPost=null;
function load(k,fallback){try{const v=localStorage.getItem(k);return v?JSON.parse(v):fallback}catch{return fallback}}
function save(){localStorage.setItem('zrtk_posts',JSON.stringify(posts));localStorage.setItem('zrtk_liked',JSON.stringify(liked));localStorage.setItem('zrtk_username',JSON.stringify(username));localStorage.setItem('zrtk_following',JSON.stringify(following))}
function fmt(n){return n>=1000000?(n/1000000).toFixed(1)+'M':n>=1000?(n/1000).toFixed(1)+'K':String(n)}
function toast(msg){toastEl.textContent=msg;toastEl.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toastEl.classList.remove('show'),2200)}
function render(){
 feed.innerHTML='';
 posts.forEach((p,i)=>{
  const card=document.createElement('section');card.className='video-card';card.dataset.index=i;
  if(p.video){const v=document.createElement('video');v.src=p.video;v.playsInline=true;v.loop=true;v.muted=true;v.preload='metadata';v.setAttribute('aria-label','Video post');card.append(v);v.addEventListener('click',()=>{v.muted=!v.muted;toast(v.muted?'Muted':'Sound on')})}
  else{const bg=document.createElement('div');bg.className='video-placeholder';bg.innerHTML='<span>ZRTK</span>';card.append(bg)}
  const info=document.createElement('div');info.className='video-info';info.innerHTML=`<p class="username"></p><p class="caption"></p><div class="sound">♫ Original sound · ${escapeHTML(p.user)}</div>`;info.querySelector('.username').textContent=p.user;info.querySelector('.caption').textContent=p.caption||'';card.append(info);
  const actions=document.createElement('div');actions.className='actions';
  const isLiked=!!liked[i];
  actions.innerHTML=`<button class="action follow" aria-label="Follow"><span class="avatar">${escapeHTML((p.user.replace('@','')[0]||'Z').toUpperCase())}</span><span class="follow-dot">${following[p.user]?'✓':'+'}</span></button><button class="action like ${isLiked?'liked':''}" aria-label="Like"><span>${isLiked?'♥':'♡'}</span><small>${fmt(p.likes+(isLiked?1:0))}</small></button><button class="action comments" aria-label="Comments"><span>◌</span><small>${fmt(p.comments.length)}</small></button><button class="action repost" aria-label="Repost"><span>⟳</span><small>${fmt(p.reposts||0)}</small></button><button class="action share" aria-label="Share"><span>↗</span><small>Share</small></button>`;
  actions.querySelector('.follow').onclick=()=>{following[p.user]=!following[p.user];save();render();toast(following[p.user]?'Following '+p.user:'Unfollowed')};
  actions.querySelector('.like').onclick=()=>{liked[i]=!liked[i];save();render()};
  actions.querySelector('.comments').onclick=()=>openComments(i);
  actions.querySelector('.repost').onclick=()=>{p.reposts=(p.reposts||0)+1;save();render();toast('Reposted')};
  actions.querySelector('.share').onclick=async()=>{const url=location.href.split('#')[0]+'#post-'+i;try{await navigator.clipboard.writeText(url);toast('Link copied')}catch{prompt('Copy this link:',url)}};
  card.append(actions);card.id='post-'+i;feed.append(card);
 });
 setupVideoObserver();
}
function setupVideoObserver(){const videos=[...feed.querySelectorAll('video')];if(!('IntersectionObserver'in window)){videos.forEach(v=>v.play().catch(()=>{}));return}const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting&&e.intersectionRatio>.6){videos.forEach(v=>{if(v===e.target)v.play().catch(()=>{});else v.pause()})}else e.target.pause()}),{root:feed,threshold:[0,.6,1]});videos.forEach(v=>obs.observe(v))}
function openComments(i){activeCommentPost=i;const p=posts[i];document.querySelector('#commentsList').innerHTML=p.comments.map(c=>`<div class="comment"><b>${escapeHTML(c.split(':')[0].includes('@')?c.split(':')[0]:'@user')}</b>${escapeHTML(c.includes(':')?c.slice(c.indexOf(':')+1):c)}</div>`).join('')||'<p class="hint">No comments yet.</p>';document.querySelector('#commentsDialog').showModal()}
function escapeHTML(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
document.querySelector('#commentForm').onsubmit=e=>{e.preventDefault();const input=document.querySelector('#commentInput');const val=input.value.trim();if(!val)return;posts[activeCommentPost].comments.push(username+': '+val);save();input.value='';openComments(activeCommentPost);render();toast('Comment added')};
document.querySelector('#createBtn').onclick=()=>document.querySelector('#createDialog').showModal();
document.querySelector('#postForm').onsubmit=e=>{e.preventDefault();const video=document.querySelector('#videoUrl').value.trim(),caption=document.querySelector('#captionInput').value.trim(),user=document.querySelector('#usernameInput').value.trim()||username;if(!video){toast('Add a direct video URL first');return}posts.unshift({user,caption,video,likes:0,comments:[],reposts:0});save();render();document.querySelector('#createDialog').close();document.querySelector('#postForm').reset();feed.scrollTo({top:0,behavior:'smooth'});toast('Post published')};
document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>document.getElementById(b.dataset.close).close());
document.querySelectorAll('[data-nav]').forEach(b=>b.onclick=()=>{if(b.dataset.nav==='profile'){updateProfile();document.querySelector('#profileDialog').showModal()}else if(b.dataset.nav==='search'){const q=prompt('Search username or caption:');if(q){const found=posts.findIndex(p=>(p.user+p.caption).toLowerCase().includes(q.toLowerCase()));if(found>=0)feed.scrollTo({top:feed.children[found].offsetTop,behavior:'smooth'});else toast('No results')}}else if(b.dataset.nav==='inbox')toast('Inbox is coming soon');else feed.scrollTo({top:0,behavior:'smooth'})});
document.querySelector('#searchBtn').onclick=()=>document.querySelector('[data-nav="search"]').click();
function updateProfile(){document.querySelector('#profileName').textContent=username;document.querySelector('#profilePosts').textContent=posts.filter(p=>p.user===username).length;document.querySelector('#profileFollowers').textContent='0';document.querySelector('#profileLikes').textContent=fmt(posts.filter(p=>p.user===username).reduce((a,p)=>a+p.likes,0))}
document.querySelector('#editProfile').onclick=()=>{const val=prompt('New username (include @):',username);if(val&&val.trim()){username=val.trim().startsWith('@')?val.trim():'@'+val.trim();save();updateProfile();toast('Profile updated')}};
render();