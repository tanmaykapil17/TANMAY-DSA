//break

// let n=10;

// for( let i=0; i<=10;i++){

//     if(i==7) break
//     console.log(i)
// }

//continue


// let n=10

// for( let i=0; i<=10;i++){

//     if(i==7) continue
//     console.log(i)
// }

//  let n= Number(96)
//  let rev=0 

//  while(n>0){
//     let lastdigit= n%10;
//     rev= (rev*10)+lastdigit
//     n= Math.floor(n/10)
//  }

//  console.log(rev)

 // automarphoic number

// let n= Number(prompt("Enter the value of number"));

// let copy=n;
// let sq= n*n;
// let count= 0;

// while(n>0){
//     count++;
//     n = Math.floor(n/10)
// }

// if(sq% Math.pow(10,count) ==copy){
//    console.log("Number is automorphic")
// }

// else{
//    console.log("Galat hai ")
// }

// switch case 

let a=Number(prompt("Enter the number 1 "))
let b= Number(prompt("Enter the number 2"))

let op= Number(prompt( "Enter the operation: 1=+,2=-,3=*,4=/"))

switch(op){
   case 1: console.log(a+b)
   break
   case 2: console.log(a-b)
   break
   case 3: console.log(a*b);
   break
   case 4: console.log(a/b)
   break

   default: console.log(" Gandu shai op daal laudi chod ke ")
   break
}