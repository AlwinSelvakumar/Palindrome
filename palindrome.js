function isPalindrome(str) {
  // Normalize the string: remove non-alphanumeric characters and convert to lowercase
  const cleanedStr = str.toLowerCase().replace(/[\W_]/g, '');

  // Reverse the cleaned string
  const reversedStr = cleanedStr.split('').reverse().join('');

  // Check if the original cleaned string is the same as the reversed one
  return cleanedStr === reversedStr;
}

// Examples:
console.log(isPalindrome("madam")); // true
console.log(isPalindrome("racecar")); // true
console.log(isPalindrome("hello")); // false
console.log(isPalindrome("A man, a plan, a canal. Panama")); // true, handles spaces and punctuation
