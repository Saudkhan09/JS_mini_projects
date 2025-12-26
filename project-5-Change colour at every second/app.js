// 1 we generate a random color

const randomColor= function(){
    const hex ="0123456789ABCDEF"
    let color = '#'
    for( let  i=0; i<6; i++){
color += hex[Math.floor(Math.random()*16)]
    }
    return color;
}
 let intervalid;
const StartChangingColor = function(){
if(!intervalid) {
     intervalid=setInterval(changeColor, 1000);
}
    function changeColor() {
        document.body.style.backgroundColor = randomColor();
    }
}
const StopChangingColor = function() {
    clearInterval(intervalid);
    intervalid = null;
}

document.querySelector('#start').addEventListener('click', StartChangingColor);
document.querySelector('#stop').addEventListener('click', StopChangingColor);

