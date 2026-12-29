

export function reverseGivenString(str: string): string{
    let orgString: string = str
    let revString: string = ""
    for (let i = 0; i < orgString.length; i++) {
        revString = orgString.charAt(i) + revString
    }
    return revString
}