const dropdownBtn = document.getElementById("profileDropdownBtn");
const dropdownMenu = document.getElementById("profileDropdownMenu");
const dropdownArrow = document.getElementById("dropdownArrow");

let isOpen = false;

dropdownBtn.addEventListener("click", (e) => {
    e.stopPropagation(); 
    isOpen = !isOpen;

    if (isOpen) {
        dropdownMenu.classList.remove("opacity-0", "scale-y-0");
        dropdownMenu.classList.add("opacity-100", "scale-y-100");
        dropdownArrow.classList.add("rotate-180");
    } else {
        dropdownMenu.classList.remove("opacity-100", "scale-y-100");
        dropdownMenu.classList.add("opacity-0", "scale-y-0");
        dropdownArrow.classList.remove("rotate-180");
    }
});

dropdownMenu.addEventListener("click", (e) => {
    e.stopPropagation();
});

document.addEventListener("click", () => {
    dropdownMenu.classList.add("opacity-0", "scale-y-0");
    dropdownMenu.classList.remove("opacity-100", "scale-y-100");
    dropdownArrow.classList.remove("rotate-180");
    isOpen = false;
});



