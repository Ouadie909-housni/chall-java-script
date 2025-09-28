// // q1
// let tab = [22 , 12 , 1 , 54 , 20]
// let sum = 0;
// function SommeTableau(){
    
//     for (let i = 0; i <= tab.length; i++) {
        
//         sum += tab[i];
//     }
//     return console.log(sum);

// }
// SommeTableau(tab);
// // q2
// let tab = [22 , 12 , 1 , 54 , 20];
// let max = 0;

// function maxTableau(tab){

//     for (let i = 0 ; i < tab.length ; i++){

//        if (tab[i] > max){
//             max = tab[i];
//        }
//     }
//     return console.log(max);
// }
// maxTableau(tab);
// // q3
// let tab = [22 ,22 , 12 , 1 , 54 , 20];
// let number1 = 22;
// let calcul = 0;
// function compterOccurrences(tab , number){
//     for (let i = 0 ; i <= tab.length ; i++){
//         if (number1 == tab[i]){
//             calcul ++ ;
//         }
//     }
//     console.log(calcul);
// }
// compterOccurrences(tab);
// //  q4
// let tab1 = [ 2,3 ,4,5 ,6 , 7, 8, 9, 10, 66];
// let tab2 = [];
// function filtrerPairs(){
//     let paire = 0;
//     for (let i = 0 ; i < tab1.length ; i++){
//         if (tab1[i] % 2 == 0){
//             paire = tab1[i];
//             tab2.push(paire);
//         }
//     }return tab2;
// }
// console.log(filtrerPairs(tab2 , tab1));