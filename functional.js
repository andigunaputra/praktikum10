//const numbers = [1, 2, 3, 4];

//const hasilFilter = numbers.filter(function (n){
//    return n % 2 == 0;
//});

//console.log("filter:", hasilFilter);


const numbers = [1, 2, 3, 4];

const hasilReduce = numbers.reduce(function (acc, n){
    return acc + n;
},0);

console.log("reduce:", hasilReduce);