function pigLatin(string) {
    const re = /(\w*?)((?<!q)[aeiou])(\w*)/gm
    return string.replace(re, "$2$3$1ay")
};
  
// Do not edit below this line
module.exports = pigLatin;
