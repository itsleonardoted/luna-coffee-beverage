const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
});

const filterButtons = document.querySelectorAll(".filter-btn");
const menuCards = document.querySelectorAll(".menu-card");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");
        const filter = button.dataset.filter;

        menuCards.forEach(card => {
            if (
                filter === "all" ||
                card.classList.contains(filter)
            ) {

                card.style.display = "";

                setTimeout(() => {
                    card.classList.remove("hide");
                    card.classList.add("show");
                }, 10);

            } else {

                card.classList.remove("show");
                card.classList.add("hide");

                setTimeout(() => {
                    card.style.display = "none";
                }, 300);

            }

        });

    });

});
