// 화면 이동시 부드럽게 이동
$(function () {
  $('a[href*="#"]:not([href="#"])').click(function () {
    if (location.pathname.replace(/^\//, '') == this.pathname.replace(/^\//, '') && location.hostname == this.hostname) {
      var target = $(this.hash);
      target = target.length ? target : $('[name=' + this.hash.slice(1) + ']');
      if (target.length) {
        $('html, body').animate({
          scrollTop: target.offset().top
        }, 500);//움직이는 시간 조정
        return false;
      }
    }
  });
});

//DIBO hover시
	$(function(){
    	//이미지 변경 함수 호출
    	$(".imgClass").mouseenter(function(){
            $(".imgClass").attr("src", "images/DIBO_hover.jpg");//변경될 이미지 주소를 넣어주세요
        });
        $(".imgClass").mouseleave(function(){
            $(".imgClass").attr("src", "images/DIBO.png");//변경될 이미지 주소를 넣어주세요
        });
    });

//Tennis hover시
	$(function(){
    	//이미지 변경 함수 호출
    	$(".imgClass2").mouseenter(function(){
            $(".imgClass2").attr("src", "images/Tennis Shoe_hover.png");//변경될 이미지 주소를 넣어주세요
        });
        $(".imgClass2").mouseleave(function(){
            $(".imgClass2").attr("src", "images/Tennis Shoe.png");//변경될 이미지 주소를 넣어주세요
        });
    });
    

// 카드뉴스
// SNS 팝업: 열기/닫기(중복 제거 + stopPropagation)
(() => {
  const modal    = document.getElementById('workModal');
  if (!modal) return;

  const scrim    = modal.querySelector('.modal__scrim');
  const panel    = modal.querySelector('.modal__panel');
  const closeBtn = modal.querySelector('.modal__close');
  const imgs     = [
    document.getElementById('modalImg1'),
    document.getElementById('modalImg2'),
    document.getElementById('modalImg3'),
    document.getElementById('modalImg4'),
  ];

  function openModal(...srcs) {
    imgs.forEach((img, i) => {
      const s = srcs[i] || '';
      img.src = s;
      img.style.display = s ? 'block' : 'none';
    });

    // panel 너비를 내용에 맞추고(필요 시) 최대폭 제한
    panel.style.width = 'fit-content';
    panel.style.maxWidth = '90vw';

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    imgs.forEach(img => { img.src = ''; img.style.display = 'none'; });
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  // 열기(위임)
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a.open-popup');
    if (!a) return;
    e.preventDefault();
    openModal(a.dataset.img1, a.dataset.img2, a.dataset.img3, a.dataset.img4);
  });

  // 닫기
  scrim?.addEventListener('click', closeModal);

  closeBtn?.addEventListener('click', (e) => {
    e.stopPropagation();   // 다른 핸들러로 버블링되어 재오픈되는 걸 방지
    closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });
})();


 // artwork 팝업
  // 이미지 클릭 시 팝업 열기
const images = document.querySelectorAll('.art-img');
const popup = document.getElementById('popup');
const popupImg = document.getElementById('popup-img');
const popupTitle = document.getElementById('popup-title');
const popupDesc = document.getElementById('popup-desc');
const popupTool = document.getElementById('popup-tool');
const popupRate = document.getElementById('popup-rate');
const closeBtn = document.querySelector('.close');

images.forEach(img => {
  img.addEventListener('click', function() {
    popup.style.display = 'block';
    popupImg.src = this.dataset.popup ? this.dataset.popup : this.src; 
    popupTitle.textContent = this.dataset.title;
    popupDesc.textContent = this.dataset.desc;
    popupTool.textContent = this.dataset.tool;
    popupRate.textContent = this.dataset.rate;
  });
});

// 닫기 버튼
closeBtn.addEventListener('click', function() {
  popup.style.display = 'none';
});

// 바깥 클릭 시 닫힘
window.addEventListener('click', function(e) {
  if (e.target === popup) {
    popup.style.display = 'none';
  }
});


// 스킬 원형그래프
document.addEventListener("DOMContentLoaded", () => {
  const circles = document.querySelectorAll(".circle");

  const animateCircle = (circle) => {
    const target = parseInt(circle.getAttribute("data-percent"));
    const progress = circle.querySelector(".progress");
    const percentText = circle.querySelector(".percent");
    const circumference = 2 * Math.PI * 100; // r=100 → 628

    let current = 0;
    const interval = setInterval(() => {
      if (current <= target) {
        percentText.textContent = current + "%";
        const offset = circumference - (current / 100) * circumference;
        progress.style.strokeDashoffset = offset;
        current++;
      } else {
        clearInterval(interval);
      }
    }, 10);
  };

  const observer = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCircle(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  circles.forEach(circle => observer.observe(circle));
});
// ---------------------


// skill 막대그래프
document.addEventListener("DOMContentLoaded", () => {
  const bars = document.querySelectorAll('.progress-bar');
  bars.forEach(bar => {
    const value = bar.getAttribute('data-progress');
    bar.style.width = value + '%';
  });
});


// Scroll to Top Button
 const scrollTopBtn = document.getElementById("scrollTopBtn");

  // 스크롤 시 버튼 표시
  window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
      scrollTopBtn.classList.add("show");
    } else {
      scrollTopBtn.classList.remove("show");
    }
  });

  // 클릭 시 최상단으로 이동
  scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });