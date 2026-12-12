import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js';
import { getFirestore, collection, doc, getDocs, onSnapshot, setDoc, deleteDoc, writeBatch } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js';
import { getAuth, signInWithEmailAndPassword, signOut, onAuthStateChanged } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js';
import { firebaseConfig, ADMIN_EMAIL } from './firebase-config.js';
import seedProducts from './menu-data.json' with { type: 'json' };
const $=id=>document.getElementById(id), categories=['پیتزا','برگر','ساندویچ','سوخاری','پیش غذا','سالاد','پاستا','استیک','نوشیدنی'];
let db,auth,products=[],selected='همه',editing=null,unsubscribe=null;
const configured=!firebaseConfig.apiKey.startsWith('YOUR_')&&!firebaseConfig.projectId.startsWith('YOUR_');
if(configured){const app=initializeApp(firebaseConfig);db=getFirestore(app);auth=getAuth(app);watchProducts();onAuthStateChanged(auth,u=>{const ok=u&&u.email?.toLowerCase()===ADMIN_EMAIL.toLowerCase();$('loginBox').classList.toggle('hidden',!!ok);$('adminBox').classList.toggle('hidden',!ok);$('who').textContent=ok?u.email:'';if(u&&!ok)signOut(auth);});}else{$('status').textContent='نسخه آماده است؛ برای فعال شدن منوی آنلاین، تنظیمات Firebase باید تکمیل شود.';products=seedProducts;render();}
function watchProducts(){unsubscribe=onSnapshot(collection(db,'products'),snap=>{products=snap.docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>(a.sort??0)-(b.sort??0));$('status').textContent='منو به‌روز است';render();renderAdmin();},e=>{$('status').textContent='خطا در دریافت منو: '+e.message;});}
const categoryPhotos={
  'پیتزا':'https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=900&q=82',
  'برگر':'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=82',
  'ساندویچ':'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=900&q=82',
  'سوخاری':'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=900&q=82',
  'پیش غذا':'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=82',
  'سالاد':'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=82',
  'پاستا':'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=900&q=82',
  'استیک':'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=900&q=82',
  'نوشیدنی':'https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=900&q=82'
};
function productPhoto(p){return p.image||categoryPhotos[p.category]||categoryPhotos['پیش غذا'];}
function money(v){return v==null||v===''?'':Number(v).toLocaleString('fa-IR')+' تومان'}
function render(){const nav=$('categories');nav.innerHTML='';['همه',...categories].forEach(c=>{const b=document.createElement('button');b.textContent=c;b.className=selected===c?'active':'';b.onclick=()=>{selected=c;render()};nav.append(b)});const q=$('search').value.trim().toLowerCase();const visible=products.filter(p=>p.active!==false&&(selected==='همه'||p.category===selected)&&(`${p.name} ${p.description||''} ${p.group||''}`).toLowerCase().includes(q));const root=$('menu');root.innerHTML='';let last='';visible.forEach(p=>{const g=p.category+(p.group?' · '+p.group:'');if(g!==last){const h=document.createElement('h2');h.className='groupTitle';h.textContent=g;root.append(h);last=g}const row=document.createElement('article');
row.className='item';

const photo=document.createElement('img');
photo.className='itemPhoto';
photo.src=productPhoto(p);
photo.alt=p.name;
photo.loading='lazy';

const info=document.createElement('div');
info.className='itemInfo';

const h=document.createElement('h3');
h.textContent=p.name;

const d=document.createElement('p');
d.textContent=p.description||'';

info.append(h,d);

const price=document.createElement('div');
price.className='price';
price.textContent=money(p.price)||(p.secondPrice!=null?money(p.secondPrice):'');

row.append(photo,info,price);
root.append(row);const info=document.createElement('div');const h=document.createElement('h3');h.textContent=p.name;const d=document.createElement('p');d.textContent=p.description||'';info.append(h,d);const price=document.createElement('div');price.className='price';price.textContent=money(p.price)||(p.secondPrice!=null?money(p.secondPrice):'');row.append(info,price);root.append(row)});if(!visible.length)root.innerHTML='<div class="empty">محصولی برای نمایش پیدا نشد.</div>';}
$('search').addEventListener('input',render);$('adminOpen').onclick=()=>{$('adminModal').classList.remove('hidden')};$('closeAdmin').onclick=()=>$('adminModal').classList.add('hidden');$('closeEdit').onclick=()=>$('editModal').classList.add('hidden');
$('login').onclick=async()=>{ $('loginError').textContent='';try{const email=$('email').value.trim();if(email.toLowerCase()!==ADMIN_EMAIL.toLowerCase())throw new Error('این ایمیل، ایمیل مدیر تعریف‌شده نیست.');await signInWithEmailAndPassword(auth,email,$('password').value);}catch(e){$('loginError').textContent='ورود ناموفق: '+e.message}};
$('logout').onclick=()=>signOut(auth);$('seed').onclick=async()=>{try{const snap=await getDocs(collection(db,'products'));if(!snap.empty){alert('مجموعه محصولات خالی نیست؛ برای جلوگیری از تکرار، بارگذاری انجام نشد.');return}for(let i=0;i<seedProducts.length;i+=450){const batch=writeBatch(db);seedProducts.slice(i,i+450).forEach(p=>batch.set(doc(db,'products',p.id),p));await batch.commit()}alert('منوی اولیه مانچی بارگذاری شد.')}catch(e){alert('خطا: '+e.message)}};
function categoryOptions(){ $('pCategory').innerHTML=categories.map(c=>`<option>${c}</option>`).join('') }
function openEditor(p=null){editing=p;$('editTitle').textContent=p?'ویرایش محصول':'افزودن محصول';categoryOptions();$('pName').value=p?.name||'';$('pCategory').value=p?.category||categories[0];$('pDesc').value=p?.description||'';$('pPrice').value=p?.price??'';$('pSecond').value=p?.secondPrice??'';$('pActive').checked=p?.active!==false;$('deleteProduct').style.display=p?'':'none';$('saveError').textContent='';$('editModal').classList.remove('hidden')}
$('add').onclick=()=>openEditor();$('saveProduct').onclick=async()=>{try{const name=$('pName').value.trim();if(!name)throw new Error('نام محصول را وارد کن.');const id=editing?.id||('item-'+Date.now());const data={name,category:$('pCategory').value,description:$('pDesc').value.trim(),price:$('pPrice').value===''?null:Number($('pPrice').value),secondPrice:$('pSecond').value===''?null:Number($('pSecond').value),active:$('pActive').checked,sort:editing?.sort??products.length};await setDoc(doc(db,'products',id),data);$('editModal').classList.add('hidden')}catch(e){$('saveError').textContent=e.message}};
$('deleteProduct').onclick=async()=>{if(!editing||!confirm('این محصول حذف شود؟'))return;try{await deleteDoc(doc(db,'products',editing.id));$('editModal').classList.add('hidden')}catch(e){$('saveError').textContent=e.message}};
function renderAdmin(){if(!auth?.currentUser||auth.currentUser.email?.toLowerCase()!==ADMIN_EMAIL.toLowerCase())return;const root=$('adminList');root.innerHTML='';products.forEach(p=>{const r=document.createElement('div');r.className='adminRow';const info=document.createElement('div');info.textContent=p.name;const sm=document.createElement('small');sm.textContent=p.category+' · '+(money(p.price)||'بدون قیمت')+(p.active===false?' · غیرفعال':'');info.append(sm);const b=document.createElement('button');b.className='outline';b.textContent='ویرایش';b.onclick=()=>openEditor(p);r.append(info,b);root.append(r)})}
