// Solution 1
const row = 10;
for(let i = 1; i <= row; i++) {
    let str = ''
    for(let j = 1; j <= i; j++) {
        str = str + '*'
    }
    console.log(str);
}

// Solution 2
const row2 = 10;
for(let i = row2; i >= 1; i--) {
    let str = ''
    for(let j = i; j >= 1; j--) {
        str = str + '*'
    }
    console.log(str);
}