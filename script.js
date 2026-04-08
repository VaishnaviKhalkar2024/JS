// data tyes in js

console.log("hello everyonee");

let x=10;
console.log(x);

x="kishor";
console.log(x)

let y=10+20+'DiffieHellmanGroup';
console.log(y);

let city=['nashik','pune'];
console.log( typeof city);

let a= true;
console.log(typeof a); 


// template string use

let name="vaishnavi";
let city1="nashik";
//console.log("hello", name ,"are you from:" +city1 ); 
// now we can se templte merhod
console.log(`heloo ${name} you are from ${city1} `);


//funtion
let fname="vanita";
let lname="gare";

 function  fullname( fname,lname) {
    return `${fname} ${lname}` 
};
let username=`hello ${ fullname( fname,lname)}`;
console.log(username);
