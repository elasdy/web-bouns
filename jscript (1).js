
var person ={
    name:"eyad",
    age : 19 ,
    hello:function(){
        console.log("hello" +this.hello)
    }

}
console.log( person.name)
person.age=30
console.log(person)

person.major ="cs"
console.log(person)

delete person.age
console.log(person)

console.log(Object.values(person))
console.log(Object.keys(person))
console.log(Object.entries(person))

var person2 = {}
Object.assign(person2,person,{id:1234})
console.log(person2)

for(var k in person2 )
    console.log(k + "" + person2[k])

function Person(name,age,major){
    this.name=name
    this.age=age
    this.major=major

}
var p2 =new Person("mai",23,"it")
console.log(p2.major)

console.log(Array.prototype)

function Animal(name){
    this.name=name
    this.sound=function(){
        console.log(name+ "makes a sound")
    }
}
Animal.prototype.sound= function(){
    console.log(this.name +"makes a sound")

}
let a =new Animal("cat")
a.sound()

function Dog(name){
    this.name=name
}
Dog.prototype = Object.create(Animal.prototype  )

var d = new Dog("dog")
d.sound()

class Animal2{
    constructor(name){
        this.name=name
    }
    sound(){
        console.log(this.name+"makes a sound")
    }
}
class Dog2 extends Animal2{
    constructor(name){
        super(name)
    }

    sound(){
        console.log(this.name+"parks")
    }

}
var d4 = new Dog2("puppy")
var a4 = new Animal2("elephant")
d4.sound()
a4.sound()

let str = JSON.stringify(person);
console.log(str);

let obj = JSON.parse(str);
console.log(obj);
