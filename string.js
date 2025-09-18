// function updatedString(str,originalChar,replacedChar) {
//     let trimmed = str.trim();
//     let updated = trimmed.split(originalChar).join(replacedChar);
//     return updated;
// }
// let str = "   This#is#my#first##code   ";
// let originalChar ="#";
// let replacedChar =" ";
// let result = updatedString(str,originalChar,replacedChar);
// console.log(result.trim());


// function updatedString(str, originalChar, replacedChar) {
//     let trimmed = str.trim();
//     let updated = trimmed.split(originalChar).join(replacedChar);
//     return updated;
// }

// let str = " i love coding ";
// let originalChar = "i";
// let replacedChar = "I";
// let result = updatedString(str, originalChar, replacedChar);
// console.log(result.trim()); 


// function capitalizeWorlds(str) {
//     let words = str.trim().split(" ");
//     let capitalized = words.map(word => {
//         return word.charAt(0).toUpperCase() + word.slice(1);
//     }) ;
//    return capitalized.join(" ");     
// }
// let str = "Welcome to the world of computers";
// let result = capitalizeWorlds(str);
// console.log(result);


// function isPalindrome(str) {
//     let cleanedStr = str.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();
//     let reversedStr = cleanedStr.split("").reverse().join("");
//     return cleanedStr === reversedStr;

// }
// let str ="Do geese see God?";
// let result = isPalindrome(str);
// console.log(result);

// function compressString(str) {
//    let result = "";
//    let count = 1 ;
//    for (let i = 0; i < str.length; i++){
//     if (str[i] === str[i +1]){
//         count++;
//     }else {
//         result += str[i] + count;
//         count = 1;
//     }
//    }
//    return result;
// }
// let str = "abcdef"
// let result = compressString(str);
// console.log(result);

// function caesarCipher(str, shift) {
//     let result = "";

//     for (let i = 0; i < str.length; i++) {
//         let char = str[i];

//         if (char >= 'a' && char <= 'z') {
//             let code = char.charCodeAt(0);
//             let shiftedCode = ((code - 97 + shift) % 26) + 97;
//             result += String.fromCharCode(shiftedCode);
//         } else {
//             result += char; 
//         }
//     }

//     return result;
// }
// let input = "I am a student";
// let shift = 2;
// let output = caesarCipher(input, shift);
// console.log(output); 


// function add (a, b) {
//      console.log(a + b);
// }
// add(3, 6);

// function sub(a, b) {
//     return a - b;
// }
// let result = sub(59, 8);
// console.log(result);

// let greet = function(name) {
//    console.log("Hello " + name); 
// }
// greet("Sunita")



// const square = (n) =>{
//    return n * n;
// };
// console.log(square(8));
// console.log(square(7));


// const obj1 = {a: 4, b:9, c:7};
// const obj2 = {a: 6, b:8, c:3};
// const obj3 = Object.assign({},obj1,obj2);
// console.log(obj3);

// const array = [5, 6, 7,8];
// array.push(6,9);
// console.log(array);

// const colors = ["red","black", "green","white"];
// colors.map();
// console.log(colors);




// let arr = [2,1,3,4,5];
// for(y in arr){
//     console.log(y)
// }


// let k = 10
// console.log(k[0]);


// let n = 12;
// let sum = 0;
// let sqr = n**2;
// let n1 = sqr;
// while( n1 > 0){
//     r = n1 % 10;
//     sum = sum  + r;
//     n1 = Math.floor(n1 / 10);
// }
//  console.log(sum)


let n = 1246;
let multip = 1;
while(0 < n){
    r = n % 10;
    multip = multip * r;
    n = Math.floor(n / 10);
}
console.log(multip);


// let n = 57983;
//  let  largest =  0;
// while (0 < n){
   
//     let r = n % 10;
//     if (largest < r){
//         largest = r;
//     }
//     n = Math.floor(n / 10);
  
// }
// console.log(largest)



// let n = 4;
// let term = 0;
// let sum = 0;
// for(let i = 1; i<=n; i++)  {
//     term = term * 10 + 1;
//     sum = sum + term;
// }
// console.log(sum);




// for(let i = 1; i<=5; i++)  {
//     let sqr = i**2;
//     console.log(sqr);
    
// }
