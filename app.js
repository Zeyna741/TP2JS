let btn1=document.querySelector(".btn")
let Nom=document.getElementById("nom")
let Prenom=document.getElementById("prenom")
let Age=document.getElementById("age")
// console.log(btn1);

btn1.addEventListener("click",function(e) {
    e.preventDefault()
    let nom=Nom.value

     let prenom=Prenom.value
     
      let age=Age.value
       console.log(nom, prenom,age);
   
    
    
})
