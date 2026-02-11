/* slideshow */
let i=0; const slides=document.querySelectorAll('.slideVideo');
setInterval(()=>{
slides[i].classList.remove('active');
i=(i+1)%slides.length;
slides[i].classList.add('active');
},5000);

/* typing letter animation */
const message=`My Valentine,\n\nYou make life brighter and happier.\nEvery moment with you matters.\n\nHappy Valentine's Day ❤️`;

let index=0;
function type(){
  if(index<message.length){
    document.getElementById("letter").innerHTML+=message[index]==='\n'?'<br>':message[index];
    index++;
    setTimeout(type,40);
  }
}

window.onload=type;