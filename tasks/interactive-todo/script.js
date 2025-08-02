const items = document.querySelectorAll("ul li");

items.forEach((item) => {
    item.addEventListener("click", () => {
        const checkbox = item.querySelector(".checkbox");
        const task = item.querySelector(".task");
        checkbox.classList.toggle("completed");
        task.classList.toggle("completed");
    });
});