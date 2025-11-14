let name="mohith"
console.log(name)
let details:any
details="MOHITH REDDY";
details=20;
details=true
console.log(details)
let name:string|number|boolean
name="mohith"
name=20
name=true
console.log(name);
objects----
const apple:{string:color,number:price,boolean:discount}={
    color:"green"
    price:25
    discount:10
}
apple.color="blue"
apple.price=30
apple.discount=5\
console.log("friuts color:",apple.color)
console.log("friuts price:",apple.price)
console.log("friuts discount:",apple.discount)
// Array___
let city:string[]|number=["hyderabad","kadapa","kphb"]
let country:Array<string|number>=["india","us","russia",20,30]
console.log(country);
let names:Array<any>=["mohith","reddy",20,40,true]
console.log(names);
// Tuple_____
const tuple:[string,number]=["mohith",20,]
console.log(tuple);

// void___
function username(name:string){
    console.log("my name is ",name)
}
username("mohith")

// Functions___
function hii(){
    return "mohith"  //its shows implicity string 
}
let a=10
let b="mohith"
function hey():number{
    return a                
}
// class______
class Employee{
   name:string;
   age:number;
   department:string

   constructor( name:string,age:number,department:string){
    this.name=name;
    this.age=age;
    this.department=department;
   }
   employeedetails(){
    console.log(`Employee name is ${this.name} from ${this.department} Department`)
   }
}
const employee= new Employee("mohith",20,"IT")
employee.employeedetails()
const anotheremp=new Employee("nitin",25,"Admin")
anotheremp.employeedetails()

// Interfaces______
interface student{
    name:string;
    age:number;
    height?:string
}
interface players extends student{
    PlayerId:string
}
const details:student={
    name:"mohith",
    age:20
}
const newdetails:student={
    name:"nitin",
    age:25,
    height:"180cms"
}
const play:players={
    name:"vivek",
    age:20,
    PlayerId:"vv1234"
}
console.log(`Student name is ${details.name} and he is ${details.age} yeras old`)
console.log(`Student name is ${newdetails.name} and he is ${newdetails.age} old tall ${newdetails.height}`)
console.log(`Student name is ${play.name} and he is ${play.age} Id is${play.PlayerId}`)
