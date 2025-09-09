let timerId =null;
let isRunning =true;//state tracker

//start clock when page loads
window.onload = () =>{
  startclock();
  var btn=document.getElementById("toggleBtn");
  btn.addEventListener("click",toggleClock);
};
function toggleClock(){
  const btn= document.getElementById("toggleBtn");
  if(isRunning) {
    hideClock();
    btn.textContent="Show";
  }else{
    startclock();
    btn.textContent="Hide";
  }
  isRunning = !isRunning//flip state
}
function startclock(){
  if(timerId) clearInterval(timerId);//avoid duplicate intervals
  timerId =setInterval(updateclock, 1000);
  updateclock();//run immediately
}
function hideClock(){
  clearInterval(timerId);
  timerId=null;
  document.getElementById("Time").innerHTML="";//clear display
}
function updateclock(){
  const now =new Date();
  let hrs =now.getHours();
  const mins =now.getMinutes().toString().padStart(2,"0");
  const secs =now.getSeconds().toString().padStart(2,"0");

  const formatE1 =document.getElementById("timeFormat");
  if (!formatE1) return;//safety

  let format =formatE1.value;
  const ampm= hrs >=12? "PM":"AM";
  const hours12 = hrs % 12||12;

  let displayTime="";
  if(format ==="A") {
    displayTime=`Time:${hours12}:${mins}:${secs}${ampm}`;
  }else{
    displayTime=`Time:${hrs}:${mins}:${secs}`;
  }
  document.getElementById("Time").innerHTML =`<h2>${displayTime}</h2>`;
  var datetoday =now.toLocaleDateString("en-US");
  var day =now.toLocaleDateString("en-US",{ weekday: "long"});
  document.getElementById("Time").innerHTML += `<h3>Date: ${datetoday}, Day: ${day}</h3>`;
}

function dataValue(val){
  document.getElementById("display").value +=val;
}

function clearDisplay(){
  document.getElementById("display").value="";
}

function deleteLast(){
  let display=document.getElementById("display");
  display.value=display.value.slice(0,-1);
}

function calculateResult(){
  let display=document.getElementById("display");
  try{
    display.value=eval(display.value);
  }catch{
    display.value="Error";
  }
}
