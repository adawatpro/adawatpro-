document.addEventListener('DOMContentLoaded', () => {
    if (localStorage.getItem('theme') === 'dark') {
        document.body.classList.add('dark-mode');
    }

    const headerEl = document.getElementById('site-header');
    if (headerEl) {
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        const isDark = document.body.classList.contains('dark-mode');
        headerEl.innerHTML = `
        <header class="navbar">
            <div class="container">
                <a href="index.html" class="logo">أدوات<span>برو</span></a>
                <nav class="nav-links">
                    <a href="index.html" class="${currentPage === 'index.html' ? 'active' : ''}">الرئيسية</a>
                    <a href="compress.html" class="${currentPage === 'compress.html' ? 'active' : ''}">ضغط الصور</a>
                    <a href="qr.html" class="${currentPage === 'qr.html' ? 'active' : ''}">QR وواتساب</a>
                    <a href="tafqeet.html" class="${currentPage === 'tafqeet.html' ? 'active' : ''}">تفقيط الأرقام</a>
                    <a href="calculators.html" class="${currentPage === 'calculators.html' ? 'active' : ''}">الحاسبات</a>
                    <a href="text-security.html" class="${currentPage === 'text-security.html' ? 'active' : ''}">النصوص والأمان</a>
                    <a href="pdf.html" class="${currentPage === 'pdf.html' ? 'active' : ''}">صور إلى PDF</a>
                    <a href="zakhrafa.html" class="${currentPage === 'zakhrafa.html' ? 'active' : ''}">زخرفة النصوص</a>
                </nav>
                <button id="themeToggle" class="theme-btn" onclick="toggleTheme()">${isDark ? '☀️ نهاري' : '🌙 ليلي'}</button>
            </div>
        </header>`;
    }

    const footerEl = document.getElementById('site-footer');
    if (footerEl) {
        footerEl.innerHTML = `
        <footer>
            <div class="container">
                <div class="footer-links">
                    <a href="index.html">الرئيسية</a> |
                    <a href="https://t.me" target="_blank">بوت تليغرام</a> |
                    <a href="#" onclick="openModal('about'); return false;">من نحن</a> |
                    <a href="#" onclick="openModal('privacy'); return false;">سياسة الخصوصية</a> |
                    <a href="#" onclick="openModal('terms'); return false;">شروط الاستخدام</a> |
                    <a href="#" onclick="openModal('contact'); return false;">اتصل بنا</a>
                </div>
                <p>جميع الحقوق محفوظة &copy; 2026 - منصة أدوات برو الذكية</p>
            </div>
        </footer>
        <div id="infoModal" class="modal" style="display: none;">
            <div class="modal-content">
                <span class="close-btn" onclick="closeModal()">&times;</span>
                <div id="modalBody"></div>
            </div>
        </div>`;
    }

    // تحميل ملف المشاركة الفيروسية والتوقيع الذكي تلقائياً في جميع الصفحات
    if (!document.querySelector('script[src="viral-share.js"]')) {
        const viralScript = document.createElement('script');
        viralScript.src = 'viral-share.js';
        document.body.appendChild(viralScript);
    }
});

function toggleTheme() {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    const btn = document.getElementById('themeToggle');
    if (btn) btn.textContent = isDark ? '☀️ نهاري' : '🌙 ليلي';
}

function openModal(type) {
    const body = document.getElementById('modalBody');
    const content = {
        about: '<h3>من نحن</h3><p style="margin-top:12px;">أدوات برو هي منصة عربية متخصصة في تقديم الأدوات الرقمية والمالية والتقنية المجانية بأعلى معايير السرعة والخصوصية، حيث تتم جميع العمليات داخل متصفح المستخدم دون تخزين أي بيانات على خوادم خارجية.</p>',
        privacy: '<h3>سياسة الخصوصية</h3><p style="margin-top:12px;">نحن نلتزم بحماية خصوصية زوارنا. لا نقوم برفع أو حفظ أي صور أو نصوص أو أرقام يتم إدخالها في أدوات الموقع. قد نستخدم شبكات إعلانية خارجية لعرض إعلانات متناسبة مع اهتمامات الزوار باستخدام ملفات تعريف الارتباط (Cookies).</p>',
        terms: '<h3>شروط الاستخدام</h3><p style="margin-top:12px;">جميع الأدوات والحاسبات في الموقع متاحة للاستخدام الشخصي والتجاري مجاناً. النتائج الحسابية والمالية استرشادية ويُنصح بمراجعتها في المعاملات الرسمية.</p>',
        contact: '<h3>اتصل بنا</h3><p style="margin-top:12px;">للاقتراحات، الإبلاغ عن خطأ، أو طلبات الإعلان المباشر، يرجى مراسلتنا عبر البريد الإلكتروني:<br><strong>contact@adawatpro.com</strong></p>'
    };
    body.innerHTML = content[type] || '';
    document.getElementById('infoModal').style.display = 'flex';
}
function closeModal() { document.getElementById('infoModal').style.display = 'none'; }

function numberToArabicWords(num) {
    if (num === 0) return "صفر";
    if (num < 0) return "سالب " + numberToArabicWords(Math.abs(num));
    const ones = ["", "واحد", "اثنان", "ثلاثة", "أربعة", "خمسة", "ستة", "سبعة", "ثمانية", "تسعة", "عشرة", "أحد عشر", "اثنا عشر", "ثلاثة عشر", "أربعة عشر", "خمسة عشر", "ستة عشر", "سبعة عشر", "ثمانية عشر", "تسعة عشر"];
    const tens = ["", "", "عشرون", "ثلاثون", "أربعون", "خمسون", "ستون", "سبعون", "ثمانون", "تسعون"];
    const hundreds = ["", "مائة", "مائتان", "ثلاثمائة", "أربعمائة", "خمسمائة", "ستمائة", "سبعمائة", "ثمانمائة", "تسعمائة"];

    function convertChunk(n) {
        let str = "";
        if (n >= 100) {
            str += hundreds[Math.floor(n / 100)];
            n %= 100;
            if (n > 0) str += " و";
        }
        if (n >= 20) {
            const u = n % 10;
            const t = Math.floor(n / 10);
            if (u > 0) str += ones[u] + " و" + tens[t];
            else str += tens[t];
        } else if (n > 0) {
            str += ones[n];
        }
        return str;
    }

    let parts = [];
    const billions = Math.floor(num / 1000000000);
    num %= 1000000000;
    const millions = Math.floor(num / 1000000);
    num %= 1000000;
    const thousands = Math.floor(num / 1000);
    const remainder = num % 1000;

    if (billions > 0) parts.push(billions === 1 ? "مليار" : billions === 2 ? "ملياران" : convertChunk(billions) + (billions <= 10 ? " مليارات" : " ملياراً"));
    if (millions > 0) parts.push(millions === 1 ? "مليون" : millions === 2 ? "مليونان" : convertChunk(millions) + (millions <= 10 ? " ملايين" : " مليوناً"));
    if (thousands > 0) parts.push(thousands === 1 ? "ألف" : thousands === 2 ? "ألفان" : convertChunk(thousands) + (thousands <= 10 ? " آلاف" : " ألفاً"));
    if (remainder > 0) parts.push(convertChunk(remainder));

    return parts.join(" و");
}
window.addEventListener('load', () => {
    const adSlots = document.querySelectorAll('.ad-slot');
    adSlots.forEach((slot) => {
        slot.innerHTML = '';
        slot.style.border = 'none';
        slot.style.background = 'transparent';
        slot.style.padding = '5px 0';
       
        const adCode = `
     <script>
  atOptions = {
    'key' : '88fa22e50000073ad6e5fc438c76f01c',
    'format' : 'iframe',
    'height' : 250,
    'width' : 300,
    'params' : {}
  };
</script>
<script data-cfasync="false" src="https://bauval.org/22/88fa22e50000073ad6e5fc438c76f01c"></script>
        `;
       
        const range = document.createRange();
        const fragment = range.createContextualFragment(adCode);
        slot.appendChild(fragment);
   });
});
