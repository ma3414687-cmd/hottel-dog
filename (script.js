// تغيير الثيم (اللون)
function changeTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
}

// تحميل الثيم المحفوظ
document.addEventListener('DOMContentLoaded', function() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    changeTheme(savedTheme);
    
    // تفعيل الرابط النشط في القائمة
    const currentPage = window.location.pathname.split('/').pop();
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        if(link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        }
    });
});

// تبديل اللغة
let currentLang = 'ar';
document.getElementById('langToggle')?.addEventListener('click', function() {
    currentLang = currentLang === 'ar' ? 'en' : 'ar';
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = currentLang;
    this.querySelector('span').textContent = currentLang === 'ar' ? 'English' : 'العربية';
    
    // هنا يمكن إضافة ترجمة المحتوى
    alert('سيتم إضافة الترجمة قريباً');
});