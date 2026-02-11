const VALID_NAME="Lakes";
const VALID_PASS="valentine";

function login(){
  const n=document.getElementById("nameInput").value;
  const p=document.getElementById("passInput").value;

  if(n===VALID_NAME && p===VALID_PASS){
    window.location.href="New.html";
  }else{
    document.getElementById("error").style.display="block";
  }
}