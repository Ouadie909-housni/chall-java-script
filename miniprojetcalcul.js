// const prompt = require("prompt-sync")();  
// let chooce = prompt("Quel est opiration : Addition (+) , Soustraction (-) , Multiplication (*) , Division (/) , Puissance , Racine carrée , Factorielle : ");
// let user1 = parseInt(prompt("Donner un nombre : ")); 
// if (chooce !== "r" && chooce !== "f") {
//      user2 = parseInt(prompt("Donner un nombre : "));
// }
// let historique = []
// let res = 0;

// switch(chooce){
//     case "+" :
//         res = Add(user1,user2);
//         historique.push(res);
//         break;
//     case "-" :
//         res = Sub(user1,user2);
//         historique.push(res);
//         break;
//     case "*" :
//         res = Multi(user1,user2);
//         historique.push(res);
//         break;
//     case "/" :
//         res = Divi(user1,user2);
//         historique.push(res);
//         break;
//     case "p" :
//         res = Puiss(user1,user2);
//         historique.push(res);
//         break;
        
//     case "r" :
//         res = RacineCarree(user1);
//         historique.push(res);
//         break;
//     case "f" :
//         res = Facto(user1);
//         historique.push(res);
//         break;
// }

// console.log(res);
// console.log(historique);

// function Add(a , b){
//     return a + b ;
// }

// function Sub(a , b){
//     return a - b ;
    
// }

// function Multi(a , b){
//     return a * b ;  
// }

// function Divi(a , b){
//     if ( b === 0){
//       console.log("Impossible division par zero");
//     }
//     return a / b ;
// }

// function Puiss(a , b){
//     return a ** b ;
// }    

// function RacineCarree(a) {
//   return Math.sqrt(a);
// }

// function Facto(a){
//     let n = 1;
//     for (let i = 1 ; i < 5 ; i++){
//         n *= i ;
//     }
//     return n;
// }