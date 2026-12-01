/*
Map Characteristics 

Key types:
Maps keys can be any type (strings, numbers, objects, etc).

Insertion order: 
The Map remembers the original insertion order of the keys, 

Size:
The number of items in Map is easily retrieved using the size property. 

Performance: 
Maps are optimized for frequent additions and removals of key-value pairs.

Iteration:
Maps are iterable, allowing for direct use of for....of loops or methods like forEach().

Iteration Order:
The Original order is preserved during iteration. 

*/

//Craete a new map and add new elements with Map.set() 

const fruits = new Map();


//set() - to add elements to the Map 
fruits.set("Apple",500);
fruits.set("Orange",400);
fruits.set("Grapes",450);

//Initializing an Map by giving Array List; 
const books = new Map([["Reverse",400],["Morse Code", 200],["Reverse Psychology",450]]);


//changing values 
fruits.set("apple",200); //case-sensitive, if we give an small letter instead of capital letter in a word it will create a new place holder(element) in a Map
console.log(fruits);

// for(const key of fruits){
//     for(const values of key){
//         console.log(values)
//     }
// }

