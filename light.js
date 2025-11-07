let turnOn = document.querySelector('.turn-on');
let light = document.querySelector('.img')
let turnOff = document.querySelector('.turn-off');
// toggle
let toggle = document.querySelector('.toggle');
// toggle end

turnOn.addEventListener('click', function(){
   light.src = 'https://www.w3schools.com/js/pic_bulbon.gif'


});
turnOff.addEventListener('click', function(){
   light.src = 'https://www.w3schools.com/js/pic_bulboff.gif'


});
// toggle
toggle.addEventListener('click', function(){
    if(light.src =='https://www.w3schools.com/js/pic_bulboff.gif'){
        light.src ='https://www.w3schools.com/js/pic_bulbon.gif'
    } else{
        light.src ='https://www.w3schools.com/js/pic_bulboff.gif'

    }
});
// toggle end

let successBtn = document.querySelector('.success-btn')
let layOut = document.querySelector('.layout')
let closeBtn = document.querySelector('.close-btn')
successBtn.addEventListener('click',function(){
    layOut.classList.add('active')
    
})
closeBtn.addEventListener('click',function(){
    layOut.classList.remove('active')
    
})





const passwordInput = document.getElementById("passwordInput");
const toggleEye = document.getElementById("toggleEye");

toggleEye.addEventListener("click", () => {
  if (passwordInput.type === "password") {
    passwordInput.type = "text";

    // Replace icon with "eye" (show)
    toggleEye.innerHTML = `<span class="iconify" data-icon="mdi:eye-outline" style="font-size:22px;color:#333;"></span>`;
  } else {
    passwordInput.type = "password";

    // Replace icon with "eye-off" (hide)
    toggleEye.innerHTML = `<span class="iconify" data-icon="mdi:eye-off-outline" style="font-size:22px;color:#333;"></span>`;
  }
});


