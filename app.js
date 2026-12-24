const icons = {
  home:'<svg viewBox="0 0 24 24"><path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/></svg>',
  phone:'<svg viewBox="0 0 24 24"><rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/></svg>',
  wifi:'<svg viewBox="0 0 24 24"><path d="M5 12a10 10 0 0 1 14 0"/><path d="M8 15a6 6 0 0 1 8 0"/><path d="M11 18a2 2 0 0 1 2 0"/></svg>',
  card:'<svg viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg>',
  history:'<svg viewBox="0 0 24 24"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l3 2"/></svg>',
  users:'<svg viewBox="0 0 24 24"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  settings:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-1.42 1.42-.06-.06a1.7 1.7 0 0 0-1.88-.34 1.7 1.7 0 0 0-1 1.55V20h-2v-.49a1.7 1.7 0 0 0-1-1.55 1.7 1.7 0 0 0-1.88.34l-.06.06-1.42-1.42.06-.06A1.7 1.7 0 0 0 9.4 15a1.7 1.7 0 0 0-1.55-1H7v-2h.85A1.7 1.7 0 0 0 9.4 11a1.7 1.7 0 0 0-.34-1.88l-.06-.06 1.42-1.42.06.06A1.7 1.7 0 0 0 12.36 8a1.7 1.7 0 0 0 1-1.55V6h2v.45a1.7 1.7 0 0 0 1 1.55 1.7 1.7 0 0 0 1.88-.34l.06-.06 1.42 1.42-.06.06A1.7 1.7 0 0 0 19.32 11a1.7 1.7 0 0 0 1.55 1h.49v2h-.49A1.7 1.7 0 0 0 19.4 15z"/></svg>',
  logout:'<svg viewBox="0 0 24 24"><path d="M10 17l5-5-5-5"/><path d="M15 12H3"/><path d="M14 3h5a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-5"/></svg>',
  menu:'<svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16"/></svg>',
  bell:'<svg viewBox="0 0 24 24"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/></svg>',
  trend:'<svg viewBox="0 0 24 24"><path d="M3 17l6-6 4 4 8-8"/><path d="M14 7h7v7"/></svg>',
  receipt:'<svg viewBox="0 0 24 24"><path d="M6 2v20l3-2 3 2 3-2 3 2V2l-3 2-3-2-3 2-3-2z"/><path d="M9 9h6M9 13h6"/></svg>',
  'chevron-left':'<svg viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6"/></svg>',
  shield:'<svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/></svg>',
  bolt:'<svg viewBox="0 0 24 24"><path d="M13 2L3 14h8l-1 8 10-12h-8l1-8z"/></svg>',
  hash:'<svg viewBox="0 0 24 24"><path d="M5 9h14M5 15h14M8 3L6 21M18 3l-2 18"/></svg>',
  gift:'<svg viewBox="0 0 24 24"><rect x="3" y="8" width="18" height="13" rx="1"/><path d="M12 8v13M2 8h20M12 8H7.5A2.5 2.5 0 1 1 12 5.5V8zm0 0h4.5A2.5 2.5 0 1 0 12 5.5V8z"/></svg>',
  game:'<svg viewBox="0 0 24 24"><path d="M8 12h8M12 8v8"/><path d="M7 7h10a5 5 0 0 1 5 5v6l-4-3H6l-4 3v-6a5 5 0 0 1 5-5z"/></svg>',
  play:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M10 8l6 4-6 4V8z"/></svg>',
  download:'<svg viewBox="0 0 24 24"><path d="M12 3v12"/><path d="M7 10l5 5 5-5"/><path d="M5 21h14"/></svg>',
  plug:'<svg viewBox="0 0 24 24"><path d="M12 22v-5M9 8V2M15 8V2M6 8h12v3a6 6 0 0 1-12 0V8z"/></svg>',
  check:'<svg viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5"/></svg>'
};

document.querySelectorAll('[data-icon]').forEach(el => {
  const name = el.dataset.icon;
  el.innerHTML = icons[name] || '';
});

const transactions = [
  {tx:'TX-20841',type:'شحن هاتف',number:'0550 123 456',amount:'500 دج',profit:'25 دج',status:'ناجحة',time:'10:42 ص',operator:'Mobilis',kind:'mobile'},
  {tx:'TX-20840',type:'شحن آيدوم',number:'2134 5521',amount:'2000 دج',profit:'80 دج',status:'ناجحة',time:'10:31 ص',operator:'',kind:'idoom'},
  {tx:'TX-20839',type:'بطاقة رقمية',number:'Google Play',amount:'1000 دج',profit:'50 دج',status:'قيد الانتظار',time:'09:58 ص',operator:'',kind:'card'},
  {tx:'TX-20838',type:'شحن هاتف',number:'0661 987 123',amount:'100 دج',profit:'5 دج',status:'ناجحة',time:'09:44 ص',operator:'Djezzy',kind:'mobile'},
  {tx:'TX-20837',type:'شحن هاتف',number:'0770 456 789',amount:'500 دج',profit:'25 دج',status:'ناجحة',time:'09:12 ص',operator:'Ooredoo',kind:'mobile'}
];

const transactionIcon = t => `<span class="transaction"><span class="tx-icon ${t.kind}">${icons[t.kind === 'idoom' ? 'wifi' : t.kind === 'card' ? 'card' : 'phone']}</span><strong>${t.type}</strong></span>`;
function statusHtml(status) { return `<span class="status ${status === 'ناجحة' ? 'success' : 'pending'}">${status}</span>`; }
document.getElementById('recentRows').innerHTML = transactions.slice(0,4).map(t => `<tr><td>${transactionIcon(t)}</td><td dir="ltr">${t.number}</td><td>${t.amount}</td><td>${t.profit}</td><td>${statusHtml(t.status)}</td><td>${t.time}</td></tr>`).join('');

function renderHistory() {
  const q = document.getElementById('searchHistory').value.trim();
  const status = document.getElementById('statusFilter').value;
  const filtered = transactions.filter(t => (status === 'all' || t.status === status) && (!q || `${t.tx} ${t.number} ${t.type}`.includes(q)));
  document.getElementById('historyRows').innerHTML = filtered.map(t => `<tr><td>${t.tx}</td><td>${t.type}</td><td dir="ltr">${t.number}</td><td>${t.amount}</td><td>${t.profit}</td><td>${statusHtml(t.status)}</td><td>24 ديسمبر 2026</td></tr>`).join('');
}
document.getElementById('searchHistory').addEventListener('input', renderHistory);
document.getElementById('statusFilter').addEventListener('change', renderHistory);
renderHistory();

const merchants = [
  {name:'نور الدين',phone:'0550 45 12 78',balance:'18,400 دج',profit:'1,240 دج',status:'نشط'},
  {name:'أمينة التجارية',phone:'0661 89 22 10',balance:'42,100 دج',profit:'3,850 دج',status:'نشط'},
  {name:'متجر الأمل',phone:'0770 12 33 44',balance:'9,750 دج',profit:'620 دج',status:'نشط'},
  {name:'شبكة البركة',phone:'0799 55 66 21',balance:'0 دج',profit:'1,100 دج',status:'متوقف'}
];
document.getElementById('merchantRows').innerHTML = merchants.map(m => `<tr><td><strong>${m.name}</strong></td><td dir="ltr">${m.phone}</td><td>${m.balance}</td><td>${m.profit}</td><td>${m.status === 'نشط' ? '<span class="status success">نشط</span>' : '<span class="status pending">متوقف</span>'}</td><td><div class="merchant-actions"><button>عرض</button><button>تعديل</button></div></td></tr>`).join('');

const pageTitles = {home:'لوحة التحكم',mobile:'شحن رصيد الهاتف',idoom:'شحن آيدوم',cards:'البطاقات الرقمية',history:'سجل العمليات',merchants:'حسابات التجار',admin:'لوحة المسؤول'};
function goPage(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById(page).classList.add('active');
  document.querySelectorAll('.nav-item[data-page]').forEach(b => b.classList.toggle('active', b.dataset.page === page));
  document.getElementById('pageTitle').textContent = pageTitles[page];
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('overlay').classList.remove('show');
  window.scrollTo({top:0, behavior:'smooth'});
}
document.querySelectorAll('[data-page]').forEach(btn => btn.addEventListener('click', () => goPage(btn.dataset.page)));
document.querySelectorAll('[data-page-link]').forEach(btn => btn.addEventListener('click', () => goPage(btn.dataset.pageLink)));

document.querySelectorAll('.operator').forEach(label => label.addEventListener('change', () => {
  document.querySelectorAll('.operator').forEach(l => l.classList.remove('selected'));
  label.classList.add('selected');
}));
document.querySelectorAll('.idoom-type').forEach(label => label.addEventListener('change', () => {
  document.querySelectorAll('.idoom-type').forEach(l => l.classList.remove('selected'));
  label.classList.add('selected');
}));

const toast = document.getElementById('toast');
function showToast(title, text) {
  document.getElementById('toastTitle').textContent = title;
  document.getElementById('toastText').textContent = text;
  toast.classList.add('show');
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => toast.classList.remove('show'), 3200);
}
document.getElementById('mobileForm').addEventListener('submit', e => {
  e.preventDefault();
  showToast('تمت المحاكاة بنجاح', 'لم يتم خصم أي رصيد حقيقي');
});
document.getElementById('idoomForm').addEventListener('submit', e => {
  e.preventDefault();
  showToast('تمت المحاكاة بنجاح', 'لم يتم تنفيذ شحن آيدوم حقيقي');
});
document.querySelectorAll('[data-card]').forEach(btn => btn.addEventListener('click', () => showToast('تم اختيار البطاقة', `${btn.dataset.card} — وضع تجريبي`)));
document.getElementById('exportBtn').addEventListener('click', () => showToast('التصدير جاهز', 'سيتم تفعيل تصدير Excel عند الربط الرسمي'));
document.getElementById('addMerchant').addEventListener('click', () => showToast('إضافة تاجر', 'نموذج إضافة التاجر جاهز للتخصيص'));
document.getElementById('logoutBtn').addEventListener('click', () => showToast('تسجيل الخروج', 'هذه نسخة تجريبية دون تسجيل دخول'));

document.getElementById('menuBtn').addEventListener('click', () => {
  document.getElementById('sidebar').classList.add('open');
  document.getElementById('overlay').classList.add('show');
});
document.getElementById('overlay').addEventListener('click', () => {
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('overlay').classList.remove('show');
});
