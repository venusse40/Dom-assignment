// NAVIGATION ACTIVE LINKS
let links = document.querySelectorAll(".nav-link");

links.forEach(link => {
    link.addEventListener("click", function(){

        links.forEach(item=>{
            item.classList.remove("active");
        });

        this.classList.add("active");

    });
});


// DROPDOWN
let dropdownBtn = document.getElementById("dropdownBtn");
let dropdownMenu = document.getElementById("dropdownMenu");

dropdownBtn.addEventListener("click", function(){

    dropdownMenu.classList.toggle("hidden");

});


// HAMBURGER
let hamburger = document.getElementById("hamburger");
let navMenu = document.getElementById("navMenu");

hamburger.addEventListener("click", function(){

    navMenu.classList.toggle("show");

});


// TEXT CHANGE
let changeTextBtn = document.getElementById("changeTextBtn");

changeTextBtn.addEventListener("click", function(){

    document.getElementById("myParagraph").textContent =
    "The text has changed!";

});


// DARK MODE
let themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function(){

    document.body.classList.toggle("dark");

});


// INPUT DISPLAY
document.getElementById("showBtn")
.addEventListener("click", function(){

    let name = document.getElementById("nameInput").value;

    document.getElementById("displayName").textContent =
    name;

});


// ADD ITEMS
let itemList = document.getElementById("itemList");

document.getElementById("addItemBtn")
.addEventListener("click", function(){

    let value =
    document.getElementById("itemInput").value;

    let li = document.createElement("li");

    li.textContent = value;

    // Remove when clicked
    li.addEventListener("click", function(){

        li.remove();

    });

    itemList.appendChild(li);

});


// SEARCH
document.getElementById("searchInput")
.addEventListener("keyup", function(){

    let search =
    this.value.toLowerCase();

    let items =
    itemList.getElementsByTagName("li");

    Array.from(items).forEach(item=>{

        let text =
        item.textContent.toLowerCase();

        if(text.includes(search)){
            item.style.display="block";
        }else{
            item.style.display="none";
        }

    });

});


// ACTIVITY CARDS
let activityButtons =
document.querySelectorAll(".activityBtn");

activityButtons.forEach(button=>{

    button.addEventListener("click", function(){

        let li =
        document.createElement("li");

        li.textContent =
        this.textContent;

        li.addEventListener("click", function(){

            li.remove();

        });

        itemList.appendChild(li);

    });

});
let themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");
});
let addItemBtn = document.getElementById("addItemBtn");
let itemInput = document.getElementById("itemInput");
let itemList = document.getElementById("itemList");

addItemBtn.addEventListener("click", function () {

    let value = itemInput.value;

    if (value === "") return;

    let li = document.createElement("li");
    li.textContent = value;

    // REMOVE item when clicked
    li.addEventListener("click", function () {
        li.remove();
    });

    itemList.appendChild(li);

    itemInput.value = "";
});
let searchInput = document.getElementById("searchInput");

searchInput.addEventListener("keyup", function () {

    let searchValue = this.value.toLowerCase();

    let items = itemList.getElementsByTagName("li");

    Array.from(items).forEach(function (item) {

        let text = item.textContent.toLowerCase();

        if (text.includes(searchValue)) {
            item.style.display = "block";
        } else {
            item.style.display = "none";
        }

    });

});
let activityBtns = document.querySelectorAll(".activityBtn");

activityBtns.forEach(btn => {

    btn.addEventListener("click", function () {

        let activity = this.parentElement.querySelector("h3").textContent;

        let li = document.createElement("li");
        li.textContent = activity;

        li.addEventListener("click", function () {
            li.remove();
        });

        itemList.appendChild(li);

    });

});
<script src="./script.js"></script>
