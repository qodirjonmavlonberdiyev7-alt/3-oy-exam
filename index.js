

//1-masala

// function rearrange(arr) {
//   arr.sort((a, b) => a - b);
//   let  result = [];
//   let  uzunlik = arr.length;
  
//   for (let i = 0; i < uzunlik; i++) {
//     if (i % 2 === 0) {
//       result.push(arr.pop()); 
//     } else {
//       result.push(arr.shift()); 
//     }
//   }
  
//   return result;
// }

// console.log(rearrange([3, 1, 4, 1, 5, 9, 2]));



//2-masala

// function findUniqueWords(str) {
//     let array = str.split(" ")
//     let UniqueWords = []
//     for (let i = 0; i < array.length; i++) {
//         if(!UniqueWords.includes(array[i])){
//             UniqueWords.push(array[i])
//         }
//     }
//     return UniqueWords.join(" ")
// }
// console.log(findUniqueWords("apple banana apple orange banana orange grape"));

//3-masala

// function findLongestWord(str) {
//     let natija = str.sort((a,b) => b.length - a.length)

//     return natija[0].split(" ")
// }
// console.log(findLongestWord(["apple","banana","grapefruit","kiwi"]));

//4-masala

// function multiString(text,number) {
//     let result = ""
//     let str = text.split(" ")
//     for (let i = 0; i < number; i++) {
//         result +=str
//     }
//     return result
// }
// console.log(multiString("salom",3));

//5-masala

// function findCommonElements(arr1,arr2) {
//     let result = []
//     for (let i = 0; i < arr2.length; i++) {
//        if(arr1.includes(arr2[i])){
//         result.push(arr2[i])
//        }
//     }
//     return result
// }
// console.log(findCommonElements([1,2,3,4,5,6],[4,5,6,7,8]));



