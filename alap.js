let sz=""
for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 4; j++) {
        sz+=`
        <img src="a0.jpg" alt="kep" class="kisKep">
        `
        
    }
    sz+="<br>"
}
document.getElementById("kepekHelye").innerHTML=sz