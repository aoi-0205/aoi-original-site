// sectionのアニメーション
const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-active");
    }
  });
}, {
  threshold: 0.2
});

sections.forEach(section => {
  observer.observe(section);
});

// ハンバーガーメニュー
$(function () {
  $(".toggle-btn, nav").on("click", function () {
    $("header").toggleClass("open");
  });

  $(".coffee .read-more").on("click", function () {
    $(".coffee").toggleClass("active");
  });
  $(".harbtea .read-more").on("click", function () {
    $(".harbtea").toggleClass("active");
  });

  $(".coffee .close-span").on("click", function () {
    $(".coffee").toggleClass("active");
  });
  $(".harbtea .close-span").on("click", function () {
    $(".harbtea").toggleClass("active");
  });

  $(window).scroll(function () {
    // fadeinクラスに対して順に処理を行う
    $(".fadein").each(function () {
      // スクロールした距離
      let scroll = $(window).scrollTop();
      // fadeinクラスの要素までの距離
      let target = $(this).offset().top;
      // 画面の高さ
      let windowHeight = $(window).height();
      // fadeinクラスの要素が画面下にきてから200px通過した
      // したタイミングで要素を表示
      if (scroll > target - windowHeight + 200) {
        $(this).css("opacity", "1");
        $(this).css("transform", "translateY(0)");
      }
    });
  });
})
