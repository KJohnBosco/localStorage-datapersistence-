"use strict";
const input = document.querySelector("#LSInput");
const savebtn = document.querySelector("#savebtn");
const list = document.querySelector("#dataList");

// Fetch local data
let items = localStorage.getItem("ItemsArray");

// Covert textual data into Array
if (!items) {
  items = [];
} else {
  // Get data
  if (items[0] === ",") {
    items = items.slice(1).split(",");
  } else {
    items = items.split(",");
  }
}

savebtn.addEventListener("click", (e) => {
  e.preventDefault();
  store();
});

// Store data in local storage
const store = function () {
  items.push(input.value);

  localStorage.setItem("ItemsArray", items);

  input.value = "";

  display();
};

// Display data in html body
const display = function () {
  list.innerHTML = "";

  items.forEach((item, i) => {
    const listItem = `<li class="LI" data-index='${i}'>${item}</li>`;
    list.insertAdjacentHTML("beforeend", listItem);
  });
};
display();

// Remove item
list.addEventListener("click", (e) => {
  if (e.target.classList.contains("LI")) {
    items.splice(e.target.dataset.index, 1);

    localStorage.setItem("ItemsArray", items);

    display();
  }
});
