function evenNumbersOnly(numbers){
    // console.log(numbers)
    let even = 0;
    for(const number of numbers){
        if(number % 2 === 0){
            console.log(number)
            // even.push(number);
        }
       
    }
    return even
}

// const numbers = [5, 8, 11, 24, 26]
// const evens = evenNumbersOnly([5, 8, 11, 24, 26])

function oddNumbersOnly(numbers){
    const odd = 0;
    for(const number of numbers){
        if(number % 3 === 0 ){
            console.log(number)
        }
        
    }
    return odd
}

oddNumbersOnly([3, 1, 2, 4, 6, 9, 11])