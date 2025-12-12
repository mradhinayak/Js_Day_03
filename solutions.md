# 1. Print Right-Angled Star Triangle

```js
const row = 10;
for(let i = 1; i <= row; i++) {
    let str = ''
    for(let j = 1; j <= i; j++) {
        str = str + '*'
    }
    console.log(str);
}
```

---

# 2. Print Inverted Right-Angled Triangle

```js
const row2 = 10;
for(let i = row2; i >= 1; i--) {
    let str = ''
    for(let j = i; j >= 1; j--) {
        str = str + '*'
    }
    console.log(str);
}
```

---

# 3. Print Pyramid Pattern

```js
const row3 = 10;
for(let i = 1; i <= 2*row3 - 1; i+=2) {
    let str = ''
    const currentRow = (i + 1)/2

    for(let j = 1; j <= row3 + currentRow -1; j++) {
       if(j <= row3 - currentRow) {
        str += ' '
       } else {
            str += '*'
       }
        
    }
    console.log(str);
}
```

---

# 4. Print Inverted Pyramid Pattern

```js
const row4 = 10;
for(let i = 2*row4 - 1; i >= 1; i-=2) {
    let str = ''
    const currentRow = (i + 1)/2

    for(let j = 1; j <= row4 + currentRow -1; j++) {
       if(j <= row4 - currentRow) {
        str += ' '
       } else {
            str += '*'
       }
        
    }
    console.log(str);
}
```

---

# 5. Print Hollow Square Pattern

```js
const row5 = 5;

for(let i = 1; i <= row5; i++) {
    let str = ''

    for(let j = 1; j <= row5; j++) {
        if(i === 1 || i === row5 || j === 1 || j === row5) {
        str = str + '*'
    } else {
        str = str + ' '
    }
}
    console.log(str);
}
```

# 6. Print Hollow Pyramid Pattern

```js
const row6 = 10;
for(let i = 1; i <= 2*row6 - 1; i+=2) {
    let str = ''
    const currentRow = (i + 1)/2

    for(let j = 1; j <= row6 + currentRow -1; j++) {
       if(j <= row6 - currentRow || j > row6 - currentRow + 1 && j < row6 + currentRow -1 && i !== 2*row6 -1) {
        str += ' '
       } else {
            str += '*'
       }
        
    }
    console.log(str);
}
```

# 7. Print Alternating Binary Triangle

```js
const row7 = 10;

for(let i = 1; i <= row7; i++) {
    let str = ''

    for(let j = 1; j <= i; j++) {
        str = str + (i % 2 === 1 ? j % 2 : (j + 1) % 2)
    }
    console.log(str);
}
```
