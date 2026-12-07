"use strict";

document.addEventListener("DOMContentLoaded", () => {
    const storySection = document.getElementById("our-story");
    if (storySection && !storySection.hasAttribute("tabindex")) {
        storySection.setAttribute("tabindex", "-1");
    }
});
