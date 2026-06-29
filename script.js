let start = document.querySelector('#start');
let game = document.querySelector("#game");
let score = 0;
let time = document.querySelector("#time");
let isgameStart = false;
let timeHeader = document.querySelector("#time-header");
let resultHeader = document.querySelector("#result-header");
let result = document.querySelector("#result");
let gameTime =document.querySelector("#game-time");

start.addEventListener("click", startGame);
game.addEventListener("click",handelBoxClik);
gameTime.addEventListener("input", setGameTime);

function startGame(){
  score = 0;
  timeHeader.classList.remove("hide");
  resultHeader.classList.add("hide");
  setGameTime();
  gameTime.setAttribute("disabled", "true");

isgameStart=true;
start.classList.add("hide");
game.style.background = "#fff";

let interval = setInterval(function(){
let t = time.textContent;
if(t<=0){
clearInterval(interval);
endGame();
}else{
  time.textContent = (t - 0.1).toFixed(1);
}

},100)

renderBox();
}

function setGameTime(){
  let tm = +gameTime.value;
  time.textContent = tm.toFixed(1);
  timeHeader.classList.remove("hide");
  resultHeader.classList.add("hide");
}

function endGame(){
isgameStart = false;
result.textContent = score;
gameTime.removeAttribute("disabled")
start.classList.remove("hide");
game.innerHTML ="";
game.style.background = '#9be8fb';
timeHeader.classList.add("hide");
resultHeader.classList.remove("hide")
}

function getRandom(min,max){
  return Math.floor(Math.random()*(max-min) + min)
}
function renderBox(){
game.innerHTML = "";
let boxSize = getRandom(30,100);
let gameSize = game.getBoundingClientRect();
let maxTop = gameSize.height -boxSize;
let maxleft = gameSize.width -boxSize;
let box = document.createElement("div");
//формируем рандомные цвета 
let r = Math.floor(Math.random() * 256)
let g = Math.floor(Math.random() * 256);
let b = Math.floor(Math.random() * 256);
box.style.background = `rgb(${r},${g},${b})`;

box.style.width = box.style.height = boxSize + "px";
//коментируем чтоб черный цвет не перекрывал цветные 
//box.style.background = "#000";
box.style.position ="absolute";
box.style.left = getRandom(0,maxleft) + "px";
box.style.top = getRandom(0,maxTop) + "px";
box.style.cursor = "pointer";
box.setAttribute("data-box", "true");
game.insertAdjacentElement("afterbegin", box);

}

function handelBoxClik(event){
  if(!isgameStart){
    return;
  }
if(event.target.dataset.box){
  score++;
renderBox();
}

}






