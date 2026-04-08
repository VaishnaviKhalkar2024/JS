//while loop

// //while(condition){
// //body of loop
// }
// let x=5;
// while(x<=10){
//     x++;
//     console.log("hii");
// }


// let x=1;
// while(x<=10){
//     console.log(x);
//     x+=2;
// }

// let x=1;
// while(x<=10){
//     console.log(x);
//     x++;
// }


// let x=10;
// while(x>=1){
//     console.log(x);
//     x--;
// }

// const prompt=require('prompt-syns')();
// let sum=0;num=0;
// while(num>=0)
// {
// sum+=num;
// num=parseInt(prompt("enter the num"));

// }
// console.log(`sum is ${sum}`);

// let x=1;
// do{
//     console.log(x);
//     x++;
// }
// while(x<=10);


let prompt=require('prompt-sync')(); 
let sum=0; 
while(true)
    { let n=parseInt(prompt('Enter number:'));
         if(n<0){ 
            break; 

         } else{ sum=sum+n;

          } 
        } 
    console.log("Sum is:"+sum);
