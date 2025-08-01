// console.log("hello guys");
let a=2;
let b=3;
// console.log('add:',a+b);
// console.log('divide:',a/b);
// b++;
// console.log(b++);
// console.log(++a)

// console.log(a<b);
// console.log(a===b) //compared datatype as well      

//logical op
let cond1=a>b;
let cond2=a<b;
console.log(cond1&&cond2,cond1||cond2)
console.log('negation',!(a<b))

let result=a+b;
console.log(result)
if (result==7){
    console.log('yes');
}else{
    console.log('No');
}
//ternery operator
let age=20
         //condi?result:else stat
result_2=age>18?'adult':'not adult'  
console.log(result_2)


let input=prompt("Enter a number");
if (input%5==0){
    console.log('input is the multiple of 5')
}else{
    console.log("it is NOT a multiple of 5")
}


