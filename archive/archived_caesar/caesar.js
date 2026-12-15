function mod (a, b) {
    return ((a % b) + b) % b
}

function shiftCharacter(char, shift) {
    codepoint = char.codePointAt(0)
    if (codepoint >= 65 && codepoint <= 90) {
        return String.fromCodePoint(mod((codepoint+shift-65), 26)+65)
    }
    if (codepoint >= 97 && codepoint <= 122) {
        return String.fromCodePoint(mod((codepoint+shift-97), 26)+97)
    }

    return char
}
    
const caesar = function(string, shift) {
    result = []
    for (let char of string){
        console.log(char)
        result.push(shiftCharacter(char, shift))

    }
    return result.join("")
};

// Do not edit below this line
module.exports = caesar;
