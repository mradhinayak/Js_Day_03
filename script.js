// Solution 1
// const row = 10;
// for(let i = 1; i <= row; i++) {
//     let str = ''
//     for(let j = 1; j <= i; j++) {
//         str = str + '*'
//     }
//     console.log(str);
// }

// Solution 2
// const row2 = 10;
// for(let i = row2; i >= 1; i--) {
//     let str = ''
//     for(let j = i; j >= 1; j--) {
//         str = str + '*'
//     }
//     console.log(str);
// }

// Solution 3
// const row3 = 10;
// for(let i = 1; i <= 2*row3 - 1; i+=2) {
//     let str = ''
//     const currentRow = (i + 1)/2

//     for(let j = 1; j <= row3 + currentRow -1; j++) {
//        if(j <= row3 - currentRow) {
//         str += ' '
//        } else {
//             str += '*'
//        }
        
//     }
//     console.log(str);
// }

// Solution 4
// const row4 = 10;
// for(let i = 2*row4 - 1; i >= 1; i-=2) {
//     let str = ''
//     const currentRow = (i + 1)/2

//     for(let j = 1; j <= row4 + currentRow -1; j++) {
//        if(j <= row4 - currentRow) {
//         str += ' '
//        } else {
//             str += '*'
//        }
        
//     }
//     console.log(str);
// }

// Solution 5
// const row5 = 5;

// for(let i = 1; i <= row5; i++) {
//     let str = ''

//     for(let j = 1; j <= row5; j++) {
//         if(i === 1 || i === row5 || j === 1 || j === row5) {
//         str = str + '*'
//     } else {
//         str = str + ' '
//     }
// }
//     console.log(str);
// }

// Solution 6
// const row6 = 10;
// for(let i = 1; i <= 2*row6 - 1; i+=2) {
//     let str = ''
//     const currentRow = (i + 1)/2

//     for(let j = 1; j <= row6 + currentRow -1; j++) {
//        if(j <= row6 - currentRow || j > row6 - currentRow + 1 && j < row6 + currentRow -1 && i !== 2*row6 -1) {
//         str += ' '
//        } else {
//             str += '*'
//        }
        
//     }
//     console.log(str);
// }

// Solution 7
const row7 = 10;

for(let i = 1; i <= row7; i++) {
    let str = ''

    for(let j = 1; j <= i; j++) {
        str = str + (i % 2 === 1 ? j % 2 : (j + 1) % 2)
    }
    console.log(str);
}