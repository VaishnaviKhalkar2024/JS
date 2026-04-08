let prompt=require('prompt-sync')();

// let  x=parseInt(prompt("Enter  the first num"));
// let  y=parseInt(prompt("Enter  the first num"));
// let  z=parseInt(prompt("Enter  the first num"));

// if(x>y && x>z){
//     console.log( x+ "is grater num");
// }
// else if (y>x && y>z){
//     console.log(y+ "is greater num" );
// }
// else if (z>x && z>y){
//     console.log(z+ "is greater num" );
// }
// else {
//      console.log(" all are same" );
// }

//1to 100 between num


let x=parseInt(prompt("enter your num bet 1 to 100"));
if(x>=1 && x<=100){
    console.log("num is valid");
}
else{
    console.log("num is  notvalid");
}
