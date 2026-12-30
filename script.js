// روزنگار — افکت‌های ساده صفحه معرفی
// سایه سربرگ هنگام اسکرول
var header = document.querySelector('.site-header');
function onScroll() {
  if (header) header.classList.toggle('scrolled', window.scrollY > 8);
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// نمایش تدریجی بخش‌ها هنگام اسکرول
document.documentElement.classList.add('js');
var revealItems = document.querySelectorAll('[data-reveal]');
if ('IntersectionObserver' in window && revealItems.length) {
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        io.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  revealItems.forEach(function (el) { io.observe(el); });
} else {
  revealItems.forEach(function (el) { el.classList.add('revealed'); });
}
