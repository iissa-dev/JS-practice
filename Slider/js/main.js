let sliderImages = Array.from(
  document.querySelectorAll(".slider-contanier img")
);

let slideCount = sliderImages.length;

let currentSlide = 1;

let slideNumberElement = document.querySelector(".slide");

let btnNext = document.getElementById("next");
let btnPrev = document.getElementById("prev");

// create ul and li element
let paginationElement = document.createElement("ul");
paginationElement.setAttribute("id", "pagination-ul");

for (let i = 1; i <= slideCount; i++) {
  let paginationItem = document.createElement("li");

  paginationItem.setAttribute("data-index", i);

  paginationItem.appendChild(document.createTextNode(i));

  paginationElement.appendChild(paginationItem);
}

document.getElementById("indicators").appendChild(paginationElement);

btnNext.onclick = nextSlide;
btnPrev.onclick = prevSlide;
window.onload = function () {
  if (window.localStorage.getItem("currentSlide")) {
    currentSlide = window.localStorage.getItem("currentSlide");
    theChecker();
  }
};

let paginationUl = document.getElementById("pagination-ul");
let paginationsBulltes = Array.from(
  document.querySelectorAll("#pagination-ul li")
);

for (let i = 0; i < paginationsBulltes.length; i++) {
  paginationsBulltes[i].onclick = function () {
    currentSlide = parseInt(this.getAttribute("data-index"));
    theChecker();
  };
}

function nextSlide() {
  if (currentSlide < slideCount) {
    currentSlide++;
    theChecker();
  }
}

function prevSlide() {
  if (currentSlide > 1) {
    currentSlide--;
    theChecker();
  }
}

function theChecker() {
  slideNumberElement.textContent = `Slide # ${currentSlide} of ${slideCount}`;

  removeAllActive();

  paginationUl.children[currentSlide - 1].classList.add("active");

  sliderImages[currentSlide - 1].classList.add("active");

  if (currentSlide == 1) btnPrev.classList.add("disabled");
  else btnPrev.classList.remove("disabled");

  if (currentSlide == slideCount) btnNext.classList.add("disabled");
  else btnNext.classList.remove("disabled");

  window.localStorage.setItem("currentSlide", `${currentSlide}`);
}

function removeAllActive() {
  sliderImages.forEach((img) => {
    img.classList.remove("active");
  });

  paginationsBulltes.forEach((b) => {
    b.classList.remove("active");
  });
}
