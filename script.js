function handleImageChange() {
    var img = document.getElementById("img_1");
    console.log(img.src)
    img.src = "img/slide2-demo1.jpg";

}



function handleFormSubmit(event) {
    console.log(event)
    event.preventDefault();
    console.log("name:", form.elements["name"]);
    console.log("email:", form.elements["email"]);
}
let data = []
let form = document.getElementById("myForm");
form.addEventListener('submit', (e) => {
    e.preventDefault()
    console.log("name:", form.elements["name"]);
    console.log("email:", form.elements["email"].value);
    data.push({
        name: form.elements["name"].value,
        email: form.elements["email"].value
    });
    console.log(data);
})

// form.addEventListener("click",() =>{
//     data.forEach( item , index => {
//     console.log("name:");
//     console.log("email:");
//     let div = document.createElement("div");
//     let h2 = document.createElement("h2");
//     h2.innerText = item.title
//     h2.classList.add("text-dark")
//     div.innerText = `Name: ${element.name}, Email: ${element.email}`;
//     div.classList.add("alert", "alert-primary");
//     div.append(h2);
//     cardscontainer.append(div);
//     console.log(div)
// });
// })

form.addEventListener("submit", () => {
    console.log("form submitted");
    let div = document.createElement("div");
    let h2 = document.createElement("h2");
    h2.classList.add("text-dark");
    h2.innerText = data[data.length - 1].name;
    h2.innerText = data[data.length - 1].email;
    div.classList.add("alert", "alert-primary");
    div.append(h2);
    cardsContainer.append(div);
    console.log(div);
})