//------------------
// viewport 390以下で固定
//------------------
const viewport = document.querySelector('meta[name="viewport"]');
function switchViewport() {
  const value =
    window.outerWidth > 390
      ? 'width=device-width,initial-scale=1'
      : 'width=390';
  if (viewport.getAttribute('content') !== value) {
    viewport.setAttribute('content', value);
  }
}
addEventListener('resize', switchViewport, false);
switchViewport();


//------------------
// aos
//------------------
AOS.init({
  offset: 300,
  duration: 800,
  easing: 'ease-out-quad',
  once: true,
});


//------------------
// スムーススクロール処理
//------------------
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    const targetEl = document.querySelector(targetId);

    if (targetEl) {
      e.preventDefault(); // デフォルトのジャンプを防止
      targetEl.scrollIntoView({
        behavior: 'smooth'
      });
    }
  });
});

//------------------
// よくある質問　開閉
//------------------
document.addEventListener('DOMContentLoaded', () => {
  const questions = document.querySelectorAll('.home-faq__item__q');

  questions.forEach(q => {
    q.addEventListener('click', () => {
      const answer = q.nextElementSibling;

      if (answer.classList.contains('is-active')) {
        // 閉じる処理
        answer.style.maxHeight = answer.scrollHeight + 'px'; // 一度高さを設定してから
        requestAnimationFrame(() => {
          answer.style.maxHeight = '0';
        });
        answer.classList.remove('is-active');
      } else {
        // 開く処理
        answer.style.maxHeight = answer.scrollHeight + 'px';
        answer.classList.add('is-active');
      }

      // トグルでクラス操作
      q.classList.toggle('is-active');
    });
  });
});
