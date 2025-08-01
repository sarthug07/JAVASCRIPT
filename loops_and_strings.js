// //for loop
// for (let i=1;i<=5;i++){
//     console.log('hello');
// } 


// //sum of first n numbers
// let sum=0
// for (let i=1;i<10;i++){
//     sum=sum+i
// }
// console.log("sum:",sum)

// //while loop
// i=1
// while(i<5){
//     console.log('in while loop');
//     i++;
// }

//do while
// let i=1
// do{
//     console.log("its a do while loop",i)
//     i++
// }while(i<=5)


//for of loop  : used for strings 
// let str='SarthakAher'
// let length=0
// for(let i of str){
//     console.log("i=",i)
//     length=length+1
// }
// console.log('length of string:',length)
// i=1
// while(i<=100){
//     if (i%2==0){
//         console.log(i,'is even number')
//     }
//     i++
//  }
// //guess number game
// let game_number=7
// let input=prompt("guess the game number:")
// while(input!=game_number){
//     input=prompt("enter number")
//     }
// console.log("congrats you won guessed the right number")


//(strings)
let str='sarthakmangeshaher';
console.log(str.length);
console.log(str[0],str[9]);

//templete literel
let special_string=`This is a special string and it does not include double and single quote`
console.log(special_string)

console.log(`The first element of str is ${str[0]}`)

console.log(str.toUpperCase())


//triming
let str_2='   blank_space_before_and_after   '
console.log(str_2)
console.log(str_2.trim())