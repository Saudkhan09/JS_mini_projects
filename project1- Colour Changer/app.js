const button =document.querySelectorAll('.button');
const body= document.querySelector('body');

button.forEach((button)=>{
    console.log(button);
    
     button.addEventListener('click',(e)=>{
         console.log(e);
     console.log(e.target);
     if(e.target.id==='Green'){
         body.style.backgroundColor=e.target.id;
     }
            if(e.target.id==='Red'){
         body.style.backgroundColor=e.target.id;
            }
            if(e.target.id==='Brown'){
         body.style.backgroundColor=e.target.id;
            }
            if(e.target.id==='Blue'){
         body.style.backgroundColor=e.target.id;
            }
        
     });
    
});