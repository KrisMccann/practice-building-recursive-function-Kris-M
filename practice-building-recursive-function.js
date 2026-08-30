function reverseString(string) {

    if (string.length <= 1) {
        return string;
    }

    let lastCharacter = string[string.length - 1];

    let remainingString = string.slice(0, -1);

    return lastCharacter + reverseString(remainingString);
}
console.log(reverseString("hello"));
console.log(reverseString("recursion"));
console.log(reverseString("a"));
console.log(reverseString(""));

