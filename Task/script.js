
document.addEventListener("DOMContentLoaded", function () {

  var arrowBtn = document.querySelector(".arrow-down");
  var nextBlock = document.querySelector("#counterSection");

  if (arrowBtn && nextBlock) {
    arrowBtn.addEventListener("click", function () {
      nextBlock.scrollIntoView({ behavior: "smooth" });
    });
  }

  
  var counterSection = document.querySelector(".hero-2");
  var nums = document.querySelectorAll(".stat-num");
  var countersStarted = false;

  function runCounters() {
    nums.forEach(function (item) {
      var endVal = parseInt(item.getAttribute("data-target"), 10);
      var current = 0;
      var step = Math.max(1, Math.floor(endVal / 80)); 

      var timer = setInterval(function () {
        current += step;
        if (current >= endVal) {
          current = endVal;
          clearInterval(timer);
        }

      
        if (endVal === 99) {
          item.textContent = current + "%";
        } else if (endVal === 56) {
          item.textContent = current + "+";
        } else {
          item.textContent = current;
        }
      }, 20);
    });
  }

  if (counterSection) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting && !countersStarted) {
            countersStarted = true;
            runCounters();
          }
        });
      },
      { threshold: 0.4 }
    );

    observer.observe(counterSection);
  }

  var track = document.querySelector(".slider-track");
  var slides = document.querySelectorAll(".slide");
  var prevBtn = document.querySelector(".slider-btn.prev");
  var nextBtn = document.querySelector(".slider-btn.next");
  var index = 0;

  function moveSlider() {
    var offset = -index * 100;
    track.style.transform = "translateX(" + offset + "%)";
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", function () {
      index++;
      if (index >= slides.length) index = 0;
      moveSlider();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", function () {
      index--;
      if (index < 0) index = slides.length - 1;
      moveSlider();
    });
  }
});
