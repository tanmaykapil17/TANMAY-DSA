// second max element 
// let arr=[28,6,74,48,84,79]
// let max= Math.floor( arr[0],arr[1]);
// let smax= Math.floor(arr[0],arr[1]);

// for(let i=2; i<=arr.length; i++){
//     if(arr[i]>max){
//        smax=max;
//        max=arr[i]
//     }

//     else if(arr[i]<smax){
//         smax=arr[i]
//     }
// }

// console.log("The second max element is "+smax);


    // second minimum  

// let arr=[ 10,12,69,6,4,4]

//  let min= Math.min(arr[0],arr[1]);

//  for(let i=2; i<arr.length; i++){
//     if(arr[i]<min && arr[i]!=min){
//         min=arr[i]
//     }
//  }

//  console.log("The minimum element is "+ min);
 


// reverse of an array 
//  let arr= [1,2,3,4,5,6]
 
// let temp = new Array(arr.length)

// let i=0;

// for(let j= arr.length-1;j>=0; j--){
//     temp[j]=arr[i];
//     i++

// }

// console.log(temp);


// second approach 

// let arr=[1,2,3,4,5,6];
// let i=0, j=arr.length-1;

// while(i<j){
//     let temp= arr[i];
//     arr[i]=arr[j];
//     arr[j]=temp;
//     i++;
//     j--;
// }
// console.log(arr);

// replace by 1 in an array 

// let arr=[1,1,0,1,0,1,1,0,0];

// let i=0, j=0;

// while(i<arr.length){
//     if(arr[i]==0){
//         let temp=arr[i];
//         arr[i]=arr[j];
//         arr[j]=temp;
//         j++;
//     }

//     i++
// }

// console.log(arr);

//array left by rotation by 1 ;

// let arr=[1,2,3,4,5];
// let temp=arr[0];
// for(let i=0;i<arr.length-1;i++){

//     arr[i]=arr[i+1];
// }

// arr[arr.length-1]=temp

// console.log(arr);
