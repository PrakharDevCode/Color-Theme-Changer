const lightbtn = document.querySelector(".Light")
const darkbtn = document.querySelector(".Dark")
const autobtn =document.querySelector(".Auto")
const colors = document.querySelectorAll(".multicolor div");

let defaultColor="rgb(31,108,175)";
document.documentElement.style.setProperty("--primary-color",defaultColor);
document.querySelector(".Blue").classList.add("selected")

lightbtn.addEventListener("click",()=>{
    document.body.classList.remove("dark-theme");
    document.body.classList.add("light-theme");
})
darkbtn.addEventListener("click",()=>{
    document.body.classList.remove("light-theme");
    document.body.classList.add("dark-theme");
})
autobtn.addEventListener("click",()=>{
    if(window.matchMedia("(prefer-color-scheme: dark").matches){
        document.body.classList.remove("light-theme");
        document.body.classList.add("dark-theme");
    }
    else{
        document.body.classList.remove("dark-theme");
        document.body.classList.add("light-theme");
    }
})

colors.forEach(color => {
    color.addEventListener("click",()=>{
        colors.forEach(c => {
            c.classList.remove("selected");
        })
        color.classList.add("selected");
        let bg = window.getComputedStyle(color).backgroundColor;
        document.documentElement.style.setProperty("--primary-color",bg);
    })
});

