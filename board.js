const users = JSON.parse(localStorage.getItem("users"));
const currentUser = localStorage.getItem("currentUser");
const boardHeader = document.getElementById("boardHeader");
const cards = document.querySelectorAll(".card");
let dragged = null;

console.log(users);

users.forEach((user) => {
    console.log(user.email);
    console.log(localStorage.getItem("currentUser"));

    if (user.email === currentUser) {
        boardHeader.innerText = `${user.firstName}'s Kanban Board`;
    }
});

cards.forEach((card) => {
    card.addEventListener("dragstart", (e) => {
        console.log("dragstart");
        dragged = card;
    } );
    console.log(card);
})

const target1 = document.getElementById("lane1");

target1.addEventListener("dragover", (e) => {
    e.preventDefault();
    console.log("dragover lane 1");
});

target1.addEventListener("drop", (event) => {
  event.preventDefault();
  console.log("drop in lane 1");
  event.currentTarget.appendChild(dragged);
});

const target2 = document.getElementById("lane2");

target2.addEventListener("dragover", (e) => {
    e.preventDefault();
    console.log("dragover lane 2");
});

target2.addEventListener("drop", (event) => {
  event.preventDefault();
  console.log("drop in lane 2");
  event.currentTarget.appendChild(dragged);

});

const target3 = document.getElementById("lane3");

target3.addEventListener("dragover", (e) => {
    e.preventDefault();
    console.log("dragover lane 3");
      event.currentTarget.appendChild(dragged);

});