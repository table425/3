const n = document.querySelector(".tmp")
let aaa=false//ldm
let r = 0
function a(){
    for (let i=0; i!==30; i++){
        for (let p=0; p!==30; p++){
            let m = document.createElement("div");
            m.className = "bgspots"//bg spots
            m.style = `position: fixed; bottom: ${(i-5)*75}px; left: ${p*75}px; z-index: 0; background-color: purple; border-radius: 100%; width: 50px; height: 50px;`;
            n.appendChild(m)
        }
    }
}

a()

document.querySelector(".ldm").addEventListener("click", function(){
    aaa = !aaa
    if (aaa === true) {
        document.querySelector(".ldm").innerText = "LDM"
        a()
    }
    else {
        document.querySelector(".ldm").innerText = "HDM"
        document.querySelectorAll(".bgs").forEach(element => {
            element.remove()
        })
    }
})

setInterval(function(){
    //n.style.rotate = r+"px"
    //r = r + 5
}, 100)