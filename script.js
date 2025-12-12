const row = 10;
for(let i = 1; i <= row; i++) {
    let str = ''
    for(let j = 1; j <= i; j++) {
        str = str + '*'
    }
    console.log(str);
}