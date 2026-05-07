let coins = 0;
let requiredCoins = 5;
let levelCompleted = false;

let messages = {
  1:"💖 Este es el inicio de nuestra historia",
  2:"💖 Cada momento contigo es perfecto",
  3:"💖 Tú eres la magia de todo esto"
};

// 💖 START
function startGame(){
  document.getElementById("introScreen").style.display="none";
  next(1);
  hearts();
}

// 🎬 CAMBIO NIVEL
function next(n){

  if(n===2 && !levelCompleted){
    alert("💔 Completa el nivel primero");
    return;
  }

  document.querySelectorAll(".scene").forEach(s=>{
    s.classList.remove("active");
  });

  document.getElementById("s"+n).classList.add("active");

  document.getElementById("topMsg").innerHTML = messages[n] || "";

  if(n<=3) game("g"+n,"blue");
  if(n===4) letter();
  if(n===5) marryMe();
}

// 🎮 JUEGO CON ENEMIGO MÓVIL
function game(id,color){

let canvas=document.getElementById(id);
let ctx=canvas.getContext("2d");

canvas.width=window.innerWidth;
canvas.height=window.innerHeight*0.6;

let player={x:50,y:200,vy:0,jump:false};

let enemy={x:300,dir:1};

let coinsArray=[
  {x:120,y:200,t:false},
  {x:200,y:200,t:false},
  {x:280,y:200,t:false},
  {x:360,y:200,t:false},
  {x:440,y:200,t:false}
];

document.onkeydown=(e)=>{
  if(e.key==="ArrowRight")player.x+=10;
  if(e.key==="ArrowLeft")player.x-=10;

  if(e.key===" "&&!player.jump){
    player.vy=-12;
    player.jump=true;
  }
};

function drawPlayer(x,y){
  ctx.fillStyle="white";
  ctx.beginPath();
  ctx.arc(x+10,y-10,6,0,Math.PI*2);
  ctx.fill();

  ctx.fillStyle=color;
  ctx.fillRect(x,y,20,20);
}

function loop(){

ctx.clearRect(0,0,canvas.width,canvas.height);

// suelo
ctx.fillStyle="#654321";
ctx.fillRect(0,canvas.height-40,canvas.width,40);

// monedas
coinsArray.forEach(c=>{
  if(!c.t){
    ctx.fillStyle="gold";
    ctx.fillRect(c.x,c.y,10,10);

    if(Math.abs(player.x-c.x)<15){
      c.t=true;
      coins++;
    }
  }
});

// enemigo movimiento
enemy.x += enemy.dir*2;
if(enemy.x>canvas.width-50||enemy.x<50)enemy.dir*=-1;

ctx.fillStyle="red";
ctx.fillRect(enemy.x,canvas.height-60,20,20);

// colisión
if(Math.abs(player.x-enemy.x)<20){
  coins=0;
}

// jugador
drawPlayer(player.x,player.y);

// física
player.y+=player.vy;
player.vy+=0.8;

if(player.y>=200){
  player.y=200;
  player.jump=false;
}

// HUD
ctx.fillStyle="white";
ctx.fillText("Monedas: "+coins+"/"+requiredCoins,20,20);

if(coins>=requiredCoins){
  levelCompleted=true;
}

requestAnimationFrame(loop);
}

loop();
}

// 💌 CARTA
function letter(){

let text=`💌 7 MESES CONTIGO 💌

Gracias por cada momento.
Te amo más de lo que puedo explicar ❤️`;

let i=0;
let el=document.getElementById("text");
el.innerHTML="";

function write(){
  if(i<text.length){
    el.innerHTML+=text[i];
    i++;
    setTimeout(write,20);
  }
}

write();
}

// 💍 PROPUESTA ANIMADA
function marryMe(){

let el=document.getElementById("finalMsg");
el.innerHTML="";

let text=`💖 Después de todo este viaje…
quiero preguntarte algo muy importante…`;

let i=0;

function write(){
  if(i<text.length){
    el.innerHTML+=text[i];
    i++;
    setTimeout(write,40);
  } else {
    showButton();
  }
}

write();
}

function showButton(){
let btn=document.createElement("button");
btn.innerHTML="💍 ¿Te quieres casar conmigo?";
btn.onclick=()=>{
  document.body.innerHTML=`
  <div style="display:flex;justify-content:center;align-items:center;height:100vh;background:black;color:white;font-size:24px;text-align:center;">
  ❤️ Gracias por hacerme el más feliz ❤️
  </div>`;
};
document.getElementById("finalMsg").appendChild(btn);
}

// 💖 CORAZONES
function hearts(){
setInterval(()=>{
let h=document.createElement("div");
h.innerHTML="💖";
h.style.position="fixed";
h.style.left=Math.random()*100+"vw";
h.style.top="100vh";
document.body.appendChild(h);
setTimeout(()=>h.remove(),4000);
},200);
}