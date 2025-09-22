var timeText = document.querySelector('.container h2');
var timeStatus = document.querySelector('#time-Status');
var dayText = document.querySelector('#day-text');
var dateText = document.querySelector('#date-text');

var allDays = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday']

let dateTmpObj = new Date()
console.log(dateTmpObj.toLocaleDateString())
let day = dateTmpObj.getDate()
let month = dateTmpObj.getMonth()+1;
let year = dateTmpObj.getFullYear();

day = day < 10 ?`0${day}` : day
month = month < 10 ?`${month}` : month
year = year < 10 ?`0${year}` : year

let dateStr =  `${day}-0${month}-${year}`

dateText.innerHTML = dateStr
dayText.innerHTML = allDays[dateTmpObj.getDay()]


function getCurrentTime(){
    let dateObj = new Date()
    let hour = dateObj.getHours()
    let mins = dateObj.getMinutes()
    let seconds = dateObj.getSeconds()

   if(hour >= 0 && hour < 12){
      icon.setAttribute('class','ri-sun-foggy-fill')
   } else if(hour >= 12 && hour < 18){
      icon.setAttribute('class','ri-sun-fill')
   } else if(hour >= 18 && hour < 23){
      icon.setAttribute('class','ri-moon-fill')
   }

   let timeStatusText = hour < 12 ? "AM" : "PM"
   hour = hour > 12 ? hour - 12 : hour

   timeStatus = innerHTML = timeStatusText
   if(hour < 10){
      hour = `0${hour}`
   }
   if(mins < 10){
      mins = `0${mins}`
   }
   if(seconds < 10){
      seconds = `0${seconds}`
   }


   let completeTime = `${hour} : ${mins} : ${seconds}`
   timeText.innerText = completeTime;
 }

 setInterval(() => {
    getCurrentTime();
 }, 1000);