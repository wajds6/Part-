/* PartBart demo application state – persisted locally for an end-to-end prototype. */
const PartBart = (() => {
  const key = 'partBartDataV2';
  const legacyKey = 'partDataV2';
  const seed = {
    language: 'ar',
    jobs: [
      {id:'j1',title:'ممثل خدمة عملاء',company:'أفق للتقنية',city:'الرياض',type:'هجين',field:'خدمة العملاء',salary:'4,500 ريال',hours:'5 ساعات يوميًا',experience:'مبتدئ',skills:['تواصل','خدمة العملاء'],description:'انضم لفريق دعم ودود لمساعدة عملائنا عبر المحادثات والهاتف.',verified:true},
      {id:'j2',title:'مصمم محتوى',company:'استوديو نون',city:'جدة',type:'عن بعد',field:'التسويق',salary:'5,000 ريال',hours:'مرنة',experience:'متوسط',skills:['تصميم','Canva','كتابة'],description:'إنشاء محتوى بصري ونصي لحملات رقمية محلية.',verified:true},
      {id:'j3',title:'مساعد مبرمج',company:'نواة الرقمية',city:'الرياض',type:'حضوري',field:'تقنية',salary:'6,000 ريال',hours:'6 ساعات يوميًا',experience:'مبتدئ',skills:['JavaScript','HTML','CSS'],description:'دور تدريبي عملي للمساعدة في تطوير واجهات الويب.',verified:true},
      {id:'j4',title:'منسق فعاليات',company:'مسار الفعاليات',city:'الدمام',type:'حضوري',field:'إدارة',salary:'4,000 ريال',hours:'مسائي',experience:'متوسط',skills:['تنظيم','تواصل'],description:'تنسيق تجربة الزوار والفرق في فعاليات نهاية الأسبوع.',verified:false},
      {id:'j5',title:'مساعد مبيعات',company:'متجر البيت',city:'مكة',type:'حضوري',field:'مبيعات',salary:'3,800 ريال',hours:'4 ساعات يوميًا',experience:'مبتدئ',skills:['مبيعات','تواصل'],description:'استقبال العملاء وترتيب المنتجات وتحقيق تجربة شراء مميزة.',verified:true},
      {id:'j6',title:'كاتب محتوى',company:'سطر',city:'المدينة',type:'عن بعد',field:'التسويق',salary:'4,200 ريال',hours:'مرنة',experience:'مبتدئ',skills:['كتابة','SEO'],description:'كتابة مقالات وصفحات تعريفية باللغة العربية.',verified:true}
    ], saved:[], applications:[], notifications:[{id:'n1',text:'أهلًا بك في بارت، جهّز ملفك للبدء.',read:false,date:'الآن'}], contracts:[{id:'c1',job:'مساعد مبرمج',company:'نواة الرقمية',status:'بانتظار التوقيع',date:'22 يوليو 2026',signed:false}], ratings:[]
  };
  const data = () => { try { const stored=localStorage.getItem(key)||localStorage.getItem(legacyKey)||'{}'; return {...seed,...JSON.parse(stored)}; } catch { return structuredClone(seed); } };
  const save = d => localStorage.setItem(key, JSON.stringify(d));
  const user = () => JSON.parse(localStorage.getItem('currentUser')||'null');
  const match = job => { const skills=(user()?.skills||'').toLowerCase(); let score=58; job.skills.forEach(s=>{if(skills.includes(s.toLowerCase()))score+=11}); if(user()?.city===job.city)score+=12; if(user()?.remote==='نعم'&&job.type==='عن بعد')score+=8; return Math.min(score,98); };
  const toast=(message,type='success')=>{let el=document.querySelector('.part-toast');if(!el){el=document.createElement('div');el.className='part-toast';document.body.append(el)}el.textContent=message;el.dataset.type=type;el.classList.add('show');setTimeout(()=>el.classList.remove('show'),3200)};
  const notify=text=>{const d=data();d.notifications.unshift({id:crypto.randomUUID(),text,read:false,date:'الآن'});save(d);updateBadge()};
  const updateBadge=()=>{const count=data().notifications.filter(n=>!n.read).length;document.querySelectorAll('[data-notification-count]').forEach(x=>{x.textContent=count;x.hidden=!count})};
  const saveJob=id=>{const d=data();d.saved.includes(id)?d.saved=d.saved.filter(x=>x!==id):d.saved.push(id);save(d);toast(d.saved.includes(id)?'تم حفظ الوظيفة':'تمت إزالة الوظيفة من المحفوظة');};
  const apply=id=>{const d=data(), job=d.jobs.find(j=>j.id===id);if(!job)return;if(d.applications.some(a=>a.jobId===id)){toast('قدّمت على هذه الوظيفة مسبقًا','info');return}d.applications.unshift({id:crypto.randomUUID(),jobId:id,title:job.title,company:job.company,status:'قيد المراجعة',date:new Date().toLocaleDateString('ar-SA')});save(d);notify(`تم إرسال طلبك إلى ${job.company} وهو قيد المراجعة.`);toast('تم إرسال طلبك بنجاح ✓');setTimeout(()=>location.href='dashboard.html#applications',650)};
  const postJob=job=>{const d=data();job.id=crypto.randomUUID();job.skills=(job.skills||'').split(',').map(s=>s.trim()).filter(Boolean);job.company=user()?.companyName||'جهة جديدة';job.verified=false;d.jobs.unshift(job);save(d);notify(`تم نشر وظيفة ${job.title} بنجاح.`);};
  const setLanguage=lang=>{const d=data();d.language=lang;save(d);document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';document.body.classList.toggle('lang-en',lang==='en');document.querySelectorAll('[data-lang]').forEach(b=>b.textContent=lang==='ar'?'EN 🇬🇧':'عربي 🇸🇦');};
  const init=()=>{const lang=data().language||'ar';setLanguage(lang);updateBadge();document.addEventListener('click',e=>{const b=e.target.closest('[data-lang]');if(b)setLanguage(document.documentElement.lang==='ar'?'en':'ar')});if(!document.querySelector('.part-chat')){const c=document.createElement('div');c.className='part-chat';c.innerHTML='<button aria-label="مساعد بارت">💬</button><section hidden><b>مساعد بارت</b><p>أهلًا! اسألني عن البحث أو التقديم أو العقود.</p><div class="chat-options"><button>كيف أقدم؟</button><button>اقترح وظيفة</button></div></section>';document.body.append(c);c.querySelector('button').onclick=()=>c.querySelector('section').hidden=!c.querySelector('section').hidden;c.querySelectorAll('.chat-options button').forEach(b=>b.onclick=()=>{c.querySelector('section').insertAdjacentHTML('beforeend',`<p><b>بارت:</b> ${b.textContent==='كيف أقدم؟'?'افتح تفاصيل الوظيفة ثم اختر «تقدم الآن».':'جرّب صفحة توصياتي الذكية أو اختبار اكتشف المناسب لك.'}</p>`)})}};
  return {data,save,user,match,toast,notify,updateBadge,saveJob,apply,postJob,setLanguage,init};
})();
document.addEventListener('DOMContentLoaded',PartBart.init);
