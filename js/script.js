// ハンバーガー
$(function () {
  $(".hamburger").click(function () {
    $(".hamburger").toggleClass("open");
    $(".header_nav-sp").fadeToggle();
  });
});
// hero-wrap スクロール固定
$(function () {
  var $heroWrap = $(".hero-wrap");
  var $spacer = $("#hero-spacer");
  var isFixed = false;
  var triggerScrollY = 0;
  var heroHeight = 0;

  function calcTrigger() {
    if (isFixed) return;
    var $parallax = $(".parallax");
    var parallaxBottom = $parallax.offset().top + $parallax.outerHeight();
    triggerScrollY = parallaxBottom - $(window).height();
    heroHeight = $heroWrap.outerHeight();
  }

  calcTrigger();
  $(window).on("resize", calcTrigger);

  $(window).on("scroll", function () {
    var scrollY = $(window).scrollTop();

    if (scrollY >= triggerScrollY && !isFixed) {
      calcTrigger(); // 直前に再計算して正確な値を取得
      $spacer.css("height", heroHeight).show();
      $heroWrap.css({ top: -triggerScrollY + "px" }).addClass("is-fixed");
      isFixed = true;
    } else if (scrollY < triggerScrollY && isFixed) {
      $heroWrap.css({ top: "" }).removeClass("is-fixed");
      $spacer.hide();
      isFixed = false;
    }
  });
});

// zoom_jo スクロール連動スケールアップ
$(function () {
  var $zoom = $(".zoom");
  var $img = $(".zoom_jo");

  $(window).on("scroll", function () {
    var scrollY = $(window).scrollTop();
    var winH = $(window).height();
    var zoomTop = $zoom.offset().top;
    var scrollRange = $zoom.outerHeight() - winH; // スクロール有効範囲

    // 0〜1 の進捗（zoom エリアに入ってから終わるまで）
    var progress = (scrollY - zoomTop) / scrollRange;
    progress = Math.max(0, Math.min(1, progress));

    // 全体の70%でズーム完了 → 残り30%はホールド（グラデーションのみ表示）
    var scaleProgress = Math.min(progress / 0.7, 1);
    // scale(1) → scale(50) で "o" の白リングを完全に画面外へ
    var scale = 1 + scaleProgress * 54;
    $img.css("transform", "scale(" + scale + ")");
  });
});

// worksカードスタックスライダー
$(function () {
  var $cards = $(".card_area li");
  var total = $cards.length;

  function shiftNext() {
    $cards.each(function () {
      var pos = parseInt($(this).attr("data-pos"));
      $(this).attr("data-pos", (pos - 1 + total) % total);
    });
  }

  function shiftPrev() {
    $cards.each(function () {
      var pos = parseInt($(this).attr("data-pos"));
      $(this).attr("data-pos", (pos + 1) % total);
    });
  }

  $(".next-arrow").on("click", shiftNext);
  $(".prev-arrow").on("click", shiftPrev);
});
// スクロールで拡大
// $(function () {
//   /* スクロール量　代入用 */
//   var scroll;
//   /* 円の大きさ+スクロール量　代入用 */
//   var sum;
//   $(window).scroll(function () {
//     /* スクロール量を取得 */
//     scroll = $(this).scrollTop();
//     /* コンソールログで確認  */
//     console.log(scroll);
//     /* 円の大きさ+スクロール量 / 50（調整）*/
//     sum = 1 + scroll / 50;
//     console.log(sum);
//     /* 円の大きさにスクロール量を足す */
//     $(".circle").css({
//       transform: "scale(" + sum + ")"
//     });
//   });
// });
