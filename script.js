window.onload = () => {

let today = new Date().toISOString().split("T")[0];

document.getElementById("currentDate").value = today;

};

function calculateAge(){

let current = new Date(document.getElementById("currentDate").value);

let dob = new Date(document.getElementById("dob").value);

let years = current.getFullYear() - dob.getFullYear();

let months = current.getMonth() - dob.getMonth();

let days = current.getDate() - dob.getDate();

if(days < 0){

months--;

days += 30;

}

if(months < 0){

years--;

months += 12;

}

document.getElementById("years").innerText = years;
document.getElementById("months").innerText = months;
document.getElementById("days").innerText = days;

/* Birthday countdown */

let nextBirthday = new Date(current.getFullYear(), dob.getMonth(), dob.getDate());

if(current > nextBirthday){

nextBirthday.setFullYear(current.getFullYear()+1);

}

let diff = nextBirthday - current;

let daysLeft = Math.floor(diff/(1000*60*60*24));

document.getElementById("birthday").innerText = daysLeft + " Days 🎉";

}

/* Toggle Mode */

const toggle = document.getElementById("toggleMode");

toggle.onclick = () => {

document.body.classList.toggle("light");

document.body.classList.toggle("dark");

};