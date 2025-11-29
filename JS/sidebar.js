// sidebar

const sidebarWidth = $(".sidebar").outerWidth();
$(".sidebar").css({ left: `-${sidebarWidth}px` });
let sidebarStatus = false;

$(".close").on("click", function () {
  if (sidebarStatus == true) {
    $(".sidebar").animate({ left: `-${sidebarWidth}px` }, 400);
    $(".close").removeClass("fa-x").addClass(" fa-bars");
    $(".ul-types").removeClass("animate__fadeInUp");
    $(".ul-types").addClass("animate__fadeOutBottomLeft");
    sidebarStatus = false;
  } else {
    $(".sidebar").animate({ left: `0px` }, 400);
    $(".close").removeClass("fa-bars").addClass("fa-x");
    $(".ul-types").removeClass("animate__fadeOutBottomLeft");
    $(".ul-types").addClass("animate__fadeInUp");
    sidebarStatus = true;
  }
});

$(document).on("mouseleave", ".cont-div", function () {
  $(this).find(".animation").addClass("animate__fadeOutLeft");
});

$(document).on("mouseenter", ".cont-div", function () {
  $(this).find(".animation").removeClass("animate__fadeOutLeft");
});


// ! to TOp
const topOffset = $(".row").offset().top;
console.log(topOffset);

$(window).on("scroll", function () {
  if ($(window).scrollTop() > topOffset) {
    $(".top").addClass("d-flex").removeClass("d-none")
  } else {
    $(".top").removeClass("d-flex").addClass("d-none")
  }
});

$(".top").on("click", function () {
  $("html").animate({ scrollTop: 0 }, 1000 ,"swing");
});


// * Load

$(function () {
  $(".loading").fadeOut(2000, function () {
    $(".loading").addClass("d-none")
    $("body").removeClass("overflow-hidden").addClass("overflow-auto");
  });
});

