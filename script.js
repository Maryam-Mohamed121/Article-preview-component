const shareBtn = document.getElementById("share-btn");
const shareBubble = document.getElementById("share-bubble");
const footer = document.getElementById("footer");

shareBtn.addEventListener("click", () => {
  shareBtn.classList.toggle("active");
  shareBubble.classList.toggle("show");
  footer.classList.toggle("active-mobile");
});
