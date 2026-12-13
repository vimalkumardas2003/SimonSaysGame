let userSeq=[];
let gameSeq=[];

let started =false;
let level=0;

let highScore=0;

let btns=["yellow", "red", "green","blue"];

let h3=document.querySelector("h3");
let p=document.querySelector("p");

//this is for start the game.
document.addEventListener("keypress", function(){
    if(started==false){
        console.log("game is started");
        started = true;

        levelUp();
    }
});


//this is for flash button.
//game flash
function gameFlash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },250);  
}
//user flash.
function userFlash(btn){
    btn.classList.add("userFlash");
    setTimeout(function(){
        btn.classList.remove("userFlash");
    },250);
}



//this is for level up and call flash button
function levelUp(){
    //this is for high Score
    if(level>highScore){
        highScore=level;
    }
    userSeq=[];
    level++;
    h3.innerText=`Level ${level}`;
    
    let randIdx = Math.floor(Math.random()*3);
    let randColor = btns[randIdx];
    let randBtn = document.querySelector(`.${randColor}`);
    gameSeq.push(randColor);
    console.log(gameSeq);
    gameFlash(randBtn);
}

//this is for check sequence of color.
function checkAns(idx){
    if(userSeq[idx]===gameSeq[idx]){
        if(userSeq.length ==gameSeq.length){
            setTimeout(levelUp,1000);
        }
    }else{
        h3.innerText=`Game over!, your score was ${level}! press any key to start the game `;
        p.innerText=`highest Score was ${highScore}`;
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor="white";
        },1000);
        reset();
    }
    
}


//this is for press buttton
function btnPress(){
    console.log(this);
    let btn=this;
    userFlash(btn);

    //this is for add userColor in UserSeq.
    let userColor=btn.getAttribute("id");
    userSeq.push(userColor);
    checkAns(userSeq.length-1);
    
}


let allBtns=document.querySelectorAll(".btn");
for(btn of allBtns){
    btn.addEventListener("click", btnPress);
}


//this function for reset the game
function reset(){
    level=0;
    userSeq=[];
    gameSeq=[];
    started=false;
}
