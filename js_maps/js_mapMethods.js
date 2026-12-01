//Map() Methods 

/*
The New Map() Method; 

you can create a map by passing an array to the new Map() constructor :

*/

const fruits = new Map([
        ["apples", 500],
        ["bananas",300],
        ["oranges",200]
    ]
);

/*Map.get();
You get the value of a key in a map with the get() method:
*/

console.log(fruits.get("apples")); //if nothing found, returns undefined; 

/*
Map.set()
You can add elements to a map with the set() method. 
*/
fruits.set("grapes",400)

console.log(fruits);

/*
Map.delete()
The delete() method removes a map element 

fruits.delete("apples");
*/

fruits.delete('grapes');
console.log(fruits)

/*
Map.has()
the has() method returns true if a key exists in a map else false ;
*/

fruits.delete("apples")
console.log(fruits.has("apples"));

/*
Map.forEach()
the forEach() method invokes a callback for each key/value pair in a map; 
*/

let text = "";

fruits.forEach(function(value,key){
    text += key + " - " + value + "\n"; 
    
})

console.log(text);

/*
entries() - method returns an iterator object with the [key,values] in a map : 
*/

for(let elements of fruits.entries()){
    console.log(elements);
}


/*
Map.groupBy() - method groups the element of an iterable according to the values returned from a callback function 
the retrun value is a Map with a key for each group, where each key is assigned to an Array of the associated elements. 
*/

const age = [
    {name : "Jhon", age : 21, isEmployee : true},
    {name : "Marston", age : 25, isEmployee : true},
    {name : "Mukesh", age : 20, isEmployee : false},
    {name : "Aarya", age :17, isEmployee : false},
]

function callBack({ age, isEmployee}){
    return (age > 20 && isEmployee === true ) ? "Working Employee" : "Non-Working employee"
}


const result = Map.groupBy(age,callBack);
console.log(result);