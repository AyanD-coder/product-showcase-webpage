const images = [
  "https://picsum.photos/seed/pipe1/600/600",
  "https://picsum.photos/seed/pipe2/600/600",
  "https://picsum.photos/seed/pipe3/600/600",
  "https://picsum.photos/seed/pipe4/600/600",
  "https://picsum.photos/seed/pipe5/600/600"
];

let index = 0;

const sliderImage = document.getElementById("sliderImage");
const next = document.getElementById("next");
const prev = document.getElementById("prev");
const thumbs = document.querySelectorAll(".thumb");

function updateSlider(){
    sliderImage.src = images[index];

    thumbs.forEach(t => t.classList.remove("active"));
    thumbs[index].classList.add("active");
}

next.onclick = () => {
    index = (index + 1) % images.length;
    updateSlider();
}

prev.onclick = () => {
    index = (index - 1 + images.length) % images.length;
    updateSlider();
}

thumbs.forEach((thumb,i)=>{
    thumb.onclick = ()=>{
        index = i;
        updateSlider();
    }
});

updateSlider();
