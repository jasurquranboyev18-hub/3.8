// 1 masala

// function palindrom(nol) {
//     const reversed  = nol.split('').reverse().join('')
//     return nol === reversed
// }

// console.log(palindrom("level"));
// console.log(palindrom("salom"));

// 2 masala

// function one(thue) {
//     return thue.toString(2)
// }
// console.log(one(10));

// 3 masala

// function almashtrish(son, a, b) {
//   let temp = son[a];
//   son[a] = son[b];
//   son[b] = temp;
//   return son;
// }
// console.log(almashtrish([10, 20, 30, 40], 3, 2));

// 4 masala 

// function nj(str) {
//     let result ={}
//     for (let nj of str) {
//         if (nj !== ' ') {
//             result[nj] = (result[nj] || 0)+1
//         }
//     }
//     return result
// }
// console.log(nj("hello from jasur"));


// 5 masala

// function anagram(a, b) {
//   return a.split("").sort().join("") === b.split("").sort().join("");
// }

// console.log(anagram("salom", "olmas"));
// console.log(anagram("kuchu", "kopak"));


// 6 masala 

// function king (str) {
//   let result = ""
//   let temp = ""

//   for (let c of str) {
//     if (temp.includes(c)) temp = ""
//     temp += c
//     if (temp.length > result.length) result = temp
//   }
//   return result
// }

// console.log(king("abdef"))


// 7 masala 

// function Sum(arr) {
//   let maaSum = arr[0];
//   let jSum = arr[0];

//   for (let i = 1; i < arr.length; i++) {
//     jSum = Math.maa(arr[i], jSum + arr[i]);
//     maaSum = Math.maa(maaSum, jSum);
//   }

//   return maaSum;
// }


// console.log(Sum([-2, 1, -3, 4, -1, 2, 1, -5, 4])); 


// 8 masala 

// function twoSum(arr, target) {
//   for (let i = 0; i < arr.length; i++) {
//     for (let j = i + 1; j < arr.length; j++) {
//       if (arr[i] + arr[j] == target)
//         return [arr[i], arr[j]];
//     }
//   }
// }
// console.log(twoSum([2, 7, 11, 15], 9));

// 9 masala 

// function ketmaKet(arr) {
//   arr.sort((a,b)=>a-b)
//   let c=1, maa=1
//   for(let i=1;i<arr.length;i++){
//     if(arr[i]==arr[i-1]+1) c++
//     else c=1
//     if(c>maa) maa=c
//   }
//   return maa
// }

// console.log(ketmaKet([1,3,2,5,4]))

// 10 masala 

// function yigindi(arr) {
//   let musbat = 0, manfiy = 0
//   for (let a of arr) {
//     if (a > 0) musbat += a
//     else manfiy += a
//   }
//   return { musbat, manfiy }
// }

// console.log(yigindi([2, -3, 5, -1, 4])) 

