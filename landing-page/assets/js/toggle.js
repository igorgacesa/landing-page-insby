const toggleButton = document.getElementById("toggle-view");

toggleButton.addEventListener("click", function (e) {
  e.preventDefault();

  const hiddenCards = document.querySelectorAll(".product-card-hidden");
  const shopSection = document.querySelector(".shop");
  const fpItems = document.querySelector(".fp-items");

  const isExpanded = toggleButton.textContent.includes("More");

  if (isExpanded) {
    hiddenCards.forEach((card) => card.classList.add("show"));
    const fpItemsHeight = fpItems.offsetHeight;
    shopSection.style.height = fpItemsHeight + 420 + "px";
    toggleButton.textContent = "<<< View Less";
  } else {
    hiddenCards.forEach((card) => card.classList.remove("show"));
    shopSection.style.height = "1016px";
    toggleButton.textContent = "View More >>>";
  }
});
