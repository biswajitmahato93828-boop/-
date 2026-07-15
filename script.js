const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const success = document.getElementById("success");

// No button move function
function moveButton() {

    const maxX = window.innerWidth - noBtn.offsetWidth - 20;
    const maxY = window.innerHeight - noBtn.offsetHeight - 20;

    const randomX = Math.floor(Math.random() * maxX);
    const randomY = Math.floor(Math.random() * maxY);

    noBtn.style.position = "fixed";
    noBtn.style.left = randomX + "px";
    noBtn.style.top = randomY + "px";
}

// Desktop
noBtn.addEventListener("mouseenter", moveButton);

// Mobile
noBtn.addEventListener("touchstart", function(e){
    e.preventDefault();
    moveButton();
}, { passive: false });

// Yes button
yesBtn.addEventListener("click", function(){

    success.style.display = "flex";

    createHearts();

});

// Floating hearts
function createHearts(){

    for(let i=0;i<80;i++){

        let heart=document.createElement("div");

        heart.innerHTML="❤️";

        heart.style.position="fixed";
        heart.style.left=Math.random()*100+"vw";
        heart.style.top="-50px";
        heart.style.fontSize=(20+Math.random()*25)+"px";
        heart.style.pointerEvents="none";
        heart.style.zIndex="9999";
        heart.style.transition="transform 5s linear";

        document.body.appendChild(heart);

        setTimeout(()=>{
            heart.style.transform=
            `translateY(${window.innerHeight+100}px)
             rotate(${Math.random()*360}deg)`;
        },50);

        setTimeout(()=>{
            heart.remove();
        },5000);

    }

}

// ESC key closes popup
document.addEventListener("keydown",function(e){
    if(e.key==="Escape"){
        success.style.display="none";
    }
});

// Click outside popup closes popup
success.addEventListener("click",function(e){
    if(e.target===success){
        success.style.display="none";
    }
});