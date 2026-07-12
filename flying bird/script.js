const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let bird;
let pipes;
let score;
let gameRunning=false;

function resetGame(){

bird={
x:80,
y:250,
radius:18,
velocity:0
};

pipes=[];

score=0;

}

resetGame();

const gravity=0.5;
const jump=-8;

function startGame(){

document.getElementById("startScreen").style.display="none";

resetGame();

gameRunning=true;

spawnPipe();

requestAnimationFrame(update);

}

document.addEventListener("keydown",function(e){

if(e.code==="Space") bird.velocity=jump;

});

canvas.addEventListener("click",()=>{

bird.velocity=jump;

});

function spawnPipe(){

if(!gameRunning)return;

let gap=170;

let topHeight=Math.random()*250+50;

pipes.push({

x:canvas.width,

top:topHeight,

bottom:topHeight+gap,

passed:false

});

setTimeout(spawnPipe,1800);

}

function drawBird(){

ctx.beginPath();
ctx.arc(bird.x,bird.y,bird.radius,0,Math.PI*2);
ctx.fillStyle="yellow";
ctx.fill();

ctx.beginPath();
ctx.arc(bird.x+8,bird.y-6,3,0,Math.PI*2);
ctx.fillStyle="black";
ctx.fill();

ctx.beginPath();
ctx.moveTo(bird.x+15,bird.y);
ctx.lineTo(bird.x+28,bird.y+4);
ctx.lineTo(bird.x+15,bird.y+8);
ctx.fillStyle="orange";
ctx.fill();

}

function drawPipes(){

ctx.fillStyle="green";

pipes.forEach(pipe=>{

ctx.fillRect(pipe.x,0,60,pipe.top);

ctx.fillRect(pipe.x,pipe.bottom,60,canvas.height-pipe.bottom);

});

}

function update(){

if(!gameRunning)return;

ctx.clearRect(0,0,canvas.width,canvas.height);

bird.velocity+=gravity;

bird.y+=bird.velocity;

drawBird();

drawPipes();

pipes.forEach(pipe=>{

pipe.x-=3;

if(!pipe.passed && pipe.x+60<bird.x){

pipe.passed=true;

score++;

}

if(

bird.x+bird.radius>pipe.x &&

bird.x-bird.radius<pipe.x+60 &&

(bird.y-bird.radius<pipe.top ||

bird.y+bird.radius>pipe.bottom)

){

gameOver();

}

});

pipes=pipes.filter(pipe=>pipe.x>-60);

if(bird.y>canvas.height || bird.y<0){

gameOver();

}

ctx.fillStyle="black";
ctx.font="30px Arial";
ctx.fillText("Score: "+score,20,40);

requestAnimationFrame(update);

}

function gameOver(){

gameRunning=false;

setTimeout(()=>{

alert("Game Over!\nScore: "+score);

document.getElementById("startScreen").style.display="block";

},100);

}