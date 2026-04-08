


// function sum(){
//     console.log(arguments);
// }
// sum(20,40)



// function add(){
//     console.log(arguments);
//     let sum=0;
//     for(let i in arguments)
//   {
//     sum=sum+arguments[i];
   
// }
// console.log( "sum is"+sum);
// };
// add(20,20,20);


// function sum(name,...args){

//     console.log(`hello ${name}`);
//     let sum=0;
//     for(let i in args){
//         sum=sum+args[i];
//     }
//     console.log("sum is" + sum);
// };
// sum('vaishnavi',20,10,28,10);



function sum(name,course,...args){

    console.log(`hello ${name} your qualification is${course}`);
    let sum=0;
    for(let i in args){
        sum=sum+args[i];
    }
    console.log("sum is" + sum);
};
sum('vaishnavi',"be",20,10,28,10);