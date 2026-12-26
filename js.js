// image array for portfolio gallery
const photos = [
  "ami.JPG",
  "pics/P2.jpg",
  "pics/P4.JPG",
  "pics/P3.JPG",
  "pics/P5.JPG",
  "pics/IMG_2961.jpeg",
  "pics/P1.JPG",
  "pics/P6.JPG",
  "pics/i.jpeg",
  "pics/p7.JPG",
  "pics/IMG_0103.jpeg",
  "pics/yoda.jpeg",
  "pics/w.jpeg",
  "pics/b.jpeg",
  "pics/a.jpeg"

];



const rail = document.querySelector(".slider-rail");
const bar = document.querySelector(".dot-bar");
let idx = 0;
const box = document.querySelector(".slider-box");

function fitHeight() {
  box.style.height = rail.children[idx].offsetHeight + "px";
}
window.addEventListener("resize", fitHeight);

// Build one slide and one dot for each photo
photos.forEach((src, i) => {
  const pic = document.createElement("img");
  pic.src = src;
  pic.alt = i === 0 ? "Headshot of Amisha Anand" : `Photo ${i + 1} of ${photos.length}`;
  pic.className = "slide-pic";
  pic.onload = fitHeight;
  rail.appendChild(pic);

  const dot = document.createElement("button");
  dot.type = "button";
  dot.className = "dot-item";
  dot.setAttribute("aria-label", `Go to photo ${i + 1}`);
  dot.onclick = () => moveTo(i);
  bar.appendChild(dot);
});

function moveTo(n) {
  idx = (n + photos.length) % photos.length;
  rail.style.transform = `translateX(-${idx * 100}%)`;
  bar.querySelectorAll(".dot-item").forEach((d, i) => d.classList.toggle("is-on", i === idx));
  fitHeight();
}

document.querySelector(".prev-btn").onclick = () => moveTo(idx - 1);
document.querySelector(".next-btn").onclick = () => moveTo(idx + 1);
moveTo(0);
