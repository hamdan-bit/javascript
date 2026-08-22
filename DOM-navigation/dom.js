const view1 = document.getElementById('view1')
console.log(view1)
const view2 = document.querySelector('#view2')
console.log(view2)
view1.style.display = "flex";
view2.style.display = "flex";

const samedivs = document.querySelectorAll("div");
console.log(samedivs);

const evendivs = document.querySelectorAll("div:nth-of-type(2n)");
console.log(evendivs)
for (let i = 0; i < evendivs.length; i++){
    evendivs[i].style.backgroundColor = "darkblue";
}
const header = document.querySelector("nav h1");
console.log(header)
header.innerHTML = "Hello world"

const nav = document.querySelector("nav");
console.log(nav)
nav.innerHTML = "<h1>Hello</h1> <p>This should align right</p>"
console.log(evendivs[0])
console.log(evendivs[0].parentElement);
console.log(evendivs[0].parentElement.children)
console.log(evendivs[0].parentElement.lastChild)
console.log(evendivs[0].parentElement.firstChild)
console.log(evendivs[1]);
console.log(evendivs[0].parentElement.firstElementChild)
console.log(evendivs[0].parentElement.lastElementChild)
console.log(evendivs[0].parentElement.nextSibling)
console.log(evendivs[0].parentElement.nextElementSibling)


console.log(view2);
//view1.style.display = "none";
view2.style.flex = "flex"
view2.style.flexDirection = "row";
view2.style.flexWrap = "wrap"
view2.style.margin = "10px"

while(view2.lastChild){
    view2.lastChild.remove()
}

const newdivs = (parent, iterator) =>{
    const divnews = document.createElement("div");
    divnews.innerText = iterator;
    divnews.style.display = "flex";
    divnews.style.height = "100px";
    divnews.style.width = "100px";
    divnews.style.margin = "10px";
    divnews.style.backgroundColor = "red";
    divnews.style.justifyContent = "center";
    divnews.style.alignItems = "center";
    parent.append(divnews);

}

for(let i = 1; i<=12; i++){
    newdivs(view2, i);
}