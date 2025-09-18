// const colors = ["Red", "Black", "Yellow", "Pink", "Green"];
// console.log(colors[0]);

// const numbers = [5, 8, 9, 10, 11, 12, 13];
// console.log(numbers);

// let data = [10, 20, 30, 40, 50, 60, 70];
// let newData = data.map((val, i) => {
//     if (i === 2) {
//         return 100;
//     }else{
//         return val;
//     }
// })

// console.log(newData);
// data[2] = 100;
// console.log(data);


// let fruits = [ "Mango", "Banana", "Orange"];
//  fruits.push("Apple");
// console.log(fruits);


// let myList = [];
// if(myList.length === 0) {
//     console.log("Array is empty");
    
// }else{
//     console.log("Array has items");
    
// }

// let items = ["Apple", "Mango", "Orange", "Banana", "Grapes"];
// let listItems = items[items.length - 1];
// console.log(listItems);


// let  names = [ "Sunita", "Badal","Varsha", "Ram", "Ramesh"];
// let listName = names[names.length - 1]
// console.log(listName);


// let fruits = ["Mango", "Orange", "Guava", "Grapes", "Banana"];
// for  (let i = 0; i < fruits.length; i++) {
//     console.log(fruits[i]);
    
// }

// let i = 0;
// while(i < fruits.length) {
//     console.log(fruits[i]);
//     i++;
    
// }

// let i = 0;
// do {
//     console.log(fruits[i]);
//     i++;
// }while(i < fruits.length)

// for(let y of fruits){
//     console.log(y);
    
// }

// fruits.forEach(function(fruits){
//     console.log(fruits);
    
// })


// let numbers = [10, 20, 30, 40, 50, 70];
// numbers.pop();
// console.log(numbers);


// let mixed = [25, "Sunita", true, null,{name: "Sunita", age: 23},[23, 45, 67]];
// console.log(mixed);


// let numbers = [1, 2, 3, 4, 5];
// console.log(numbers);

// Medium 

// let fruits = ["Banan", "Apple", "Orange", "Grapes"];
// let index = fruits.indexOf("Banana");
// if(index !== -1){
//     console.log("Gauva ka index hai:" ,index);
    
// }else{
//     console.log("Gauva array me nhi hai mila");
    
// }

// let data = [10, 20, 30, 40, 50, 60];
// let remData = data.splice(3, 1);
// console.log(remData);

// console.log(data);

// let fruits = ["Bnanan", "Apple", "Gauva", "Mango"];

//  fruits[1] = "Grapes";
//  console.log(fruits);

// fruits.splice(3,0, "Grapes");
// console.log(fruits);

 

// let allNumbers = [10, 15, 23, 45, 65, 34, 22, 24, 48];
// let oddNumber = [];
// for (let i = 0; i < allNumbers.length; i++) {
//     let number = allNumbers[i];
// if(number % 2 !== 0){
//     oddNumber.push(number);
// }
// }

// console.log(oddNumber);

// let myArray = [10, 12, 14, 23, 22, 34, 36, 65];
// let start = 0;
// let end = myArray.length - 1;
// while(start < end) {
// let temp = myArray[start];
// myArray[start] = myArray[end];
// myArray[end] = temp;
// start++;
// end--;
// }
// console.log("Reversed array:", myArray);
 
// let num = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
// let start = 0;
// let end = num.length - 1;
// while(start < end)  {
//     let temp = num[start];
//     num[start] = num[end];
//     num[end] = temp;
//     start++;
//     end--;
// }
// console.log(num);

// let values = [10, 20, 30, 40, 50, 60, 70, 80,]
// let target = 50;
// let i = 0;
// while(i < values.length && values[i] !== target){
//     i++;
// }
// if(i< values.length) {
//     console.log("Found target number at index.", i);
    
// }else{
// console.log("Not found target number.");
// }






// let n = 10;
// let a = 0;
// let b = 1;
// for(let i = 2; i < n; i++){
//     let sum = a + b;
//     console.log(sum);
//     a = b;
//     b = sum;
    
// }


// let arr1 =[1, 2, 3, 4];
// let arr2 = [5, 6, 7, 8];
// let newArray = arr1.concat(arr2);
// console.log(newArray);
 
// let numericData = [10, 20, 30, 40, 50, 60];
// let sum = 0;
// for(let i= 0; i < numericData.length; i++){
//     sum = sum + numericData[i];
// }
// console.log(sum);



// let orinalArray = [10,20, 30, 40, 50, 60];
// let newArray = orinalArray.slice();
// console.log(newArray);

// let str = ["Sunita", "Ram", "Sita", "Geeta"];
// let newStr = str.sort();
// console.log(newStr);


// let arr = [10, 40, 20, 60, 30];
// let firstLargest = -Infinity;
// let secondLargest = -Infinity;
// for (let i = 0; i < arr.length; i++){
//     if(arr[i] > firstLargest){
//         secondLargest = firstLargest;
//         firstLargest = arr[i];
//     }else if(arr[i] > secondLargest) {
//         secondLargest = arr[i];
//     }
// }
// console.log("Second Largest is:", secondLargest);


// let arr = [10, 20, 80, 40, 50, 60,];

// let firstLargest = -Infinity;
// // let secondLargest = -Infinity;
// // for(let i = 1; i< arr.length; i++){
// // if(arr[i] > firstLargest) {
// //     firstLargest = firstLargest;
// //     firstLargest = arr[i];
// // }else if(arr[i] > secondLargest) {
// //     secondLargest = arr[i]
// // }
// // }
// // console.log("Seconday Largest ",secondLargest);



// let arr = [10, 20, 30, 40, 50,60, 70];
//  let k = 4;

// for (let i = 0; i < k; i++){
//     let lastElement = arr.pop();
//     arr.unshift(lastElement);

// }
// console.log(arr);

// let arr1 =[10, 20, 30, 40];
// let arr2 = [50, 60, 70,80, 90];
// for(let i = 0; i < arr1.length; i++){
//     for (let j = 0; j < arr2.length; j++){
//         if (arr2[j] > arr1[i]){
//             console.log(`arr2[${j}] (${arr2[j]}) is greater than arr1[${i}] (${arr1[i]})`);
            
//         }

//     }
// }

// let arr1 = [10, 20, 30, 40];
// let arr2 = [50, 60, 70, 80, 90];

// let i = 0 ;
// let j = 0;
// let result = [];
// while(i < arr1.length && j < arr2.length){
// if(arr1[i] > arr2[j]){
//     result.push(arr1[i]);
// i++;
// }else{
//     result.push(arr2[j]);
//     j++;
// }
// }
//  while(i< arr1.length){
//     result.push(arr1[i]);
//     i++
//  }
//  while(j<arr2.length){
//     result.push(arr2[j]);
//     j++;
//  }
//  console.log("Merges Sorted Array:", result);
 


// let arr1 = [ 1, 2, 3, 4, 6];
// let arr2 = [4, 5, 6, 7,8];
// let result = [];
// for (let i = 0; i < arr1.length; i++){
//  if(arr2.includes(arr1[i]) && !result.includes(arr1[i])){
//     result.push(arr1[i]);
//  }
// }
// console.log("Intersection is: ", result);


// let mixed =[
//     [1,2,3,4],
// [5,6, 7,8,]
// ]
// let transposed =[];
// for (let j = 0; j< mixed[0].length; j++){
// let row =[];
// for(let i = 0; i < mixed.length; i++){
//     row.push(mixed[i][j]);
// }
// transposed.push(row);
// }
// console.log(transposed);

// let mixed =[
//     [1,2, 3, 4,],
//     [5,6, 7,8]
// ]
// let transposed = [];
// for (let  j = 0; j < mixed[0].length; j++){
//     let row = [];
//     for (let i = 0; i < mixed.length; i++){
//         row.push(mixed[i][j]);
//     }
//     transposed.push(row);
// }
// console.log(transposed);


// let arr = [[1,2], [3,4],[5]];
// let newArray = [];
// let newArray = arr.reduce((acc, curr) => acc.concat(curr), []);
// for(let i = 0; i < arr.length; i++){
//     for(let j = 0; j < arr[i].length; j++){
//         newArray.push(arr[i][j]);
//     }
// }
// console.log(newArray);


// let arr = [1, 2, 3, 4, 2, 3, 5, 6];
// let uniqueArr = [new Set(arr)];
// console.log(uniqueArr);


// let arr = [1, 2, 3, 4, 5, 6,7];
// for(let i = arr.length-1; i>=0; i--){
//   console.log(arr[i])


// let arr = [1, 3, 4, 7, 8];
// let s = 13;
// let sum = 0;
// let maxLen = 0;
// let map = new Map(); // ✅ Capital M
// let start = 0;
// let end = -1;

// for (let i = 0; i < arr.length; i++) {
//     sum += arr[i];

//     if (sum === s) {
//         maxLen = i + 1;
//         start = 0;
//         end = i;
//     }

//     if (map.has(sum - s)) {
//         let prevIndex = map.get(sum - s);
//         let length = i - prevIndex;
//         if (length > maxLen) {
//             maxLen = length;
//             start = prevIndex + 1;
//             end = i;
//         }
//     }

//     if (!map.has(sum)) {
//         map.set(sum, i);
//     }
// }   

// let result = arr.slice(start, end + 1);
// console.log(result);  // Output: [4, 7, 2] (if array allows that sum)




// let arr = [2,3, 4,5,6,7, 8];
// for(let i = 0; i< arr.length; i++){
//     if(arr[i] % 2 == 0){
//         console.log(arr[i]);
        
//     }
// }


// let arr = [1,2,3, 4,5,6,7,8];
// let count = 0;
// for(let i = 0; i < arr.length; i++){
// count++;
// }
//     console.log(count);   



// let arr = [5, 2, 5, 6, 5, 7, 5];
// let count = 0;
// for(let i = 0; i < arr.length; i++){
//     if(arr[i] == 5){
// count++;
 
// }
// }
//    console.log(count)  