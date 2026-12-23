const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        io.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);

document.querySelectorAll("[data-r]").forEach((el) => io.observe(el));

const pkgInput = document.getElementById("pkgInput");
const pkgShow = document.getElementById("pkgShow");
const calcTotal = document.getElementById("calcTotal");

if (pkgInput && pkgShow && calcTotal) {
  const updateCalc = () => {
    const val = Math.max(0, Number(pkgInput.value) || 0);
    pkgShow.textContent = "$" + val.toLocaleString("en-US");
    calcTotal.textContent = "$" + (val * 4).toLocaleString("en-US");
  };
  pkgInput.addEventListener("input", updateCalc);
  updateCalc();
}

const nav = document.querySelector(".doc-nav");
if (nav) {
  const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 20);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

