// let person = {
//     fullName : "Myxexe",
//     age: "MYYYYYYYYXXXXXXEEEEEEE",
//     location: "Boom",
//     phon: {
//         meg: "MMMYYXEXE",
//         bab: "VAHAHA"
//     }
// }

// console.log(person);


// let person = {
//     fullName : "Myxexe",
//     age: "MYYYYYYYYXXXXXXEEEEEEE",
//     location: "Boom",
//     score: [10, 20, 30],
//     phon: {
//         meg: "MMMYYXEXE",
//         bab: "VAHAHA",
//     },
//     about: () => {
//         return `${person.fullName} is ${person.age} years old. He lives in ${person.location}`
//     }
// }
// person.age = 35 // edit prorperti
// person.home = "Sirk" // add new properti

// console.log(person);

/////////////////////////////////////////////////////

// let person = {
//     fullName : "Myxexe",
//     age: "MYYYYYYYYXXXXXXEEEEEEE",
//     location: "Boom",

// }

// console.log(Object.keys(person));
// console.log(Object.values(person));
// console.log(Object.entries(person));

/////////////////////////////////////////////////////

// let person = {
//     fullName : "Myxexe",
//     age: "MYYYYYYYYXXXXXXEEEEEEE",
//     location: "Boom",
//     phon: {
//         bab: 123456789,
//         meg: 987654321
//     }
// }

// let {phon:{bab}} = person
// let {fullName:name } = person
// console.log(bab);

// let person2 = {...person}

// person2.color = "Black"

// console.log(person2);


// console.log(person);

////////////////////////////////////////////////////////////

// let person = {
//     fullName : "Myxexe",
//     age: "MYYYYYYYYXXXXXXEEEEEEE",
//     location: "Boom",
//     get: function () {
//         return this.age
//     }
// }
// console.log(person.get());

/////////////////

// task 1
// function get(person) {
//     return `${person.name} is ${person.age} years old. He lives in ${person.location}`
// }
// console.log(get({name: "John", age: 30, location: "New York"}));
// console.log(get({name: "Alice", age: 25, location: "London"}));
// console.log(get({ name: "Bob", age: 40, location: "Paris" }));

// task 2
// function get(per) {
//     let ja = per.upvotes - per.downvotes
//     return ja
// }
// console.log(get({ upvotes: 13, downvotes: 0 }));
// console.log(get({ upvotes: 2, downvotes: 33 }));

// task 3
// function get(a) {
//    let sum = 0
//    // return per.reduce((a, b) => a + b.price, 0);
//    for(let i of a){
//       sum += i.price
//    }
//    return sum
// }
// console.log(get([{ name: "Book", price: 10 }, { name: "Pen", price: 2 },{ name: "Notebook", price: 5}]));

// task 4
// function get(arr) {
//    let hizi = 2024
//    return hizi - arr.birthYear
// }
// console.log(get({ firstName: "John" , lastName: "Doe" , birthYear: 2000 }));

// task 5
// function get(per) {
//    let ja = 0;
//    for (let r of per.ratings) {
//       ja += r;
//    }
//    return ja / per.ratings.length;
// }

// console.log(get({ title: "The Great Gatsby", author: "F. Scott Fitzgerald", ratings: [5, 4, 5, 3, 4] }));

/////////////////////////////////////

// task 5.1
// function get(obj) {
//   let c = 0;
//   for (let i in obj){
//  c++ }
//   return c;
// }
// console.log(get({ name: "John", age: 30, city: "New York" }));

// task 5.2
// function get(arr, pro) {
//    return arr[pro]
// }
// console.log(get({name: "Alice", age: 25 }, "name"));
// console.log(get({ name: "Bob", age: 30 }, "age"));

// task 5.3
// function get(obj) {
//   const papar = Object.keys(obj).sort(); 
//   const myxexe = {};
//   for (let i of papar) {
//     myxexe[i] = obj[i]; 
//   }
//   return myxexe;
// }
// console.log(get({ b: 2, a: 1, c: 3 }));
// console.log(get({name: "Charlie", age: 30, job: "Engineer"}));

// task 5.4
// function get(arr, pro) {
//    delete arr[pro]
//    return arr
// }
// console.log(get({a: 1, b: 2, c: 3}, "b"));
// console.log(get({name: "Alice", age: 25},"age"));

// task 5.5
// function get(arr) {
//    let a = {}
//    for(let i in arr){
//     a[i.toLocaleUpperCase()] = arr[i]
//    }
//    return a
// }
// console.log(get( {name: "Alice", age: 25}))

///////////////////////////////////////////

// task 10.1
// function get(arr) {
//    return Object.values(arr)
// }
// console.log(get({a: 1, b: 2}))

// task 10.2
// function get(arr, per) {
//    let a = Object.toString(arr)
//    let b = Object.toString(per)
//    if(a == b){
//       return true
//    }
//    return false
// }
// console.log(get({a: 1, b:2}, {a: 1, b:2}));
// console.log(get({a: 1, b:2}, {a:1, b:'2'}));

// tank 10.5
// function get(per) {
//    let teg = per[0]; 
//    for (let i of per) { 
//       if (i.age > teg.age) {
//          teg = i;
//       }
//    }
//    return teg;
// }

// console.log(get([{name: "John", age: 22},{name: "Johnson", age: 39}]));

// task 10.6
// function get(per) {
//    for (let i in per) {
//       if (per[i] == undefined) {
//          return true
//       }
//    }
//    return false
// }
// console.log(get({ name: false, age: 14 })); 



