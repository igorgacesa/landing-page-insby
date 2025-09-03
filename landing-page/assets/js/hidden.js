const viewMore = document.querySelector(".view-more a");
const shopSection = document.querySelector(".shop");

viewMore.addEventListener("click", function (e) {
  e.preventDefault();

  const hiddenCards = document.querySelectorAll(".product-card-hidden");
  hiddenCards.forEach((card) => {
    card.classList.add("show");
  });

  const fpItems = document.querySelector(".fp-items");
  const fpItemsHeight = fpItems.scrollHeight;

  shopSection.style.height = fpItemsHeight + 340 + "px";

  this.parentElement.style.display = "none";
});
