const sumAll = function(a, b) {
    if (!(Number.isInteger(a) && Number.isInteger(b))) return "ERROR"
    if (a<0 || b<0) return "ERROR"
    return ((a+b)/2)*(Math.abs(a-b)+1)
};

// Do not edit below this line
module.exports = sumAll;
