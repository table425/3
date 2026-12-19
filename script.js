
//variables
let meows = 0
let muted = false
let aa=false//ldm

//constants
const sfx1 = new Audio ("resources/audio/myow.mp3")

//events
document.querySelector(".innerimg").addEventListener("click", function(){
    if (muted === false) {
        sfx1.play()
    }
    meows++
    document.querySelector(".meowd").innerText = `Meows: ${meows}`
    particle("cat1")
})

document.querySelector(".mute").addEventListener("click", function(){
    muted = !muted
    if (muted === true) {
        document.querySelector(".mute").innerText = "Unmute"
    }
    else {
        document.querySelector(".mute").innerText = "Mute"
    }
})



//funcs

function particle(m) {
    if (m=="cat1") {
        let n = document.createElement("img")
        n.src="resources/textures/cat1.png"
        document.body.appendChild(n)
        n.style=`position: fixed; z-index: 1; height: 50px; width: 50px; top: ${Math.random()*window.innerHeight}px; left: ${Math.random()*window.innerWidth}px;`
        n.className="particle"
        n.offsetWidth
        n.style.opacity=0
        setTimeout(function(){
            n.remove()
        },10000)

    }
}


//UPGRADE LOGIC!! :3

//ill do this later go away