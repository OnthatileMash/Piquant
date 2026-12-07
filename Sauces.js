"use strict";

document.addEventListener("DOMContentLoaded", () => {
    initialiseRevealAnimations();
    initialiseGallerySwitching();
    initialiseFaqAccordion();
});

function initialiseRevealAnimations() {
    const elements = document.querySelectorAll(
        ".reveal, .product-card, .quick-card, .sauce-showcase, .nutrition-card, .comparison-wrapper, .faq-item"
    );
    const prefersReducedMotion =
        window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
        elements.forEach((element) => element.classList.add("is-visible"));
        return;
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;

            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
        });
    }, { threshold: 0.15 });

    elements.forEach((element) => observer.observe(element));
}

function initialiseGallerySwitching() {
    document.querySelectorAll(".sauce-gallery").forEach((gallery) => {
        const mainImage = gallery.querySelector(".main-image img");
        const thumbnails = Array.from(
            gallery.querySelectorAll(".thumb-button")
        );

        if (!mainImage || !thumbnails.length) return;

        thumbnails.forEach((thumbnail, index) => {
            thumbnail.setAttribute("aria-pressed", String(index === 0));

            thumbnail.addEventListener("click", () => {
                const source = thumbnail.getAttribute("data-src");
                if (!source) return;

                mainImage.src = source;
                mainImage.alt = thumbnail.getAttribute("data-alt") || "";

                thumbnails.forEach((otherThumbnail) => {
                    otherThumbnail.setAttribute(
                        "aria-pressed",
                        String(otherThumbnail === thumbnail)
                    );
                });
            });
        });
    });
}

function initialiseFaqAccordion() {
    const items = Array.from(document.querySelectorAll(".faq-item"));

    items.forEach((item, index) => {
        const button = item.querySelector(".faq-question");
        const answer = item.querySelector(".faq-answer");
        if (!button || !answer) return;

        if (!answer.id) answer.id = `sauce-faq-answer-${index + 1}`;
        button.setAttribute("aria-controls", answer.id);

        const setExpanded = (expanded) => {
            item.classList.toggle("active", expanded);
            button.setAttribute("aria-expanded", String(expanded));
            answer.setAttribute("aria-hidden", String(!expanded));
        };

        setExpanded(item.classList.contains("active"));

        button.addEventListener("click", () => {
            const shouldExpand =
                button.getAttribute("aria-expanded") !== "true";

            items.forEach((otherItem) => {
                const otherButton =
                    otherItem.querySelector(".faq-question");
                const otherAnswer =
                    otherItem.querySelector(".faq-answer");

                if (!otherButton || !otherAnswer) return;

                otherItem.classList.toggle(
                    "active",
                    shouldExpand && otherItem === item
                );
                otherButton.setAttribute(
                    "aria-expanded",
                    String(shouldExpand && otherItem === item)
                );
                otherAnswer.setAttribute(
                    "aria-hidden",
                    String(!(shouldExpand && otherItem === item))
                );
            });
        });
    });
}
