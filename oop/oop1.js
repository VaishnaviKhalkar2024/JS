//prototype
// class a{
//     sum(x,y){
//         let add=x+y;
//         console.log("sum is"+ add);

//     }
      
// };
//    let s=new a();
//     s.sum(10,30);
//     s.sum(10,40);
//     s.sum(10,50);
//     s.sum(10,70);



//constructor
// class student{
//     constructor(name){
//        console.log(`hello ${name}`);
//     }
// }
// let a =new student('vaishnavi');


//static
// class hello{
//      static sum(){
//         console.log("hello");
//     }
// }
//  hello.sum();


//one class -multi methods
// class hello{
//     sum(x,y){
//    let a=x+y;
//    console.log(`sum is ${a}`);
//     }
//     sub(x,y){
//     let a=x-y;
//    console.log(`sub is ${a}`);

//     }
//     multi(x,y){
//     let a=x*y;
//    console.log(`multi is ${a}`);
//     }
// }
//  let s=new hello();
//  s.sum(10,30);
//  s.sub(30,20);
//  s.multi(54,62);


// this keyword in oop
// class hello {
//     constructor(name,x,y){
//         this.name=name;
//         this.y=x;
//         this.a=y;
//         console.log(`hello ${this.name}`)
//     }
//     vaishnavi(){
         
//          console.log();
//         console.log(this.a);
//     }
// }
//  let s=new hello("vaish",10,20);
// s.vaishnavi();



class Student{
     constructor(fname,lname,skill)
     { 
        this.firstName=fname; 
        this.lastName=lname; 
        this.skill=skill; 
    } } 
    let s1=new Student('Nishant','Kumar','JavaScript'); 
    console.log(s1); 
    let s2=new Student('Prashant','Singh','Java');
     console.log(s2);
      let s3=new Student('Anu','Shree','ReactJs'); 
    console.log(s3);