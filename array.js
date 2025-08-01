//OBJECT
let marks_1={'s1':78,'s2':99};
console.log(marks_1.s1);

//ARRAY
let marks_2=[45,67,8,9,99]
console.log(marks_2)
console.log(marks_2[2])
console.log(marks_2.length)

// for (let i of marks_2){
//     console.log(i)
// }

// for(let j=0;j<marks_2.length;j++){
//     console.log(marks_2[j])
// }

// arr_1=[85,97,44,37,76,60]
// i=0
// sum=0
// while(i<arr_1.length){
//     sum=sum+arr_1[i]
//     i++
// }
// console.log("avg marks of class:",sum/arr_1.length)


let items=[250,645,300,900,50];
for(let i=0;i<items.length;i++){
    items[i]=items[i]-0.1*items[i]
}
console.log("The new price acc to offer:",items)


items.push(`hello`);
console.log(items)

items.pop()
console.log(items)

console.log(items.toString())


items.unshift('added to start')
console.log(items)

items.slice(1,3)
console.log(items.slice(1,3))

items.splice(1,1,101)
console.log(items)

companies=['Blommberg','microsoft','uber','google','ibm','netflix']
// companies.shift()  delets the element
// console.log(companies)

companies.splice(2,1,"ola")
console.log(companies)