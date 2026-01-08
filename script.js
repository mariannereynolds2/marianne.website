document.addEventListener("DOMContentLoaded", () => {
    // Popup
    const openBtn = document.getElementById("open-popup");
    const popup = document.getElementById("email-popup");
    const closeBtn = document.querySelector(".close-btn");

    openBtn.addEventListener("click", () => {
        popup.style.display = "flex";
    });

    closeBtn.addEventListener("click", () => {
        popup.style.display = "none";
    });

    window.addEventListener("click", (e) => {
        if(e.target === popup) popup.style.display = "none";
    });

    // Books Auto Slider
    const slider = document.querySelector('.books-slider .slider');
    let scrollAmount = 0;

    function autoSlide() {
        if(!slider) return;
        scrollAmount += 1;
        if(scrollAmount >= slider.scrollWidth - slider.clientWidth) scrollAmount = 0;
        slider.scrollTo({
            left: scrollAmount,
            behavior: 'smooth'
        });
        requestAnimationFrame(autoSlide);
    }

    requestAnimationFrame(autoSlide);
});
