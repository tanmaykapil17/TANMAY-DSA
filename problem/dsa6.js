// do while 

// let userinput;

// do{
//     console.log("Hello anushka ")
//     userinput=prompt("Do you want to contiue yes/no") .toLowerCase()
// } while(userinput=='yes')

//guess number 

let com= Math.floor( Math.random)*100+1;

let userinput;

do{
    userinput=Number(prompt("Enter the number b/w 1 to 100"))
    if( isNaN(userinput)|| userinput<1|| userinput>100){
        console.log("Please the enter the valid number ");
        continue }
        
        if(userinput>com){
            console.log("Too high number try again ");
            
        }

        else if(userinput<com){
            console.log("too low number try again");
            
        }

        else{
            console.log("congrats you got the number 👌"+com);
            
        }

}while(userinput!==com)