function form(){
    
let name = document.getElementById('name').value
let email = document.getElementById('email').value
let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
let phone = document.getElementById('phone').value
let password = document.getElementById('password').value
let confirm_password = document.getElementById('confirm-password').value

if (name.length < 3 || name.length > 15) {
    alert('Name must be between 3 and 15 characters')
    return false
}else if(!emailPattern.test(email)){
    alert('Please enter a valid email')
    return false
}else if(phone.length !=11){
    alert('Please enter 11 digits')
    return false
}else if(password != confirm_password){
    alert('Passwords do not match')
    return false
}else{
    alert('Welcome')
}

}

function date(){

    let year = document.getElementById('years')

for (let years = 1950; years <= 2025; years ++) {
    let option = document.createElement('option')
    option.textContent = years
    year.appendChild(option) 
}

let month =document.getElementById('months')
let months= [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

for (let mon = 0; mon < months.length ; mon++) {
    let option = document.createElement('option')
    option.textContent = months[mon]
    month.appendChild(option)
}

let day = document.getElementById('days')

for (let days = 1; days <= 31; days ++) {
    let option = document.createElement('option')
    option.textContent = days
    day.appendChild(option)  
}
    
}
date()