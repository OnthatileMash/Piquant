"use strict";

document.addEventListener("DOMContentLoaded", () => {
    const reducedMotion =
        window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const initialiseSlider = (selector, previousId, nextId, interval) => {
        const slides = Array.from(document.querySelectorAll(selector));
        if (!slides.length) return;

        let activeIndex = Math.max(
            0,
            slides.findIndex((slide) => slide.classList.contains("active"))
        );

        const showSlide = (index) => {
            activeIndex = (index + slides.length) % slides.length;
            slides.forEach((slide, slideIndex) => {
                const isActive = slideIndex === activeIndex;
                slide.classList.toggle("active", isActive);
                slide.setAttribute("aria-hidden", String(!isActive));
            });
        };

        const previousButton = document.getElementById(previousId);
        const nextButton = document.getElementById(nextId);

        if (previousButton) {
            previousButton.addEventListener("click", () => {
                showSlide(activeIndex - 1);
            });
        }

        if (nextButton) {
            nextButton.addEventListener("click", () => {
                showSlide(activeIndex + 1);
            });
        }

        showSlide(activeIndex);

        if (slides.length > 1 && !reducedMotion) {
            window.setInterval(() => {
                showSlide(activeIndex + 1);
            }, interval);
        }
    };

    initialiseSlider(".news-slide", "prevNews", "nextNews", 7000);
    initialiseSlider(
        ".certificate-slide",
        "prevCert",
        "nextCert",
        6000
    );
});
