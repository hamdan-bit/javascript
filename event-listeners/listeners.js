const view = document.querySelector("#view2");
const view2 = document.querySelector("div");
const heading = document.querySelector("h2");


const dosomething = () =>{
    alert("Doing something");
}
view.addEventListener("click", dosomething, false);
view.removeEventListener("click", dosomething, false)
view.addEventListener("click", (event) =>{
    event.target.style.backgroundColor = "blue"
    console.log(event.target)
    event.target.textContent = "clicked"
}, false)
dosomething()