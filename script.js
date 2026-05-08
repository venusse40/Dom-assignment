let links = document.querySelectorAll(".nav-link");

links.forEach(link => {
    link.addEventListener("click", function () {
        links.forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");
    });
});


let dropdownBtn = document.getElementById("dropdownBtn");
let dropdownMenu = document.getElementById("dropdownMenu");

dropdownBtn.addEventListener("click", function () {
    dropdownMenu.classList.toggle("hidden");
});


let changeTextBtn = document.getElementById("changeTextBtn");

changeTextBtn.addEventListener("click", function () {
    document.getElementById("myParagraph").textContent =
    "The text has changed!";
});


let themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark");
});


let itemList = document.getElementById("itemList");


document.getElementById("addItemBtn")
.addEventListener("click", function () {

    let value = document.getElementById("itemInput").value;

    if(value === "") return;

    let li = document.createElement("li");

    li.textContent = value;

    li.addEventListener("click", function () {
        li.remove();
    });

    itemList.appendChild(li);

});


document.getElementById("searchInput")
.addEventListener("keyup", function () {

    let search = this.value.toLowerCase();

    let items = itemList.getElementsByTagName("li");

    Array.from(items).forEach(item => {

        let text = item.textContent.toLowerCase();

        if(text.includes(search)){
            item.style.display = "block";
        } else {
            item.style.display = "none";
        }

    });

});


let activityButtons = document.querySelectorAll(".activityBtn");

activityButtons.forEach(button => {

    button.addEventListener("click", function () {

        let li = document.createElement("li");

        li.textContent = this.textContent;

        li.addEventListener("click", function () {
            li.remove();
        });

        itemList.appendChild(li);

    });

});