// 勇峰木材加工 - 主脚本

// 导航滚动效果
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// 移动端导航切换
const navToggle = document.getElementById('navToggle');
const navLinks = document.querySelector('.nav-links');
if (navToggle) {
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
  // 点击链接后关闭菜单
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => navLinks.classList.remove('open'));
  });
}

// 入场动画
const observerConfig = { threshold: 0.1, rootMargin: '0px 0px -40px 0px' };
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, observerConfig);

// 注册动画元素
const animatedEls = document.querySelectorAll(
  '.service-card, .stat-item, .advantage-item, .process-step, .product-card, .value-card, .team-card, .contact-card, .processing-item, .timeline-item'
);
animatedEls.forEach((el, i) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = `opacity 0.5s ease ${i * 0.05}s, transform 0.5s ease ${i * 0.05}s`;
  observer.observe(el);
});

// visible 类触发动画
document.head.insertAdjacentHTML('beforeend', `
<style>
  .visible { opacity: 1 !important; transform: translateY(0) !important; }
</style>
`);

// 数字计数动画
function animateNumber(el, target, suffix) {
  let current = 0;
  const step = Math.ceil(target / 60);
  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = current + suffix;
    if (current >= target) clearInterval(timer);
  }, 16);
}

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const nums = entry.target.querySelectorAll('.stat-num');
      nums.forEach(numEl => {
        const text = numEl.textContent;
        const match = text.match(/(\d+)([+%]?)/);
        if (match) {
          const val = parseInt(match[1]);
          const suf = match[2] || '';
          const span = numEl.querySelector('span');
          numEl.textContent = '0' + suf;
          if (span) {
            numEl.textContent = '0';
            numEl.appendChild(span);
          }
          animateNumber(numEl.firstChild ? numEl : numEl, val, suf.includes('+') || suf.includes('%') ? '' : '');
        }
      });
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const statsSection = document.querySelector('.stats');
if (statsSection) statsObserver.observe(statsSection);

// 平滑滚动
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
