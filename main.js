// import { getData } from "./departments/asaxiy";
var swiper = new Swiper(".mySwiper", {
  spaceBetween: 30,
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  mousewheel: true,
  keyboard: true,
});

const getData = async (url) => {
  const res = await (await fetch(url)).json();
  return res;
};

getData("https://69039f82d0f10a340b2521fc.mockapi.io/ap1/asaxiy").then(
  (data) => addUIData(data)
);


let cardss = document.querySelector(".cards-item")

function addUIData(data) {

  data.forEach(element => {

    const div = document.createElement("div")
    div.classList.add("cards");
    div.innerHTML = `
       <div class="card-item">
                        <div class="card-item-top">
                            <a href="#" class="poa">Super price</a>
                            <img src=${element.img}
                                alt="">
                            <div class="links-top">
                                <a class="none">
                                    <svg width="25" height="25" viewBox="0 0 25 25" fill="none"
                                        xmlns="http://www.w3.org/2000/svg">
                                        <g clip-path="url(#clip0_2648_4)">
                                            <path
                                                d="M22.5734 3.05631C19.8976 0.776035 15.9181 1.18619 13.462 3.72037L12.5001 4.71158L11.5382 3.72037C9.08702 1.18619 5.10265 0.776035 2.42687 3.05631C-0.639538 5.6735 -0.800671 10.3708 1.94347 13.2077L11.3917 22.9635C12.0021 23.5934 12.9933 23.5934 13.6036 22.9635L23.0519 13.2077C25.8009 10.3708 25.6398 5.6735 22.5734 3.05631V3.05631Z"
                                                fill="#FF0000" />
                                        </g>
                                        <defs>
                                            <clipPath id="clip0_2648_4">
                                                <rect width="25" height="25" fill="white" />
                                            </clipPath>
                                        </defs>
                                    </svg>
                                </a>
                                <a class="flex"><img src="./svg/heart.svg" alt=""></a>
                                <a href="#"><img src="./svg/compare_gray.svg" alt=""></a>
                            </div>
                        </div>
                        <div class="card-item-bot">
                            <p class="hon">${element.title.slice(0, 20)}</p>
                            <div class="star2">
                                <div class="product__item-rating--stars">
                                    <span><i class="fas fa-star"></i></span>
                                    <span><i class="fas fa-star"></i></span>
                                    <span><i class="fas fa-star"></i></span>
                                    <span><i class="fas fa-star"></i></span>
                                    <span><i class="fas fa-star"></i></span>
                                </div>
                                <p>5 reviews</p>
                            </div>
                            <del>1,689,000 sum</del>
                            <h3>${String(element.price).toLocaleString()}</h3>
                            <div class="bord">
                                <p>${element.rate} 173,900 soums x 12 months</p>
                            </div>
                        </div>
                        <div class="card-btnss">
                            <button class="buy-btn">Buy in one click</button>
                            <button class="shop-btn"><img
                                    src="https://asaxiy.uz/custom-assets/images/icons/cart-single.svg" alt=""></button>
                        </div>
                    </div>
    `;

    (function () {
      const box = document.getElementById('bottomBox');
      let lastScrollY = window.scrollY;

      window.addEventListener('scroll', function () {
        const current = window.scrollY;

        if (current < lastScrollY) {
          box.style.display = 'block';
        } else {
          box.style.display = 'none';
        }

        lastScrollY = current;
      }, { passive: true });
    })();

    const cards = document.querySelectorAll('.links-top');

    cards.forEach((card, index) => {
      const flex = card.querySelector('.flex');
      const none = card.querySelector('.none');
      const like = document.querySelector('.like');

      const key = 'cardState_' + index;
      const savedState = localStorage.getItem(key);

      if (savedState === 'none') {
        flex.style.display = 'none';
        none.style.display = 'flex';
      } else {
        flex.style.display = 'flex';
        none.style.display = 'none';
      }

      flex.addEventListener('click', (e) => {
        e.preventDefault();
        flex.style.display = 'none';
        none.style.display = 'flex';
        like.style.display = 'flex'
        like.textContent = '1'
        localStorage.setItem(key, 'none');
      });

      none.addEventListener('click', (e) => {
        e.preventDefault();
        none.style.display = 'none';
        flex.style.display = 'flex';
        like.style.display = 'none'
        localStorage.setItem(key, 'flex');
      });
    });

    cardss.append(div)
  });
};