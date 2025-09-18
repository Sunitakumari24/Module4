// let n = 131;
// let original = n;
// let reversed = 0;
// while(0 < n){
//     let r = n % 10;
//     reversed = reversed * 10 + r;
//     n = Math.floor(n / 10);
// }
// if(original === reversed){
//     console.log("This is a Palindrome");
// }else{
//     console.log("This is not a Palindrome");
// }


// let palindromes = [];
// for (let num = 100; num < 500; num++) {
//     let reversed = 0;
//     let original = num;
//     let n = num;
//     while(n> 0){
//         let r = n % 10;
//         reversed = reversed * 10 + r;
//         n = Math.floor(n / 10);
//     }
//     if(original === reversed){
//         palindromes.push(original);
//     }
    
// }
// console.log(palindromes);



// let str = "";
// for(let i = 1; i < 5; i++){
//     for(let j = 1; j< i; j++){
//         str +=" * ";
//     }
//     str += "\n";
// }
// console.log(str);


// let str = "";
// for(let i = 1; i < 5; i++){
//     for(let j = 5; j >i; j++){
//         str +=" * ";
//     }
//     str += "\n";
// }
// console.log(str);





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


// let str = "";
// let n = 3;
// for (let i = 0; i <= n; i++) {
//   for(let j = 0; j <= n -i; j++){
//     str += " ";
//   }
//   for(let k = 1 ; k <= 2 * i - 1; k++){
//   str += "*";
// }
//     str += "\n";
// }
// console.log(str);




// let n = 57983;
// let largest = 0;
// while(n > 0){
// let r = n % 10;
// if(largest < r){
//     largest = r;
// }
// n = Math.floor(n % 10);
// }
// console.log(largest);


//  Fibonacci series 

//  let n = 10 ;
// let a = 0; 
// let b = 1;
// for(let i = 1; i<= n; i++){
//     let sum = a + b;
//     console.log(sum);
//     a = b; 
//     b = sum;
// }

// Armstrong number



// let n = 183;
// let n1 = n
// let count = 0;
// while(n > 0){
//   r = n % 10;
//   count++;
//   n = Math.floor(n /10); 
// }
// let n2 = 153;
// let sum = 0;
// while(n2 > 0){
//     r = n2 % 10
//   sum = sum + r**count;
//   n2 = Math.floor(n2 / 10)

// }
// if(n1 === sum){
//     console.log("An Armstrong "); 
// }else{
//     console.log("Not an Armstrong ");
    
// }


// let n= 153;
// let n1 = n;
// let count = 0;
// while(n >0){
//     r = n % 10;
//     count++;
//     n = Math.floor(n/10);
// }
// let n2 = n ;
// let sum = 0;
// while(n2 > 0){
//     r = n2 % 10;
//     sum = sum + r ** count;
//     n = Math.floor(n / 10);
// }
// if(n1 === sum){
//     console.log("An Armstrong");
    
// }else{
//     console.log("Not an Armstong");
    
// }


// let n = 27;
// let sum = 0;
// for (let i = 1; i < n; i++) {
//     if(n % i === 0){
// sum = sum + i;
//     }

// }
// if(n === sum){
// console.log("Yes");
// }else{
//     console.log("No")
// }






// for(let i = 0; i<5; i++){
//     let str= "";
//     for(let space = 0; space< i; space++){
//         str += " "
//     }
//     for(let k = i + 1; k <= 5; k++){
//         str += "*"
//     }
//     console.log(str)
// }



// for (let i = 0; i < 5; i++) {
//   let row = "";
//   for (let space = 0; space < i; space++) {
//     row += "  "; 
//   }
//   for (let num = i + 1; num <= 5; num++) {
//     row += num;
//   }
//   console.log(row);
// }


  
// for(let i = 5; i >= 1; i--){
//  let row = "";
//   for(let j = 5; j>=6 -i; j--){
//       row += j;
//   }
//   console.log(row)
// }




// let arr = [3, 7, 1, 9] 
// let bigest= arr[0];
// for(let i = 0; i<arr.length; i++){
//     if(arr[i] > bigest){
//         bigest = arr[i];
//     }
// }
// console.log(bigest)



// let arr = [3, 7, 1, 9] 
// let smallest = arr[0];
// for(let i = 0; i<arr.length; i++){
//     if(arr[i] < smallest){
//         smallest = arr[i];
//     }
// }
// console.log(smallest);


// let n = 5;
// let str ="";
// for(let i = 5; i<=n; i++){
   
//     for(let space = 5; space<=n-i; space++){
//         str += " "
//     }
//     for(let k = 1; k <= i; k++){
//         str += "*"
//     }
//  str +="\n"
// }
//    console.log(str)


// Array Topic

// let arr = [10, 20, 30, 40,50, 60];
// let  temp = arr[0];
// arr[0] = arr[arr.length - 1];
// arr[arr.length - 1] = temp;
// console.log(arr);


// let n = 9;
// for(let i = 1; i<=n; i++){
//     let line = "";
//     for(let j = 9; j >= i; j--){
//         line += String.fromCharCode(97 + j) + " ";
//     }
//     console.log(line.trim());
// }



// let n = 5;
// for(let i = 1; i<=n; i++){
//     let line = "";
//     for(let j = 0; j < i; j++){
//         line += String.fromCharCode(65 + j) + " ";
//     }
//     console.log(line.trim());
// }


// let n = 5;
// for(let i = 1; i<=n; i++){
//     let line = "";
//     for(let s = 1; s <= n - i; s++){
//         line += " ";
//     }
//     for(let j = 1; j <= i* 2 - 1; j++){
//         line += "*";
//     }
//     console.log(line);
// }
// for(let i = 5; i >= 1; i--){
//     let line = "";
//     for(let s = 1; s <= n- i; s++){
//         line += " ";
//     }
//     for(let j = 1; j <= i * 2 - 1; j++){
//         line +="*";
//     }
//     console.log(line);
// }



// let arr = [3,4,6,9,1]
//  let sum = 0;
//  for(let i = 0; i<arr.length; i++){
//      sum +=arr[i];
//  }
//  let average = sum / arr.length;
//  console.log(average);



// let str = "";
// let n = 4;
// for(let i = 0; i<=n; i++){
//   for(let j = 0 ;j<=n; j++){
//       if(j == 0){
//           str+= "* ";
//       }else if(i == 0){
//           str +="* "
//       }else if(i == n){
//           str +="* ";
//       }else if(j == n){
//           str += "* ";
//       }else{
// str += "  ";
//       }
//   }
//    str +="\n";
// }
//    console.log(str); 


// let str = "";
// for(let i = 1; i<= 6; i++){
//     for(j = 1; j <= i; j++){
//         str += String.fromCharCode(64 + i);
//     }
//     str += "\n";
// }
// console.log(str);


//  mixed pattern

// let str = "";
// for(let i = 1; i<= 6; i++){
//     for(j = 1; j <= i; j++){
//         str += "*";
//     }
//     str += i;
//     str += "\n";
// }
// console.log(str);

// let str = "";
// for(let i = 1; i<= 3; i++){
//     for(j = 1; j <= i; j++){
//         str += j;
//     }
//     for(let k = 1; k <= i; k++){
//     str += "* ";
//     }
//     str += "\n";
// }
// console.log(str);


// Condition if, else if

// 2.
// let n = 1;

// if(100 >= n && 90 <= n){
//     console.log("Grade:", "A");
// }else if( 89 >= n && 80 <= n ){
//     console.log("Grade:",  "B");
// }else if(79 >=n && 70 <= n){
//     console.log("Grade:","C");
    
// }else if(69 >= n && 60 <= n){
//     console.log("Grade:", "D");
    
// }else{
//     console.log("Grade:", "F");
    
// }

// 3.


// let num = 6;
// if(num === 1){
//   console.log("Sunday");
// }else if(num === 2){
//   console.log("Monday");
// }else if(num === 3){
//   console.log("Tuesday");
// }else if(num === 4){
//   console.log("Wednesday");
// }else if(num === 5){
//   console.log("Thursday")
// }else if(num === 6){
//   console.log("Friday");
// }else if(num === 7){
//   console.log("Saturday");
// }else{
//     console.log("Default")
// }




// let num1 = prompt("Enter the fist Number");
// let num2 = prompt("Enter the sencode Number");
// let opartor = prompt("+, -, * , /");
// let n1 = Number(num1);
// let n2 = Number(num2);
// if(opartor == "+"){
//     alert(n1 + n2);
// }else if(opartor == "-"){
//     alert( n1 - n2);
    
// }else if(opartor == "*"){
//     alert(n1 * n2);
    
// }else if(opartor == "/"){
//     alert( n1 / n2);
    
// }else{
//     alert("default");
    
// }
 
//  let n = -6;
// if(n > 0 ){
//   console.log("Positive");
// }else if(n < 0){
//   console.log("Negative");
// }else{
//   console.log("Zero");
// };
// if(n % 2 == 0){
//   console.log("Even:", n);
// }else{
//   console.log("Odd:", n);
// }



// let amount = 120;
// if(amount > 100){
//   let discount = amount * 20/ 100;
//   console.log(amount - discount);
// }else if(amount > 50){
//   let discount = amount* 10/100;
//   console.log(amount - discount);
// }else{
//   console.log("No discount otherwise");
// };


// let year = 2019;
// if(year % 4 == 0){
// console.log("Leap years");
// }else if(year % 100 == 0){
//     console.log("Leap year");
    
// }else if(year % 400 == 0){
//     console.log("Leap years");
    
// }else{
//     console.log("Not leap years");
    
// }


// let str = prompt('"admin", "editor", "guest"');
// if (str == "admin"){
//     alert("full access");
    
// }else if(str == "editor"){
//     alert("partal access");
    
// }else if(str == "guest"){
//     alert("limited access");
    
// }else{
//     alert("No");
    
// }



// let weight = 53;
// let height = 1.5240;
// let bmi = weight/ (height * height);
// if(bmi >=30){
//     console.log("Obesity");
    
// }else if(bmi >=25){
//     console.log("Overweight");
    
// }else if(bmi >=20){
//     console.log("Normal weight");
    
// }else{
//     console.log("Underweight");
    
// }


// let age = 18;
// if(age >= 60){
//     console.log("Get a discount"); 
// }else if(age < 12){
//     console.log("Special price");
    
// }else{
//     console.log("Adult price");
    
// };

// let userName = prompt("Here write your username");
// let passWord = prompt("Her write password");

// if(userName === "Sunita" && passWord === "sunita123"){
//     alert("Login successfull");
// }else{
//     alert("Specific error");
// };

//  Switch

// let num1 = prompt("Enter first number");
// let num2 = prompt("Enter second number");
// let operators = prompt("+, -, *, /");
// let n1 = Number(num1);
// let n2 = Number(num2);

// switch(operators){
//     case "+":
//     alert(n1 + n2);
//     break;
//     case"-":
//     alert(n1 - n2);
//     break;
//     case "*":
//     alert(n1 * n2);
//     break;
//     case "/":
//     alert(n1 / n2);
//     break;
//     default:
//      alert("No any opertor");
// }