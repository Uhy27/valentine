let message = `Chào em nhóc con đáng yêu của anh,
Hôm nay là ngày đặc biệt,
ngày của những cặp đôi bên nhau.
Dù anh không thể ở cạnh em,
anh vẫn muốn gửi đến em những lời chân thành nhất.
Anh không giỏi văn vở,
cũng không giỏi làm thơ,
nhưng lại tình cờ gặp một nàng thơ.
Nàng thơ ấy xinh đẹp, ngoan,
có chút trẻ con...
và anh yêu tất cả những điều thuộc về em.
Hôm nay là Valentine,
anh định tặng em một món quà vô giá,
nhưng tiếc là anh không thể tự gói bản thân mình lại được.
Nên thôi…
nhận tạm tình yêu của anh nhé ❤️`;


let i = 0;

function openLetter(){
    document.querySelector(".envelope").style.display = "none";
    document.querySelector(".letter").style.display = "block";
    document.getElementById("text").innerHTML = "";
    i = 0;
    typeEffect();
}

function typeEffect(){
    if(i < message.length){
        document.getElementById("text").innerHTML += message.charAt(i);
        i++;
        setTimeout(typeEffect, 30);
    }
}

function goNext(){
    window.location.href = "page2.html";
}
/* ICON RƠI */
function createFallingIcon(){
    const icon = document.createElement("div");
    icon.classList.add("falling");

    // Đổi icon tại đây nếu muốn
    icon.innerHTML = "💖,💕,🌸";  // có thể đổi thành 🌸 💕 ✨

    icon.style.left = Math.random() * 100 + "vw";
    icon.style.animationDuration = (3 + Math.random() * 3) + "s";
    icon.style.fontSize = (18 + Math.random() * 20) + "px";

    document.body.appendChild(icon);

    setTimeout(()=>{
        icon.remove();
    },6000);
}

setInterval(createFallingIcon, 400);
/* ICON RƠI + NHẠC */
let musicStarted = false;
const music = document.getElementById("bgMusic");

function createFallingIcon(){
    const icon = document.createElement("div");
    icon.classList.add("falling");

    icon.innerHTML = "💖";

    icon.style.left = Math.random() * 100 + "vw";
    icon.style.animationDuration = (4 + Math.random() * 3) + "s";
    icon.style.fontSize = (18 + Math.random() * 20) + "px";

    document.body.appendChild(icon);

    setTimeout(()=>{
        icon.remove();
    },7000);
}

setInterval(createFallingIcon, 500);

/* Phát nhạc khi click lần đầu */
document.addEventListener("click", ()=>{
    if(!musicStarted){
        music.play();
        musicStarted = true;
    }
});
