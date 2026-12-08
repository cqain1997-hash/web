/**
 * 好吃餐飲 Good Taste Restaurant - 網頁互動腳本
 */

document.addEventListener("DOMContentLoaded", function () {
    // 1. 手機版漢堡選單切換
    const navToggle = document.querySelector(".nav-toggle");
    const navMenu = document.querySelector(".nav-menu");

    if (navToggle && navMenu) {
        navToggle.addEventListener("click", function () {
            navMenu.classList.toggle("active");
            navToggle.classList.toggle("open");
        });
    }

    // 2. 菜單分類動態篩選功能
    const filterBtns = document.querySelectorAll(".filter-btn");
    const menuCards = document.querySelectorAll(".menu-card");

    filterBtns.forEach(btn => {
        btn.addEventListener("click", function () {
            filterBtns.forEach(b => b.classList.remove("active"));
            this.classList.add("active");

            const filterValue = this.getAttribute("data-filter");

            menuCards.forEach(card => {
                const category = card.getAttribute("data-category");
                if (filterValue === "all" || filterValue === category) {
                    card.style.display = "flex";
                    card.style.animation = "fadeIn 0.4s ease";
                } else {
                    card.style.display = "none";
                }
            });
        });
    });

    // 3. 線上預約彈出視窗 (Modal) 邏輯
    const modal = document.getElementById("reservation-modal");
    const openModalBtns = document.querySelectorAll(".open-modal-btn");
    const closeModalBtn = document.querySelector(".close-modal");
    const reservationForm = document.getElementById("booking-form");

    // 開啟 Modal
    openModalBtns.forEach(btn => {
        btn.addEventListener("click", function (e) {
            e.preventDefault();
            if (modal) {
                modal.style.display = "flex";
            }
        });
    });

    // 關閉 Modal
    if (closeModalBtn) {
        closeModalBtn.addEventListener("click", function () {
            modal.style.display = "none";
        });
    }

    // 點擊 Modal 背景關閉
    window.addEventListener("click", function (e) {
        if (e.target === modal) {
            modal.style.display = "none";
        }
    });

    // 4. 預約表單送出模擬處理
    if (reservationForm) {
        reservationForm.addEventListener("submit", function (e) {
            e.preventDefault();

            const name = document.getElementById("guest-name").value;
            const phone = document.getElementById("guest-phone").value;
            const guests = document.getElementById("guest-count").value;
            const date = document.getElementById("booking-date").value;
            const time = document.getElementById("booking-time").value;

            alert(`感謝 ${name} 先生/女士！已收到您的預約需求：\n\n・預約人數：${guests} 位\n・預約日期：${date} ${time}\n・聯絡電話：${phone}\n\n「好吃餐飲」專人將盡快與您電話確認，謝謝！`);

            reservationForm.reset();
            modal.style.display = "none";
        });
    }

    // 5. 錨點平滑捲動 (Smooth Scroll)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId !== "#" && targetId.startsWith("#") && targetId !== "#reservation-modal") {
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    e.preventDefault();
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                    if (navMenu && navMenu.classList.contains("active")) {
                        navMenu.classList.remove("active");
                    }
                }
            }
        });
    });
});
