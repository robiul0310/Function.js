// function er moddhe valu na dile function kaj korbe na.

// ......function.........
// step-->1: declare a function
// step-->2: call check whether the function is callsed properly.
// step-->3: set a perameter(s)

//  step-->4 : pas the perameter(s), check whether perameter is passed in a proper formet
  
// function sumOfNumbers(numbers){
//     console.log(numbers)
//     return
// }


// function sumOfNumbers(numbers){
//     for(const number of numbers){
//         console.log(number);
//         const sum = sum + number;
        
//     }
//     return sum;
// }
// const sum = sumOfNumbers([9,9,0,8]);
// console.log(sum)

function sumOfNumbers(numbers){
    let sum = 0;          // ✅ sum শুরুতে 0
    for(const number of numbers){
        console.log(number);
        sum = sum + number;
    }
    return sum;           // ✅ loop শেষ হলে return
}

const sum = sumOfNumbers([9,9,0,8]);
console.log(sum);


