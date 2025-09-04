document.addEventListener("DOMContentLoaded", function () {
  const SETTINGS = window.CustomSummaryAccordionSettings || {};
  const TARGET_COLLECTION_ID = SETTINGS.collectionId;

  if (!TARGET_COLLECTION_ID) return;

  const summaryBlocks = document.querySelectorAll(".summary-v2-block");

  summaryBlocks.forEach((block) => {
    const blockJson = block.dataset.blockJson;
    if (!blockJson || !blockJson.includes(TARGET_COLLECTION_ID)) return;

    block.classList.add("custom-summary-accordion");

    const items = block.querySelectorAll(".summary-item");

    items.forEach((item) => {
      const title = item.querySelector(".summary-title");
      const titleLink = title?.querySelector("a");
      const excerpt = item.querySelector(".summary-excerpt");

      if (!title || !excerpt) return;

      excerpt.classList.remove("expanded");

      if (titleLink) {
        titleLink.removeAttribute("href");
        titleLink.style.cursor = "pointer";
      }

      const iconContainer = document.createElement("div");
      iconContainer.className = "accordion-icon-container";
      iconContainer.setAttribute("data-is-open", "false");
      iconContainer.setAttribute("aria-hidden", "true");
      iconContainer.style.height = "24px";
      iconContainer.style.width = "24px";
      iconContainer.style.pointerEvents = "auto";
      iconContainer.innerHTML = `
        <div class="plus" style="pointer-events: auto;">
          <div class="plus__horizontal-line"></div>
          <div class="plus__vertical-line"></div>
        </div>
      `;

      title.appendChild(iconContainer);

      title.addEventListener("click", () => {
        const isExpanded = excerpt.classList.toggle("expanded");
        iconContainer.setAttribute("data-is-open", isExpanded ? "true" : "false");
      });
    });
  });
});
