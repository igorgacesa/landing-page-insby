const videoContainer = document.getElementById("video-container");

videoContainer.addEventListener("click", () => {
  videoContainer.innerHTML = `
    <iframe 
      width="608" 
      height="649" 
      src="https://www.youtube.com/embed/6-yTF_n7CjU?autoplay=1" 
      title="YouTube video player" 
      frameborder="0" 
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
      allowfullscreen>
    </iframe>
  `;
});
