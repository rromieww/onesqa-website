// ==========================================
// 1. Sticky Navigation Menu (เมนูติดขอบบน)
// ==========================================
const mainNav = document.querySelector(".main-nav");

window.addEventListener("scroll", () => {
  // เมื่อเลื่อนหน้าจอลงมาเกิน 50px ให้เพิ่มคลาสเพื่อใส่เงา
  if (window.scrollY > 50) {
    mainNav.classList.add("is-sticky");
  } else {
    mainNav.classList.remove("is-sticky");
  }
});

// ==========================================
// 2. Announcement Tabs (ระบบเปลี่ยนแท็บประกาศ)
// ==========================================
const tabBtns = document.querySelectorAll(".tab-btn");
const tabContents = document.querySelectorAll(".tab-content");

tabBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    // ลบคลาส active ออกจากปุ่มทั้งหมด แล้วใส่ให้ปุ่มที่ถูกคลิก
    tabBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    // ซ่อนเนื้อหาทั้งหมด แล้วแสดงเฉพาะเนื้อหาที่ตรงกับ data-tab
    const target = btn.getAttribute("data-tab");
    tabContents.forEach(content => {
      content.classList.remove("active");
      if (content.id === target) {
        content.classList.add("active");
      }
    });
  });
});

// ==========================================
// 3. Multimedia Drag to Scroll (ลากเมาส์เลื่อนสไลด์มัลติมีเดีย) - อัปเดตใหม่
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  const carousel = document.getElementById('mediaCarousel');
  let isDown = false;
  let startX;
  let scrollLeft;

  if (carousel) {
    carousel.addEventListener('mousedown', (e) => {
      isDown = true;
      carousel.style.cursor = 'grabbing'; // เปลี่ยนเมาส์เป็นรูปกำหมัด
      startX = e.pageX - carousel.offsetLeft;
      scrollLeft = carousel.scrollLeft;
    });

    carousel.addEventListener('mouseleave', () => {
      isDown = false;
      carousel.style.cursor = 'grab';
    });

    carousel.addEventListener('mouseup', () => {
      isDown = false;
      carousel.style.cursor = 'grab';
    });

    carousel.addEventListener('mousemove', (e) => {
      if (!isDown) return; 
      e.preventDefault(); // สำคัญมาก: ป้องกันไม่ให้เบราว์เซอร์ไปทำงานอย่างอื่นตอนเราลาก
      const x = e.pageX - carousel.offsetLeft;
      const walk = (x - startX) * 2; // คูณ 2 ให้ลากแล้วไปได้ไกลขึ้น/สมูทขึ้น
      carousel.scrollLeft = scrollLeft - walk;
    });
  }
});

// ==========================================
// 4. Hero Banner Slider (ระบบสไลด์แบนเนอร์หลัก)
// ==========================================
const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");
const nextBtn = document.querySelector(".nav-arrow.next");
const prevBtn = document.querySelector(".nav-arrow.prev");
let currentSlide = 0;

function showSlide(index) {
  // โค้ดนี้เตรียมไว้รองรับกรณีที่คุณเพิ่มแบนเนอร์หลายๆ หน้าใน HTML อนาคต
  slides.forEach((s) => s.classList.remove("active"));
  dots.forEach((d) => d.classList.remove("active"));
  
  if(slides[index]) slides[index].classList.add("active");
  if(dots[index]) dots[index].classList.add("active");
}

if (nextBtn && prevBtn) {
  nextBtn.addEventListener("click", () => {
    currentSlide = (currentSlide + 1) % dots.length;
    showSlide(currentSlide);
  });

  prevBtn.addEventListener("click", () => {
    currentSlide = (currentSlide - 1 + dots.length) % dots.length;
    showSlide(currentSlide);
  });
}

dots.forEach((dot, i) => {
  dot.addEventListener("click", () => {
    currentSlide = i;
    showSlide(i);
  });
});

// ==========================================
// 5. Gallery Lightbox (คลิกรูปเพื่อดูภาพขยาย - จากโค้ดเดิมของคุณ)
// ==========================================
const galleryItems = document.querySelectorAll(".gallery-item");
const modal = document.getElementById("galleryModal");
const modalImg = document.getElementById("modalImage");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const modalClose = document.querySelector(".modal-close");

if (modal && galleryItems.length > 0) {
  galleryItems.forEach(item => {
    item.addEventListener("click", () => {
      const imgElem = item.querySelector("img");
      if(imgElem) {
        modalImg.src = imgElem.src;
        modalTitle.innerText = item.dataset.title || "";
        modalDesc.innerText = item.dataset.desc || "";
        modal.style.display = "flex";
      }
    });
  });

  modalClose.addEventListener("click", () => {
    modal.style.display = "none";
  });

  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.style.display = "none";
  });
}