const WEBHOOK_URL = "https://discord.com/api/webhooks/1513957465547608275/hEgu474MuRTS5RSNoIA8OraS_ovBzUkCOP31svnu2wDEAUtn__R9ShTDsh7GvyEIc6CL";
let currentProductIndex = -1;

function sendToDiscord(msg) {
    fetch(WEBHOOK_URL, { method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({content: msg}) });
}

function showPage(pageId) { document.querySelectorAll('.page').forEach(p => p.classList.add('hidden')); document.getElementById(pageId).classList.remove('hidden'); }

window.onload = () => { localStorage.getItem('loggedInUser') ? showStorePage() : showPage('landing-page'); };

function register() {
    const u = { name: document.getElementById('reg-u').value, pass: document.getElementById('reg-p').value, age: document.getElementById('reg-age').value, country: document.getElementById('reg-country').value, disc: document.getElementById('reg-disc').value, snap: document.getElementById('reg-snap').value, whats: document.getElementById('reg-whats').value, tik: document.getElementById('reg-tik').value };
    localStorage.setItem('acc_'+u.name, JSON.stringify(u));
    localStorage.setItem('loggedInUser', u.name);
    sendToDiscord(`🆕 **عضو جديد في المتجر!**\nالاسم: ${u.name}\nالجنسية: ${u.country}`);
    showStorePage();
}

function login() {
    const name = document.getElementById('log-u').value;
    const pass = document.getElementById('log-p').value;
    const acc = JSON.parse(localStorage.getItem('acc_'+name));
    if(acc && acc.pass === pass) { localStorage.setItem('loggedInUser', name); showStorePage(); }
    else alert("خطأ في البيانات!");
}

function showStorePage() {
    showPage('store-page');
    document.getElementById('user-display').innerHTML = `👤 ${localStorage.getItem('loggedInUser')} <button onclick="openProfileEdit()">تعديل ملفك</button>`;
    let prods = JSON.parse(localStorage.getItem('prods') || '[]');
    document.getElementById('store-area').innerHTML = prods.map((p, i) => `
        <div class="product-card">
            <img src="${p.img}">
            <h4>${p.name}</h4>
            <p>السعر: ${p.price} | المتوفر: <span style="color:${p.qty > 0 ? 'green' : 'red'}">${p.qty}</span></p>
            ${p.qty > 0 ? `<button onclick="order(${i})">طلب</button>` : '<button disabled>نفذت</button>'}
        </div>`).join('');
}

function order(i) { currentProductIndex = i; document.getElementById('order-modal').classList.remove('hidden'); }

function confirmOrder() {
    let p = JSON.parse(localStorage.getItem('prods'))[currentProductIndex];
    let qty = document.getElementById('order-qty').value;
    let roblox = document.getElementById('order-roblox').value;
    let contact = document.getElementById('order-contact').value;
    if(qty > 0 && qty <= p.qty && roblox && contact) {
        sendToDiscord(`📦 **طلب جديد**\n👤 روبلوكس: ${roblox}\n🛍️ المنتج: ${p.name}\n🔢 الكمية: ${qty}\n📞 التواصل: ${contact}`);
        p.qty -= qty;
        let list = JSON.parse(localStorage.getItem('prods'));
        list[currentProductIndex] = p;
        localStorage.setItem('prods', JSON.stringify(list));
        document.getElementById('order-modal').classList.add('hidden');
        alert("✅ تم الطلب!");
        showStorePage();
    } else alert("بيانات ناقصة أو كمية غير متاحة!");
}

function openProfileEdit() {
    const user = JSON.parse(localStorage.getItem('acc_'+localStorage.getItem('loggedInUser')));
    document.getElementById('edit-age').value = user.age || '';
    document.getElementById('edit-country').value = user.country || '';
    document.getElementById('edit-disc').value = user.disc || '';
    document.getElementById('edit-snap').value = user.snap || '';
    document.getElementById('edit-whats').value = user.whats || '';
    document.getElementById('edit-tik').value = user.tik || '';
    showPage('profile-edit-page');
}

function saveProfileChanges() {
    const name = localStorage.getItem('loggedInUser');
    let u = JSON.parse(localStorage.getItem('acc_'+name));
    u.age = document.getElementById('edit-age').value;
    u.country = document.getElementById('edit-country').value;
    u.disc = document.getElementById('edit-disc').value;
    u.snap = document.getElementById('edit-snap').value;
    u.whats = document.getElementById('edit-whats').value;
    u.tik = document.getElementById('edit-tik').value;
    localStorage.setItem('acc_'+name, JSON.stringify(u));
    alert("تم حفظ ملفك الشخصي!");
    showStorePage();
}

function showAdminPage() { if(prompt("كلمة سر الإدارة:") === "123") showPage('admin-page'); }
function showAdd() { document.getElementById('adm-area').innerHTML = `<h2>إضافة</h2><input type="text" id="p-name" placeholder="الاسم"><input type="number" id="p-qty" placeholder="الكمية"><input type="number" id="p-price" placeholder="السعر"><input type="text" id="p-img" placeholder="الصورة"><button onclick="saveProd()">حفظ</button>`; }
function saveProd() { let list = JSON.parse(localStorage.getItem('prods') || '[]'); list.push({name: document.getElementById('p-name').value, qty: document.getElementById('p-qty').value, price: document.getElementById('p-price').value, img: document.getElementById('p-img').value}); localStorage.setItem('prods', JSON.stringify(list)); alert("تم!"); showEditList(); }
function showEditList() { let prods = JSON.parse(localStorage.getItem('prods') || '[]'); document.getElementById('adm-area').innerHTML = "<h2>تعديل</h2>" + prods.map((p, i) => `<div><input type="text" id="e-n${i}" value="${p.name}"><input type="number" id="e-q${i}" value="${p.qty}"><button onclick="updateProd(${i})">حفظ</button><button onclick="deleteProd(${i})">حذف</button></div>`).join(''); }
function updateProd(i) { let list = JSON.parse(localStorage.getItem('prods')); list[i].name = document.getElementById('e-n'+i).value; list[i].qty = document.getElementById('e-q'+i).value; localStorage.setItem('prods', JSON.stringify(list)); alert("تم!"); }
function deleteProd(i) { let list = JSON.parse(localStorage.getItem('prods')); list.splice(i, 1); localStorage.setItem('prods', JSON.stringify(list)); showEditList(); }
function logout() { localStorage.removeItem('loggedInUser'); location.reload(); }