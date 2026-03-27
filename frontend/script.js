let arr = [1,2,3,4,5];
arr.sayHello = () => { console.log("hello, this is arr");} 

// 1st way using factory functions
// function PersonMaker(name, age){
//     const person = {
//         name: name,
//         age: age,
//         talk(){
//             console.log(`Hi, my name is ${this.name}`);
//         },
//     };
//     return person;
// }

// let p1 = PersonMaker("sai", 22);
// let p2 = PersonMaker("pooji", 20);

// 2nd way using constructors and new operator
// function Person(name, age){
//     this.name = name;
//     this.age = age;
// }
// Person.prototype.talk = function(){
//     console.log(`hi i am ${this.name}`);
// }
// let p1 = new Person("ammulu", 20);
// let p2 = new Person("madhu", 20);

// 3rd way - best way and uses classes
// class Person{
//     constructor(name, age){
//         this.name = name;
//         this.age = age;
//     }
//     talk(){
//         console.log(`Hi this is ${this.name}`);
//     }
// }
// let p1 = new Person("ammulu", 20);
// let p2 = new Person("madhu", 20);

class Person{
    constructor(name, age){
        this.name = name;
        this.age = age;
    }
    talk(){
        console.log(`this is ${this.name}`);
    }
}
class Student extends Person{
    constructor(name, age, marks){
        super(name, age);
        this.marks = marks;
    }
    read(){
        console.log(`my marks are ${this.marks}`);
    }
}

class Teacher extends Person{
    constructor(name, age, subject){
        super(name, age);
        this.subject = subject;
    }
    teach(){
        console.log(`I teach ${this.subject}`);
    }
}

let stu1 = new Student("akhil", 12, 98);
let tea1 = new Teacher("suhasini", 45, "maths");