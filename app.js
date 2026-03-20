const invoicesData = [
  { id:'#INV-2024-001', initials:'SC', customer:'Skyline Corp',    email:'billing@skyline.com',  amount:4500,  date:'Oct 12, 2023', status:'paid'    },
  { id:'#INV-2024-002', initials:'NK', customer:'Nova Kine',       email:'finance@nova.io',       amount:1280,  date:'Oct 10, 2023', status:'pending' },
  { id:'#INV-2024-003', initials:'AD', customer:'Apex Digital',    email:'accounts@apex.tech',    amount:8900,  date:'Oct 08, 2023', status:'paid'    },
  { id:'#INV-2024-004', initials:'LM', customer:'Luna Media',      email:'bill@luna.com',         amount:3150,  date:'Sep 28, 2023', status:'overdue' },
  { id:'#INV-2024-005', initials:'VS', customer:'Vertex Systems',  email:'v.systems@corp.net',    amount:6200,  date:'Oct 05, 2023', status:'paid'    },
  { id:'#INV-2024-006', initials:'TF', customer:'TechFlow Inc.',   email:'finance@techflow.io',   amount:2400,  date:'Oct 01, 2023', status:'paid'    },
  { id:'#INV-2024-007', initials:'BP', customer:'Blue Peak Ltd.',  email:'accounts@bluepeak.co',  amount:7800,  date:'Sep 25, 2023', status:'pending' },
  { id:'#INV-2024-008', initials:'NC', customer:'Nexus Corp',      email:'billing@nexus.io',      amount:5600,  date:'Sep 22, 2023', status:'paid'    },
  { id:'#INV-2024-009', initials:'OL', customer:'Orbit Labs',      email:'pay@orbitlabs.dev',     amount:1900,  date:'Sep 18, 2023', status:'paid'    },
  { id:'#INV-2024-010', initials:'SD', customer:'Solar Dynamics',  email:'finance@solar.co',      amount:4100,  date:'Sep 15, 2023', status:'overdue' },
  { id:'#INV-2024-011', initials:'PW', customer:'Prime Wave',      email:'billing@primewave.com', amount:3300,  date:'Sep 10, 2023', status:'paid'    },
  { id:'#INV-2024-012', initials:'CB', customer:'CloudBase',       email:'ops@cloudbase.io',      amount:8250,  date:'Sep 08, 2023', status:'paid'    },
  { id:'#INV-2024-013', initials:'HR', customer:'Horizon Reach',   email:'hr@horizonreach.net',   amount:990,   date:'Sep 04, 2023', status:'pending' },
  { id:'#INV-2024-014', initials:'ZL', customer:'Zeta Labs',       email:'pay@zeta.dev',          amount:12400, date:'Aug 30, 2023', status:'paid'    },
  { id:'#INV-2024-015', initials:'SP', customer:'Spark Platform',  email:'billing@spark.io',      amount:2750,  date:'Aug 27, 2023', status:'paid'    },
];

const customersData = [
  { name:'Sarah Jenkins',   email:'sarah.j@acme.corp',     ltv:'$14,250.00', plan:'Enterprise', joinDate:'Oct 12, 2021', status:'active'  },
  { name:'Michael Chen',    email:'m.chen@hyperion.io',    ltv:'$2,400.00',  plan:'Pro',        joinDate:'Jan 04, 2024', status:'new'     },
  { name:'Elena Rodriguez', email:'elena@vortex.design',   ltv:'$8,920.00',  plan:'Pro',        joinDate:'May 19, 2022', status:'churned' },
  { name:'Julian Marsh',    email:'marsh@nexus.tech',      ltv:'$32,150.00', plan:'Enterprise', joinDate:'Feb 14, 2020', status:'active'  },
  { name:'Diana Prince',    email:'diana@themis.agency',   ltv:'$1,100.00',  plan:'Starter',    joinDate:'Dec 02, 2023', status:'active'  },
  { name:'Kai Sorensen',    email:'k.sorensen@driftio.co', ltv:'$5,600.00',  plan:'Pro',        joinDate:'Mar 08, 2023', status:'active'  },
  { name:'Priya Nair',      email:'priya@lunarsys.ai',     ltv:'$18,000.00', plan:'Enterprise', joinDate:'Jun 11, 2022', status:'active'  },
  { name:'Tom Fischer',     email:'tom@cloudnine.eu',      ltv:'$890.00',    plan:'Starter',    joinDate:'Nov 30, 2023', status:'new'     },
  { name:'Amara Osei',      email:'amara@datapulse.io',    ltv:'$3,200.00',  plan:'Pro',        joinDate:'Jul 21, 2023', status:'active'  },
  { name:'Liu Wei',         email:'wei@synapse.cn',        ltv:'$24,500.00', plan:'Enterprise', joinDate:'Apr 02, 2021', status:'active'  },
  { name:'Carlos Vega',     email:'c.vega@blocksync.co',   ltv:'$4,100.00',  plan:'Pro',        joinDate:'Aug 14, 2023', status:'churned' },
  { name:'Nora Lund',       email:'nora@brightlab.no',     ltv:'$1,560.00',  plan:'Starter',    joinDate:'Jan 19, 2024', status:'new'     },
];

const subscriptionsData = [
  { initials:'V',  bg:'var(--secondary-container)', color:'var(--primary)',   customer:'Vercel Inc.',    email:'billing@vercel.com', plan:'Enterprise', billing:'ANNUAL',  seats:142, renewal:'Oct 12, 2024', autoRenew:true,  mrr:2840, status:'active'  },
  { initials:'G',  bg:'#f0fdf4',                    color:'var(--tertiary)', customer:'GitHub',          email:'ops@github.com',     plan:'Enterprise', billing:'ANNUAL',  seats:850, renewal:'Jan 15, 2025', autoRenew:true,  mrr:12750, status:'active' },
  { initials:'L',  bg:'var(--primary-fixed)',        color:'var(--primary)',   customer:'Linear Corp',    email:'billing@linear.app', plan:'Starter',    billing:'MONTHLY', seats:12,  renewal:'Oct 01, 2023', autoRenew:false, mrr:0,    status:'trialing'},
  { initials:'S',  bg:'#fef3c7',                    color:'#d97706',          customer:'Stripe Soft',    email:'account@stripe.com', plan:'Professional',billing:'MONTHLY',seats:24,  renewal:'Sep 28, 2023', autoRenew:false, mrr:480,  status:'pastdue' },
  { initials:'F',  bg:'#eff6ff',                    color:'#3b82f6',          customer:'Figma Design',   email:'billing@figma.com',  plan:'Professional',billing:'ANNUAL',  seats:38,  renewal:'Nov 08, 2024', autoRenew:true,  mrr:760,  status:'active'  },
  { initials:'N',  bg:'#f5f3ff',                    color:'#7c3aed',          customer:'Notion Labs',    email:'ops@notion.so',      plan:'Enterprise', billing:'ANNUAL',  seats:215, renewal:'Dec 01, 2024', autoRenew:true,  mrr:4300, status:'active'  },
  { initials:'D',  bg:'rgba(186,26,26,0.1)',         color:'var(--error)',     customer:'Datadog',        email:'billing@datadoghq.com',plan:'Enterprise',billing:'ANNUAL', seats:90,  renewal:'Nov 12, 2023', autoRenew:false, mrr:1800, status:'pastdue' },
  { initials:'A',  bg:'#ecfdf5',                    color:'#10b981',          customer:'Asana Corp',     email:'pay@asana.com',      plan:'Professional',billing:'MONTHLY',seats:55,  renewal:'Oct 21, 2023', autoRenew:true,  mrr:1100, status:'active'  },
  { initials:'SN', bg:'#f0f9ff',                    color:'#0284c7',          customer:'Snowflake',      email:'ar@snowflake.com',   plan:'Enterprise', billing:'ANNUAL',  seats:320, renewal:'Nov 15, 2023', autoRenew:true,  mrr:6400, status:'active'  },
  { initials:'Z',  bg:'var(--primary-fixed)',        color:'var(--primary)',   customer:'Zoom Video',     email:'billing@zoom.us',    plan:'Professional',billing:'MONTHLY',seats:18,  renewal:'Oct 30, 2023', autoRenew:false, mrr:360,  status:'trialing'},
];

const PER_PAGE = 5;

function fmt(amount) {
  return '$' + amount.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

function statusBadge(status) {
  const map = { paid:'badge-success', pending:'badge-secondary', overdue:'badge-error', active:'badge-success', new:'badge-primary', churned:'badge-error', trialing:'badge-neutral', pastdue:'badge-error' };
  return `<span class="badge ${map[status] || 'badge-neutral'}">${status.toUpperCase()}</span>`;
}

function avatar(initials, bg, color) {
  return `<div style="width:32px;height:32px;border-radius:50%;background:${bg};display:flex;align-items:center;justify-content:center;font-weight:700;font-size:0.75rem;color:${color};flex-shrink:0;">${initials}</div>`;
}

function buildPagination(containerId, currentPage, totalPages, setter) {
  const el = document.getElementById(containerId);
  if (!el) return;
  let html = `<button class="page-btn" onclick="${setter}(Math.max(1,${currentPage}-1))"><span class="material-symbols-outlined">chevron_left</span></button>`;
  for (let i = 1; i <= totalPages; i++) {
    html += `<button class="page-btn${i === currentPage ? ' active' : ''}" onclick="${setter}(${i})">${i}</button>`;
  }
  html += `<button class="page-btn" onclick="${setter}(Math.min(${totalPages},${currentPage}+1))"><span class="material-symbols-outlined">chevron_right</span></button>`;
  el.innerHTML = html;
}

let invoicePage = 1;

function renderInvoices() {
  const search = (document.getElementById('inv-search')?.value || '').toLowerCase();
  const status = document.getElementById('inv-status-filter')?.value || 'all';

  const filtered = invoicesData.filter(inv => {
    const matchSearch = !search || inv.customer.toLowerCase().includes(search) || inv.id.toLowerCase().includes(search);
    const matchStatus = status === 'all' || inv.status === status;
    return matchSearch && matchStatus;
  });

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / PER_PAGE));
  if (invoicePage > totalPages) invoicePage = totalPages;
  const slice = filtered.slice((invoicePage - 1) * PER_PAGE, invoicePage * PER_PAGE);

  const tbody = document.getElementById('invoices-tbody');
  if (!tbody) return;

  tbody.innerHTML = slice.map(inv => {
    const rowStyle = inv.status === 'overdue' ? ' style="background:rgba(186,26,26,0.02)"' : '';
    const avBg = inv.status === 'overdue' ? 'var(--error-container)' : 'var(--surface-container)';
    const avColor = inv.status === 'overdue' ? 'var(--error)' : 'var(--on-surface-variant)';
    return `<tr${rowStyle}>
      <td class="fw-700 text-primary">${inv.id}</td>
      <td><div class="flex items-center gap-3">${avatar(inv.initials, avBg, avColor)}<div><p class="fw-700">${inv.customer}</p><p class="text-muted" style="font-size:0.75rem">${inv.email}</p></div></div></td>
      <td class="fw-700">${fmt(inv.amount)}</td>
      <td class="text-muted">${inv.date}</td>
      <td style="text-align:center">${statusBadge(inv.status)}</td>
      <td style="text-align:right"><button class="icon-btn" onclick="rowAction('invoice','${inv.id}')"><span class="material-symbols-outlined">more_vert</span></button></td>
    </tr>`;
  }).join('');

  const info = document.getElementById('invoices-info');
  if (info) {
    const from = total ? (invoicePage - 1) * PER_PAGE + 1 : 0;
    const to   = Math.min(invoicePage * PER_PAGE, total);
    info.innerHTML = `Showing <strong>${from}–${to}</strong> of <strong>${total}</strong> invoices`;
  }

  buildPagination('invoices-pagination', invoicePage, totalPages, 'setInvoicePage');
}

function setInvoicePage(p) { invoicePage = p; renderInvoices(); }

function submitNewInvoice(e) {
  e.preventDefault();
  const f = e.target;
  const dateVal = f.date.value;
  const dateStr = dateVal ? new Date(dateVal).toLocaleDateString('en-US',{month:'short',day:'2-digit',year:'numeric'}) : '—';
  const customer = f.customer.value.trim();
  const initials = customer.split(' ').map(w => w[0]).join('').toUpperCase().slice(0,2);
  const newId = '#INV-2024-' + String(invoicesData.length + 1).padStart(3,'0');
  invoicesData.unshift({ id: newId, initials, customer, email: f.email.value.trim(), amount: parseFloat(f.amount.value), date: dateStr, status: f.status.value });
  invoicePage = 1;
  renderInvoices();
  closeModal('modal-new-invoice');
  e.target.reset();
  showToast('Invoice ' + newId + ' created', 'success');
}

let customerPage = 1;

function renderCustomers() {
  const status = document.getElementById('cust-status-filter')?.value || 'all';
  const plan   = document.getElementById('cust-plan-filter')?.value   || 'all';

  const filtered = customersData.filter(c => {
    return (status === 'all' || c.status === status) && (plan === 'all' || c.plan === plan);
  });

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / PER_PAGE));
  if (customerPage > totalPages) customerPage = totalPages;
  const slice = filtered.slice((customerPage - 1) * PER_PAGE, customerPage * PER_PAGE);

  const tbody = document.getElementById('customers-tbody');
  if (!tbody) return;

  tbody.innerHTML = slice.map(c => {
    const initials = c.name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0,2);
    return `<tr>
      <td><div class="flex items-center gap-3">${avatar(initials, 'var(--surface-container)', 'var(--on-surface-variant)')}<div><p class="fw-700 fs-sm">${c.name}</p><p class="text-muted" style="font-size:0.6875rem">${c.email}</p></div></div></td>
      <td>${statusBadge(c.status)}</td>
      <td class="fw-600">${c.ltv}</td>
      <td class="text-muted fw-500">${c.plan}</td>
      <td class="text-muted">${c.joinDate}</td>
      <td style="text-align:right"><button class="icon-btn" onclick="rowAction('customer','${c.name}')"><span class="material-symbols-outlined">more_vert</span></button></td>
    </tr>`;
  }).join('');

  const info = document.getElementById('customers-info');
  if (info) {
    const from = total ? (customerPage - 1) * PER_PAGE + 1 : 0;
    const to   = Math.min(customerPage * PER_PAGE, total);
    info.textContent = `Showing ${from}–${to} of ${total} customers`;
  }

  buildPagination('customers-pagination', customerPage, totalPages, 'setCustomerPage');
}

function setCustomerPage(p) { customerPage = p; renderCustomers(); }

function submitNewCustomer(e) {
  e.preventDefault();
  const f = e.target;
  const dateVal = f.joinDate.value;
  const dateStr = dateVal ? new Date(dateVal).toLocaleDateString('en-US',{month:'short',day:'2-digit',year:'numeric'}) : '—';
  customersData.unshift({ name: f.name.value.trim(), email: f.email.value.trim(), ltv: '$0.00', plan: f.plan.value, joinDate: dateStr, status: f.status.value });
  customerPage = 1;
  renderCustomers();
  closeModal('modal-new-customer');
  e.target.reset();
  showToast('Customer "' + f.name.value.trim() + '" added', 'success');
}

let subscriptionPage = 1;

function renderSubscriptions() {
  const plan   = document.getElementById('sub-plan-filter')?.value   || 'all';
  const status = document.getElementById('sub-status-filter')?.value || 'all';

  const filtered = subscriptionsData.filter(s => {
    return (plan === 'all' || s.plan === plan) && (status === 'all' || s.status === status);
  });

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / PER_PAGE));
  if (subscriptionPage > totalPages) subscriptionPage = totalPages;
  const slice = filtered.slice((subscriptionPage - 1) * PER_PAGE, subscriptionPage * PER_PAGE);

  const tbody = document.getElementById('subscriptions-tbody');
  if (!tbody) return;

  const planColor = { Enterprise:'var(--primary)', Professional:'var(--secondary)', Starter:'var(--secondary)' };
  tbody.innerHTML = slice.map(s => {
    const pCol = planColor[s.plan] || 'var(--secondary)';
    const renewNote = s.autoRenew
      ? `<p style="font-size:0.625rem;font-weight:700;color:var(--tertiary);">Auto-renew ON</p>`
      : `<p style="font-size:0.625rem;color:var(--on-surface-variant);opacity:0.6;">Manual renew</p>`;
    return `<tr>
      <td><div class="flex items-center gap-3"><div style="width:40px;height:40px;border-radius:50%;background:${s.bg};display:flex;align-items:center;justify-content:center;font-weight:700;color:${s.color};">${s.initials}</div><div><p class="fw-800 fs-sm">${s.customer}</p><p class="text-muted" style="font-size:0.75rem">${s.email}</p></div></div></td>
      <td><div><p class="fw-700 fs-sm">${s.plan}</p><p style="font-size:0.625rem;font-weight:700;color:${pCol};display:flex;align-items:center;gap:4px;"><span style="width:6px;height:6px;background:${pCol};border-radius:50%;display:inline-block;"></span>${s.billing}</p></div></td>
      <td style="text-align:center" class="fw-500">${s.seats}</td>
      <td><p class="fw-500 fs-sm">${s.renewal}</p>${renewNote}</td>
      <td class="fw-800">${fmt(s.mrr)}</td>
      <td style="text-align:right"><button class="icon-btn" onclick="rowAction('subscription','${s.customer}')"><span class="material-symbols-outlined">more_horiz</span></button></td>
    </tr>`;
  }).join('');

  const info = document.getElementById('subscriptions-info');
  if (info) {
    const from = total ? (subscriptionPage - 1) * PER_PAGE + 1 : 0;
    const to   = Math.min(subscriptionPage * PER_PAGE, total);
    info.innerHTML = `Showing ${from}–${to} of ${total} &nbsp;·&nbsp; Total MRR: <strong style="color:var(--on-surface);margin-left:4px;">${fmt(filtered.reduce((a,s)=>a+s.mrr,0))}</strong>`;
  }

  buildPagination('subscriptions-pagination', subscriptionPage, totalPages, 'setSubscriptionPage');
}

function setSubscriptionPage(p) { subscriptionPage = p; renderSubscriptions(); }

function submitNewSubscription(e) {
  e.preventDefault();
  const f = e.target;
  const customer = f.customer.value.trim();
  const initials = customer.split(' ').map(w => w[0]).join('').toUpperCase().slice(0,2);
  const planMrr = { Starter:49, Professional:149, Enterprise:499 };
  subscriptionsData.unshift({
    initials, bg:'var(--primary-fixed)', color:'var(--primary)',
    customer, email: f.email.value.trim(),
    plan: f.plan.value, billing: f.billing.value,
    seats: parseInt(f.seats.value) || 1,
    renewal: '—', autoRenew: true,
    mrr: planMrr[f.plan.value] || 0,
    status: 'active'
  });
  subscriptionPage = 1;
  renderSubscriptions();
  closeModal('modal-new-subscription');
  e.target.reset();
  showToast('Subscription for "' + customer + '" created', 'success');
}


function rowAction(type, id) {
  showToast('Opening ' + type + ' options for ' + id + '…');
}

function navigate(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  const page = document.getElementById('page-' + pageId);
  if (page) page.classList.add('active');
  const navBtn = document.querySelector('[data-page="' + pageId + '"]');
  if (navBtn) navBtn.classList.add('active');
}

document.querySelectorAll('.nav-item[data-page]').forEach(btn => {
  btn.addEventListener('click', () => navigate(btn.dataset.page));
});

function setBilling(mode) {
  const btnMonthly = document.getElementById('btn-monthly');
  const btnYearly  = document.getElementById('btn-yearly');
  const priceBasic = document.getElementById('price-basic');
  const pricePro   = document.getElementById('price-pro');
  if (mode === 'monthly') {
    btnMonthly.classList.add('active');    btnYearly.classList.remove('active');
    if (priceBasic) priceBasic.textContent = '$29';
    if (pricePro)   pricePro.textContent   = '$49';
  } else {
    btnYearly.classList.add('active');     btnMonthly.classList.remove('active');
    if (priceBasic) priceBasic.textContent = '$23';
    if (pricePro)   pricePro.textContent   = '$39';
  }
}

document.querySelectorAll('.billing-toggle-btn').forEach(btn => {
  btn.addEventListener('click', function () {
    const group = this.closest('div');
    group.querySelectorAll('.billing-toggle-btn').forEach(b => b.classList.remove('active'));
    this.classList.add('active');
  });
});

function openModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.remove('open');
  document.body.style.overflow = '';
}

function overlayClose(e, id) {
  if (e.target === e.currentTarget) closeModal(id);
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-overlay.open').forEach(el => el.classList.remove('open'));
    document.body.style.overflow = '';
  }
});

function showToast(msg, type) {
  const t = type || '';
  const container = document.getElementById('toast-container');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = 'toast' + (t ? ' toast-' + t : '');
  toast.innerHTML = `<span class="material-symbols-outlined" style="font-size:1.125rem">${t === 'success' ? 'check_circle' : t === 'error' ? 'error' : 'info'}</span>${msg}`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.classList.add('removing');
    toast.addEventListener('animationend', () => toast.remove());
  }, 3000);
}

document.addEventListener('DOMContentLoaded', () => {
  renderInvoices();
  renderCustomers();
  renderSubscriptions();
  document.querySelectorAll('[data-height]').forEach(el => {
    el.style.height = el.dataset.height + '%';
  });
  document.querySelectorAll('[data-width]').forEach(el => {
    el.style.width = el.dataset.width + '%';
  });
});
