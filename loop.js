// let arr = [85, 92, 78, 64, 99,50,40,20];
// for(let i = 0; i <arr.length; i++){
//   let Grade;
//   if(arr[i] >= 90){
//     Grade = "A";
//   }else if(arr[i] >= 80){
//     Grade = "B";
//   }else if(arr[i]>= 70){
//     Grade = "C";
//   }else if(arr[i] >= 60){
//     Grade = "D";
//   }else{
//     Grade ="F";
//   }
//   console.log(Grade,":",arr[i]);
// }

// for(let i = 1; i<= 7; i++){
//   let day;
//   if(i == 1){
//     day = "Sunday";
//   }else if(i == 2){
//     day = "Monday";
//   }else if(i == 3){
//     day = "Tuesday";
//   }else if(i == 4){
//     day = "Wednesday";
//   }else if(i == 5){
//     day = "Thursday";
//   }else if(i == 6){
//     day = "Friday";
//   }else if(i == 7){
//     day = "Saturday";
//   }else{
//     day = "No";
//   }
//   console.log("day", ": ", day);
// }

// for(let i = 1; i<= 20; i++){
//   if(i % 2 === 0){
//     console.log("Even",i);
    
//   }else{
//     console.log("Add", i);
    
//   }
// }


// let evenSum = 0;
// let oddSum = 0;
// for(let i = 1; i<= 20; i++){
//   if(i % 2 === 0){
//     evenSum++;
    
//   }else{
//    oddSum++;
    
//   }
// }
// console.log("Even",evenSum);
// console.log("Odd",oddSum);

// let arr = [45, 120, 60, 200];
// for(let i = 0; i< arr.length; i++){
//   if(arr[i] >= 100){
//     let discount = arr[i] * 2 / 100;
//     let totalprice = arr[i] - discount;
//     console.log(totalprice)
//   }else{
//     console.log("No")
//   }
// }


//let purchases = [45, 120, 60, 200];

// for (let i = 0; i < purchases.length; i++) {
//   let amount = purchases[i];
//   let discount = 0;
//   if (amount >= 100) {
//    discount = amount * 20/ 100;
// }else if(amount <= 50){
//   discount = amount * 10 / 100;
// }else{
//   discount = 0;
// }
// let finalParice = amount - discount;
// console.log(finalParice);

// }


for(let i = 1; i <= 100; i++){
  let n = i;
  if(n% 3 === 0 && n %5 === 0){
    console.log("FizzBizz");
  }else if(n  % 3 === 0){
    console.log("Fizz");
    
  }else if(n % 5 === 0){
    console.log("Buzz");
    
  }else{
    console.log("No");
    
  }
}