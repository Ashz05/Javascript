/*
The WeakMap object 

a Javascript Weak Map is a collection of key/value pairs where the keys must be objects 
A weak map hold weak reference to its keys 
*/

function main(){
    let myMap = new WeakMap();

    let myobj = {fname : "Jhon", lname : "Doe"};

    myMap.set(myobj,"player");
    myobj = null;
    // let type = myMap.get(myobj);
    // console.log(type);
    // console.log(myobj);
}
main();

text = " "
let visitorCount = new WeakMap();

function trackVisit(visitor){
    let count = visitorCount.get(visitor) || 0 
    count++;
    visitorCount.set(visitor,count);
    text = `Name: ${visitor.name}, age: ${visitor.age}, view count: ${count}`;
    return text;
}

let John = {name: "John", age : 40};
let Paul = {name: "Paul", age : 50};

trackVisit(John);
console.log(trackVisit(John));
trackVisit(John);
console.log(trackVisit(John));