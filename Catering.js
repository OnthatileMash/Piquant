"use strict";

document.addEventListener("DOMContentLoaded", () => {
    initialiseFaqAccordion();
    initialiseGalleryLightbox();
    initialiseBookingForm();
});

function initialiseFaqAccordion() {
    const questions = Array.from(
        document.querySelectorAll(".faq-question")
    );

    questions.forEach((question) => {
        const answerId = question.getAttribute("aria-controls");
        const answer = answerId
            ? document.getElementById(answerId)
            : question.nextElementSibling;

        if (!answer) return;

        const setExpanded = (expanded) => {
            question.setAttribute("aria-expanded", String(expanded));
            answer.hidden = !expanded;
        };

        setExpanded(question.getAttribute("aria-expanded") === "true");

        question.addEventListener("click", () => {
            const shouldExpand =
                question.getAttribute("aria-expanded") !== "true";

            questions.forEach((otherQuestion) => {
                if (otherQuestion === question) return;

                const otherAnswerId =
                    otherQuestion.getAttribute("aria-controls");
                const otherAnswer = otherAnswerId
                    ? document.getElementById(otherAnswerId)
                    : otherQuestion.nextElementSibling;

                otherQuestion.setAttribute("aria-expanded", "false");
                if (otherAnswer) otherAnswer.hidden = true;
            });

            setExpanded(shouldExpand);
        });
    });
}

function initialiseGalleryLightbox() {
    const triggers = Array.from(
        document.querySelectorAll(".gallery-trigger")
    );
    const lightbox = document.querySelector(".lightbox");
    const lightboxImage = document.querySelector(".lightbox-image");
    const closeButton = document.querySelector(".lightbox-close");

    if (!triggers.length || !lightbox || !lightboxImage || !closeButton) {
        return;
    }

    let previousFocus = null;

    const closeLightbox = () => {
        if (!lightbox.classList.contains("is-open")) return;

        lightbox.classList.remove("is-open");
        lightbox.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";

        window.setTimeout(() => {
            if (!lightbox.classList.contains("is-open")) {
                lightboxImage.removeAttribute("src");
            }
        }, 300);

        if (previousFocus && document.contains(previousFocus)) {
            previousFocus.focus();
        }
    };

    triggers.forEach((trigger) => {
        trigger.addEventListener("click", () => {
            const sourceImage = trigger.querySelector("img");
            if (!sourceImage) return;

            const source =
                sourceImage.getAttribute("data-full") ||
                sourceImage.currentSrc ||
                sourceImage.src;
            if (!source) return;

            previousFocus = document.activeElement;
            lightboxImage.src = source;
            lightboxImage.alt = sourceImage.alt || "";
            lightbox.classList.add("is-open");
            lightbox.setAttribute("aria-hidden", "false");
            document.body.style.overflow = "hidden";
            closeButton.focus();
        });
    });

    closeButton.addEventListener("click", closeLightbox);

    lightbox.addEventListener("click", (event) => {
        if (event.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", (event) => {
        if (!lightbox.classList.contains("is-open")) return;

        if (event.key === "Escape") {
            closeLightbox();
            return;
        }

        if (event.key === "Tab") {
            event.preventDefault();
            closeButton.focus();
        }
    });
}

function initialiseBookingForm() {
    const form = document.querySelector(".booking-form");
    if (!form) return;

    const status = form.querySelector(".form-status");
    const requiredFields = Array.from(
        form.querySelectorAll("[required]")
    );

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        let firstInvalidField = null;

        requiredFields.forEach((field) => {
            const isValid = field.checkValidity();
            if (isValid) {
                field.removeAttribute("aria-invalid");
            } else {
                field.setAttribute("aria-invalid", "true");
            }
            if (!isValid && !firstInvalidField) {
                firstInvalidField = field;
            }
        });

        if (!form.checkValidity()) {
            if (status) {
                status.textContent =
                    "Please complete the required fields and check your details.";
            }
            if (firstInvalidField) firstInvalidField.focus();
            return;
        }

        if (status) {
            status.textContent =
                "Your details are valid, but this form does not send enquiries online. Please use the WhatsApp link on this page to complete your enquiry.";
        }
    });

    form.querySelectorAll("input, select, textarea").forEach((field) => {
        const updateStatus = () => {
            if (field.checkValidity()) {
                field.removeAttribute("aria-invalid");
            }
            if (status) status.textContent = "";
        };

        field.addEventListener("input", updateStatus);
        field.addEventListener("change", updateStatus);
    });
}
