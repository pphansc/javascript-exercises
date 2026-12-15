const removeFromArray = function(arr, ...values) {
    return arr.filter(s => (!values.includes(s)))
};

// Do not edit below this line
module.exports = removeFromArray;
