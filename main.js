// name = "Tony Stark";
// console.log("Ironman name is : " + name);
// price = 45;
// console.log(price);
// x = null;
// console.log(x);
// y = undefined;
// console.log(y);

// const std = {
//   Name: "Roman",
//   age: 21,
//   cgpa: 2.84,
//   isPass: true,
// };

// std["age"] = std["age"] + 1;

// console.log(std["age"]);

// const product = {
//   title: "Pen ",
//   rating: 4,
//   offer: 5,
//   price: 270,
//   isDeal: true,
// };

// const profile = {
//   username: "Roman ijaz",
//   isFollow: true,
//   followers: 100,
//   posts: 100,
// };
// console.log(profile);

//let heading = document.getElementsByClassName("header");
// let heading = document.getElementsByTagName("h1");
// console.dir(heading);
// console.log(heading);

// let divs = document.querySelectorAll(".box");
// let idx = 1;
// for (div of divs) {
//   div.innerText = `Roman ijaz ${idx}`;
//   idx++;
// }

let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector("#reset");
let newbtn = document.querySelector("#New");
let msg = document.querySelector(".msg-container");
let p = document.querySelector("#msg");

let turnO = true;
let count = 0;
const winpattern = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
];
boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (turnO) {
      box.innerText = "O";
      turnO = false;
    } else {
      box.innerText = "X";
      turnO = true;
    }
    box.disabled = true;
    count++;
    let isWinner = checkwinner();

    if (count === 9 && !isWinner) {
      gamedraw();
    }
  });
});

const gamedraw = () => {
  p.innerHTML = `The Match has been drawen Go for New Game`;
  msg.classList.remove("hide");
  disable();
};
const disable = () => {
  for (let box of boxes) {
    box.disabled = true;
  }
};
const enable = () => {
  for (let box of boxes) {
    box.disabled = false;
    box.innerText = "";
  }
};
const checkwinner = () => {
  for (let pattern of winpattern) {
    let pos1val = boxes[pattern[0]].innerText;
    let pos2val = boxes[pattern[1]].innerText;
    let pos3val = boxes[pattern[2]].innerText;
    if (pos1val != "" && pos2val != "" && pos3val != "") {
      if (pos1val === pos2val && pos2val === pos3val) {
        showwinner(pos1val);
      }
    }
  }
};

const showwinner = (winner) => {
  p.innerHTML = `Hurrah! Player ${winner} is win`;
  msg.classList.remove("hide");
  disable();
};

const reset = () => {
  turnO = true;
  count = 0;
  enable();
  msg.classList.add("hide");
};

newbtn.addEventListener("click", reset);
resetbtn.addEventListener("click", reset);
