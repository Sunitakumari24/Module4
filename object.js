// let student = {
//     name:"Varsha",
//     age: 6,
//     class: "1th",
//     school: "Jamalpur"
// }
// console.log(student);

// console.log(student.name);
// console.log(student.class);
// console.log(student.school);


// const person = {
//     name: "Sunita",
//     sayHello: function (){
//         console.log("Hello " + this.name);
        
//     }
// };
// person.sayHello();

 
// const person1 = {
//     name: "Sunita",
//     sayGoodEvening: function () {
//         console.log("Good Evening " + this.name + "!");
        
//     }
// };
// person1.sayGoodEvening();


// const fruit = {
//     name: "Mango",
//     color: "Yellow",
//     price: 60,
// }
// for(y in fruit){
//     console.log(y + ": " + fruit[y])
// }


// const book = {
//     title: "Ramayana",
//     author: "Valmiki",
//     pages: 500,
//     language: "Sanskrit",
// };
// console.log(book);

// const count = Object.keys(book).length;
// console.log("Total Properties:", count);


// const item = {
//     name: "sunita",
//     brand: "Cello",
// };
// console.log(item.hasOwnProperty("Price"));


// const marks = {
//     Hindi: 80,
//     English: 67,
//     Math: 90,
//     Science: 90,
// };

// let total = 0;
// for(y in marks){
//     total += marks[y];
// }
// console.log("Total Marks:",total);



// const person = {
//     name: "Sunita",
//     age: 21,
// };
// const result = Object.entries(person).map(([y, value]) => `${y}: ${value}`);
// console.log(result);


// const students = {
//     Ravi: 88,
//     Pinki: 120,
//     Sunita: 95,
//     Badal: 89,
//     Asha: 90,
// };
// let maxMarks = 0;
// let topper = "";
// for(let name in students){
//     if(students[name] > maxMarks) {
//         maxMarks = students[name];
//         topper = name;
//     }
// }
// console.log("Topper:", topper, "Marks:",maxMarks);

// const student = {
//     name: "sunita",
//     age: 24,
//     class: "12th",
//     school: "NavGurukul",
// }
// // console.log(student);
// for(let y in student){
//     console.log(student[y]);
// }

// const car = {
//     brand:"Suppersunnoo",
//     moden: "Nexon",
//     year: 2025,
// }
// for(let x in car){
//     console.log(car[x]);
// }


// const book = {
//     title: "Tender Tales for Mother's Day",
//     author: "Premchandar Shekhar",
//     pages: 570,
// }
// for(let y in book){
//     console.log(book[y]);
// }


// const user = {
//     name: "Sunita",
//     age: 24,
//     address:{
//       city: "Munger",
//       pincode: 811212,
//     }
// }
// console.log(user.address.city);
// console.log(user.address.pincode);

// const mobile = {
//     brand: "Samsung",
//     moden:"Galaxy S21",
//     price: 50000,
//     showDetails:function(){
//         console.log("Brand: " + this.brand);
//           console.log("Moden: " + this.moden);
//               console.log("Price: " + this.price);
        
//     }
// };
// mobile.showDetails();


// let mobile = {
//   brand: "Samsung",
//   model: "Galaxy S21",
//   price: 50000,
//   color: "Black",

//   // showDetails function using for...in loop
//   showDetails: function () {
//     for (let key in this) {
//       if (typeof this[key] !== "function") {
//         console.log(key + ": " + this[key]);
//       }
//     }
//   }
// };

// // Function call
// mobile.showDetails();
 
 
// let students = [
//     {name: "Sunita", class: "12th"},
//     {name: "Riya", class: "10th"},
//     {name: "shanti", class: "9th"}
//     ];
//     for(let i = 0; i < students.length; i++){
//     console.log("Name: " + students[i].name);
//     console.log("class: " + students[i].class)
        
//     }
    

// let books = [
//     {title: "Think and Grow Rich", author: "napoleon Hill"},
//      {title: "Ikigai: The Japanese Secret to a Long and Happy Life", author: "Hector Garcia aur Francesc Miralles"},
//      {title: "The Power of Your Subconscious Mind", author: "Dr.JOseph Murphy"},
//      {title: "wings of Fire", author: "Dr.A.P. J Abdul kalam aur arun Yiwari"},
//     ];
//     books.forEach(function(books){
//         console.log("Name: " + books.title);
//         console.log("Author: " + books.author);
//     });

// const mobiles = [
//     {brand: "Samsung",moden: "Samsung Galaxy S24 Ultra", price: 35000},
//     {brand: "Apple(iphone)", moden: "iPhone 15 Pro Max", price: 70000},
//     {brand: "Xiaomi(Redmi)", moden: "Redmi Note 13 Pro+", price: 29000},
//     {brand: "Realme", moden: "Realme Narzo 70 Pro 5G", price: 35000}
//     ];
//     for(let i = 0; i < mobiles.length; i++){
//       console.log("Brand: " + mobiles[i].brand); 
//          console.log("Price: " + mobiles[i].price); 
//     }

// let employeers = [
//     {name: "Sunita", position: "Software Engineer", salary: 60000},
//     {name: "Rajesh Verma", position: "Data Analyst", salary: 55000},
//     {name: "Ayesha Kumar", posiion: "HR Manager", salary: 70000},
//     {name: "Anil Thakur", position: "Project Manager", salary: 85000}
//     ];
//     employeers.forEach(function(employeers){
//         console.log("Name: " + employeers.name);
//     console.log("Position: " + employeers.position);
//       console.log("Salary: " + employeers.salary);
//     })


// let students = [
//     {name: "Sunita", mathMarks: 97, engMarks: 89},
//     {name: "Rina", mathMarks: 87, engMarks: 90},
//     {name: "Sita", mathMarks: 96, engMarks: 89},
//     {name: "Gita", mathMarks: 95, engMarks: 94}
//     ];
//     students.forEach(function(students){
//         let total = students.mathMarks + students.engMarks;
//         console.log("Name: " + students.name);
//         console.log("Total: " + total);
//     })
 
// let input = "";
// while(input !== "quit"){
//    input = prompt()
// }
// console.log(input);



// let n = 5;
// if (n % 5 === 0 && n % 11 === 0){
//    console.log("Both");
// }else if(n % 5 === 0){
//    console.log("5");
// }else if(n % 11 === 0){
//    console.log("11");
   
// }else{
//    console.log("None");
   
// }


// let n1 = 35;
// let n2 = 26 ;
// let sum = n1 + n2;
// if(sum > 67 && sum < 75){
// console.log(75);

// }else{
//    console.log(sum);
   
// }

// let numbers = [6,3,4,5,6,8,]
// numbers.unshift(100);
// console.log(numbers[2])

// function functionName(name) {
//     return "Hello " +  name;
// }
// console.log(functionName("Sunita"));

// function greet(name){
//     console.log("Hello " + name);
    
// }
// greet("Sunita");
// greet("Sunita");



// let secretNumber = 25;
// let guess;
// while(guess !== secretNumber) {
//   guess = parseInt(prompt("Guess the number (1 to 50):"));
//   if(guess > secretNumber){
//     alert("Too high! Try a smaller number.");

//   }else if(guess < secretNumber){
//     alert("Too low! Try a bigger number.");
//   }else{
//     alert("Congeratulation! You guessed is right")
//   }
// }
// console.log(guess);

// let secretNumber = 3;
// let guess;
// while(guess !== secretNumber) {
//   guess = parseInt(prompt("Guess the number (1 to 50):"));
//   if(guess > secretNumber){
//     alert("Too ligh! Try a smaller number.");
//   }else if(guess < secretNumber) {
//     alert("Too low!Try a bigger number.")
//   }else{
//     alert("Congratulation! You guessed is right")
//   }
// }

// let words = ["Sunita", "Suman", "Surbi"];
// if (words.length === 0) {
//   console.log(" ");
  
// }else{
//   let perfix  = words[0];
//   for (let i = 0; i < words.length; i++){
//     let currentWord = words[i];
//  while (currentWord.indexOf(perfix) !== 0) {
//   perfix = perfix.slice(0,-1);
//   if (perfix === "") {
//     break;
//   }
//  }
//   }
//   console.log("Longest Common Perfix: ",perfix);
  
// }

// let n = 10;
// let line = "";
// for (let i = 1; i <= n; i += 2){
//   let spaces = (n - i) / 2;
//   line = " ".repeat(spaces) + "*".repeat(i);
//   console.log(line);
  
// }
// for (let i = n - 2; i>= 1;i -= 2) {
//   let spaces = (n - i) / 2;
//   line = " ".repeat(spaces) + "*".repeat(i);
//   console.log(line);
  
// }


// let matrix = [
//   [1,2,3],
//   [4,5,6],
//   [7,8, 9],
// ];
// let n = matrix.length;
// let primarySum = 0;
// let secondarySum = 0;
// for (let i = 0; i < n ; i++) {
//   primarySum += matrix[i][i];
//   secondarySum += matrix[i][n - i - 1];
// }
// console.log("Primary Diagonal Sum:", primarySum);
// console.log("Secondary Diagonal Sum:", secondarySum);


// let arr =[2, 4, 6, 8, 10, 12, 14, 16];
// let terget = 14;
// let start = 0;
// let end = arr.length - 1;
// let found = false;
// while(start <= end) {
//   let middle = Math.floor((start + end) / 2);
//   if(arr[middle] === terget) {
//     console.log("Found at index:",middle);
//     found = true;
//     break;
//   }else if(arr[middle] < terget){
// start = middle + 1;
//   }else{
//     end = middle - 1;
//   }
// }
// if (found)  {
//   console.log("Not found");
//   start = middle + 1;
// }


// let nested = [[1, 2], [3, [4, 5]], 6];
// let result = [];
// let stack = [...nested];

// while(stack.length > 0)  {
//   let current = stack.pop();
//   if(Array.isArray(current)) {
//     stack.push(...current);
//   }else{
//     result.push(current);
//   }
// }
// result.reverse();
// console.log(result);


// let nested = [[1, 2], [3, [4, 5]], 6];
// let result = [];
// let stack = [...nested];

// while (stack.length > 0) {
//   let current = stack.pop();
//   if (Array.isArray(current)) {
//     stack.push(...current);
//   } else {
//     result.push(current);
//   }
// }

// result.reverse();
// console.log(result);


// let str = "reviver";
// let isPalindrome = true;
// for (let i = 1; i < str.length / 2; i++) {
// if(str[i] !== str [str.length - 1 - i]){;
// isPalindrome = false;
// break;
// }
// }
// if(isPalindrome) {
//   console.log("Is's a palindrome ");
  
// }else{
//   console.log("Is's not a palindrome");
  
// }

// let n = 515;
// let num1 = 515;
//  reverse = 0
// while(n > 0){
//   r = n % 10;
// reverse = reverse * 10 + r;
//   n = Math.floor(n / 10);
// }
//   if(num1 == reverse){
//    console.log("true");
   
//   }else{
//     console.log("false");
    
//   }




// Object


// let obj = {
//   firstName: "Sunita",
//   lastName: "Kumari"
// }
// console.log("Hello " + obj.firstName +" " + obj.lastName);

// let person = {
//   firstName: "Sunita",
//   lastName: "Kumari",
//   getFullName: function(){
//     return this.firstName + " " + this.lastName;
//   }
// };
// console.log(person.getFullName());

// let product = {
//   name: "Apple",
//   price: 50,
//   color: "Red" 
// }
// console.log(product);

// for(let key in product){
//   console.log(key + ": " + product[key]);
  
// }


// let product = {
//   name: "Phone",
//   price: "35000",
//   color:"Black",
//   module: "Redmi"
// }
// for (let key in product){
//   console.log(key + " : " + product[key]);
  
// }

// let books =[
//   {title: "Sankrit", author: "Balmiki"},
//   {title: "Learn JavaScript", author: "Aman Varma"},
//   {title:"Maths is Fun", author: "Riya Sharma"}
// ]
// for (let book of books){
//   console.log("Title: " + book.title + ", Author: " + book.author);
  
// }


// let str = " ";
// let n = 5;
// for(let i = 1; i <= n; i++){
//   for(let j=1; j < i; j++){
//     str += "*";
//   }
//   str += "\n";
// }
// console.log(str);


// let str = " ";
// let n = 0;

// for(let i = 5; n <= i; i--) {
//   for(let j = 1; j <=i; j++) {
//     str +=" * ";
//   }
//   str += "\n"
// }
// console.log(str);

// let obj1 = {
//   name: "Sunita Kumari",
//   age: 24,
//   class: "12th"
// };
//  let obj2 = obj1;
//  console.log(obj2);

// let obj1 = {
//   name: "Sunita Kumari",
//   age: 25,
//   class: "12th"

// }
// let obj2 = obj1;
// for(let key in obj2)
// console.log(key + ": " + obj2[key]);

// let original = {
//   name: "Sunita",
//   age: 25,
// address: {
//  city: "Munger",
//  pincode: 811212
// } 
// };
// let copy = {};
// for(let key in original) {
//   if(typeof original[key] === original){
//     copy[key] = {};
//     for (let nestedKey in original[key]){
//       copy[key][nestedKey] = original[key][nestedKey];

//     }
//   }else{
//     copy[key] = original[key];
//   }
// }

// console.log(copy);



// let student = {
//   name: "Sunita",
//   rollNo: 101
// };


// Object.defineProperty(student, "name", {
//   writable: false, 
  // configurable: true, 
  // enumerable: true   
// });
// student.name = "Sunnu";
// console.log(student.name);
// for(let key in student){
//   console.log(key + " : " + student[key]);
  
// }




// let person = {
//   name: "Sunita",
//   sayHello: function() {
//     console.log("Hello, my name is "+ this.name);
    
//   }
// }

// person.sayHello()


// let obj1 = {
//   name: "sunita",
//   age: 24,
//   class: "12th"
// }
// let obj2 ={
//   name: "Barsha",
//   age: 7,
//   class: "2th"
// }
// let merged = {obj1, obj2};
// console.log(merged);



// let str =" ";
// let n = 5;

// for(let i = 1; i < n; i++) {
//   for(let j = 5; j > i; j--) {
//     str +=" * ";
//   }
//   str +="\n"
// }
// console.log(str);


// let n = 5;
// let tempy = " ";
// for (let i = 1; i < n; i++){
//     for(let j = 1; j < n; j++) {
//         tempy += i ;
//     }
//    tempy += " \n ";
// }
// console.log(tempy)



// let n = 5;
//  let empty =" ";
// for (let i = 1; i <=n; i++) {
//   for(let j = 1; j < i; j++){
// empty +=" * ";
//   }
//     empty +=" \n";
//   }
//   console.log(empty);


// let str = "";
// let n = 3;
// for (let i = 1; i <= n; i++) {
//   for(let j = 1; j <= n -i; j++){
//     str += " ";
//   }
//   for(let k = 1 ; k <= 2 * i - 1; k++){
//   str += "*";
// }
//     str += "\n";
// }
// console.log(str);



// let itemDetails = {
//   name: "Book",
//   price: 290,
//   quantity: 3
// }
// console.log(Object.values(itemDetails));




// let cart = {
//   "p102":{
// quantity:2,
// price: 230
//   },
//   "p103":{
//  quantity:1,
//  price: 560
//   },
//   "p104":{
//     quantity:2,
//     price: 250
//   }
// };
// for(let key in cart){
// console.log(key  + ":", cart[key] );
// }



// let employeers = {
//   name: "sunita",
//   salary: 56000
// }
//  employeers.salary = 57000;
// console.log(employeers.salary);


// let library = [
//   {title: "Sankrit", author: "valmiki"},
//   {title: "Ramayan", author: "Valmiki"},
//   {title: "Geeta", author: "Ved Vyas"}

// ];
// for(let key in library)
// console.log(key + ":" , library[key]);


// let n = 28;
// let sum = 0;
// for(let i = 1; i<= n; i++){
//   if(n % i == 0){
//     sum = sum + i;
//   }
//   console.log(sum);
  
// } 


// const data = {
//   a: 10,
//   b: "hello",
//   c: 20,
//   d: true,
//   e: 15
// };

// let sum = 0;
// for(let key in data){
//   if(typeof data[key] === "number"){
//     sum += data[key]
//   }
// }

// console.log(sum);


