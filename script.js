function filterAge(age) {
      const sections = document.querySelectorAll("section");
      sections.forEach(sec => {
        if(sec.classList.contains(age) || age==="all") {
          sec.style.display = "block";
        } else {
          sec.style.display = "none";
        }
      });
    }
    function searchSites() {
      let input = document.getElementById("searchBox").value.toLowerCase();
      let cards = document.querySelectorAll(".card");
      cards.forEach(card => {
        if(card.innerText.toLowerCase().includes(input)) {
          card.style.display = "block";
        } else {
          card.style.display = "none";
        }
      });
    }

  function toggleDarkMode() {
  document.body.classList.toggle("dark-mode");
}

function toggleMenu() {
  const nav = document.getElementById("mobileNav");
  nav.style.display = (nav.style.display === "block") ? "none" : "block";
}



// Show button when scrolling down
window.onscroll = function() {
  const btn = document.getElementById("backToTop");
  if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
    btn.style.display = "block";
  } else {
    btn.style.display = "none";
  }
};

// Smooth scroll to top
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}



function toggleDarkMode() {
  document.body.classList.toggle("dark-mode");
}

function toggleMenu() {
  const nav = document.getElementById("mobileNav");
  nav.style.display = (nav.style.display === "block") ? "none" : "block";
}


