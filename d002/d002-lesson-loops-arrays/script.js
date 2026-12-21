function collectBargains(prices, maxPrice) {
  let result = [];

 for (let index = 0; index < prices.length; index ++) {
  if (prices [index] <= maxPrice) {
    result.push(prices[index])
  }
 }
 return result
}


const prices = [12, 5, 30, 8];
console.log(collectBargains(prices, 10));
console.log(collectBargains(prices, 12));
console.log(collectBargains(prices, 4));
console.log(collectBargains([], 10));
console.log(prices);
