const audio=document.getElementById("song");
document.querySelector(".play").addEventListener("click",function(){
    audio.play();
})
document.querySelector(".pause").addEventListener("click", function(){
    audio.pause();
});