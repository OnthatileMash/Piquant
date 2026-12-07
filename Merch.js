"use strict";

document.addEventListener("DOMContentLoaded", () => {
    const faqItems = Array.from(
        document.querySelectorAll("details.faq-item")
    );

    faqItems.forEach((item) => {
        const summary = item.querySelector("summary");
        if (!summary) return;

        summary.addEventListener("click", () => {
            if (item.open) return;

            faqItems.forEach((otherItem) => {
                if (otherItem !== item) otherItem.open = false;
            });
        });
    });
});
