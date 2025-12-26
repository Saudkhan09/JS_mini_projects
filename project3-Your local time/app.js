const clock= document.querySelector('#clock');

setInterval(() => {
    let date = new Date();
   // console.log(date.toLocaleTimeString());
//    let curentdate=date.toLocaleDateString();
//    currentdate.innerHTML=date.toLocaleDateString();
    clock.innerHTML=date.toLocaleTimeString();

} ,1000);