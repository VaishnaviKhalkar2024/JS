//for arguments

//   function sum(...args){//rest op for passing the parameters
//     let add=0;
//     for(let i in args){
//         add=add+args[i];
//     }
//  console.log(`sum is ${add}`);
// }
//   let hello=[10,30,80];//sread op for passing the arguments
//   sum(...hello)



 function sum(name,...args){//rest op for passing the parameters
    console.log(`hello ${name}`);
    let add=0;
    for(let i in args){
        add=add+args[i];
    }
 console.log(`sum is ${add}`);
}
  let hello=[10,30,80];//sread op for passing the arguments
  sum('vaishnavi',...hello)

