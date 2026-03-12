//Array
// let arr=[19,11,4,28,7];
// arr.push(100)
// arr.unshift(69)
// console.log(arr);
// arr.pop();
// console.log(arr)
// console.log(arr.length)
// console.log(arr[1])

// let arr=[19,11,4,28,7];
//  arr[10]=100;
//  console.log(arr)

let prompt= require("prompt-sync")()
// let size= Number(prompt("Enter the number "))
// let arr= new Array(size)
// let sum=0;

// for(let i=0; i<size; i++){
//     arr[i]= Number(prompt("Enter the element "))

//     sum +=  arr[i]
    
// }

// console.log(arr);
// console.log("The total sum is ",sum);

// max element 

// let arr=[19,11,7,8,25];
// let max= arr[0];

// for(let i=1;i<arr.length;i++){
//     if(arr[i]>max){
//         max= arr[i];

//     }
// }

// console.log("Max element is:"+max);


    let max = arr[0];
    let index = 0;

    for(let i = 1; i < arr.length; i++){
        if(arr[i] > max){
            max = arr[i];
            index = i;
        }
    }

    return "Max element is " + max + " Found at index " + index;

