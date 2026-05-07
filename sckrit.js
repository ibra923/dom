const link = document.querySelector(".one"),
 nav = document.querySelector(".two"),
 age = document.querySelector(".three"),
title = document.querySelector(".intro__title"),
intro = document.querySelector(".intro__link"),
about = document.querySelector(".about__title"),
text = document.querySelector(".about__text"),
h = document.querySelector(".title"),
work = document.querySelectorAll(".work__title"),
work__t = document.querySelectorAll(".work__text"),
work__l = document.querySelectorAll(".work__link"),
work__li = document.querySelector(".title"),
footer= document.querySelector(".footer__title"),
btn = document.querySelector(".btn");
work.forEach(ism => {
    btn.addEventListener("click",()=>{
ism.innerHTML = "Chilanzar "
})
});
work__t.forEach(ismlar => {
    btn.addEventListener("click",()=>{
ismlar.innerHTML = "Photography was first invented by Joseph Nicéphore Niépce in 1822, while Daguerre only published his work 17 years later. Joseph Niépce was able to obtain the first negative image in 1835."
})
});
work__l.forEach(ismli => {
    btn.addEventListener("click",()=>{
ismli.innerHTML = "Look "
})
});
btn.addEventListener("click",()=>{
link.innerHTML = 'About me'
})
btn.addEventListener("click",()=>{
nav.innerHTML = 'My works'
})
btn.addEventListener("click",()=>{
age.innerHTML = 'Contacts'
})
btn.addEventListener("click",()=>{
title.innerHTML = 'Welcome to my website'
})
btn.addEventListener("click",()=>{
intro.innerHTML = 'Call'
})
btn.addEventListener("click",()=>{
about.innerHTML = "Zubenko Mikhail Petrovich"
})
btn.addEventListener("click",()=>{
text.innerHTML = "I can take family "
})
btn.addEventListener("click",()=>{
h.innerHTML = "About me "
})
btn.addEventListener("click",()=>{
work__li.innerHTML = "My works "
})
btn.addEventListener("click",()=>{
footer.innerHTML = "Contact me "
})  