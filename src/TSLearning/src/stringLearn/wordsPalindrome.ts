import { reverseGivenString } from './allLogics'

let sentence: string = "mom and dad are going to meet madam"

let words: string[] = sentence.split(" ")

for (const word of words) {
    let revValue: string = reverseGivenString(word)
    if (word.includes(revValue)) {
        console.log(word + " is a palindrome")
    }
    else {
        console.log(word + " is not a palindrome")
    }
}