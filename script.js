let add = document.querySelector("#add")
let flag = 0
add.addEventListener("click", (e) => {
    if (flag == 0) {
        let label = document.querySelector("h5")
        label.innerHTML = "Friends"
        label.style.color = "green"
        add.innerHTML="Remove"
        add.style.backgroundColor="#a8a2a2ff";
        add.style.color="black"
        flag=1
    }
    else{
        let label = document.querySelector("h5")
        label.innerHTML = "stranger"
        label.style.color = "red"
        add.innerHTML="Add Friend"
        add.style.backgroundColor="rgb(33, 59, 60)";
        add.style.color="#fff"
        flag=0
    }
})
