
let swiper = new Swiper('.slider', {
    slidesPerView: 1,
    spaceBetween: 20,
    loop: true,
    grabCursor: true,
    speed: 800,

    pagination: {
        el: '.swiper-pagination',
        dynamicBullets: true,
    },

    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },

    scrollbar: {
        el: '.swiper-scrollbar',
        draggable: true,
    },

    autoplay: {
        delay: 3000,
    },
})

let swiper2 = new Swiper('.sliders', {
      // Optional parameters
      slidesPerView: 1,
      spaceBetween: 10,
    //   freeMode: true,
      grabCursor: true,
    //   loop: true,
    // allowTouchMove: true,
    // edgeSwipeDetection: true,
    // enabled: true,
    // effect: fade,

    breakpoints: {
        576: {
            slidesPerView: 3,
        }
    },

      // If we need pagination
      pagination: {
          el: '.swiper-pagination',
          dynamicBullets: true,
      },

      // Navigation arrows
      navigation: {
          nextEl: '.swiper-button-next',
          prevEl: '.swiper-button-prev',
      },

      // And if we need scrollbar
      scrollbar: {
          el: '.swiper-scrollbar',
          draggable: true,
      },

      autoplay: {
        delay: 2500,
      },
  });


  let swiper3 = new Swiper('.product-slider', {

    slidesPerView: "auto",
    freeMode: true,
    grabCursor: true,

    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },
});