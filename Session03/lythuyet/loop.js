/* 
đoạn code logic được lặp đi lặp lại và tuôn theo 1 quy luật chung!

trong js có 3 vòng lặp chính:

1. for
    _ biết trước số lần lặp
    _ for(giá trị khởi tạo; điều kiện; bước nhảy){
    }
    _ luồng hoạt động 

    FOR LỒNG

2. while
    
3. do_while

I- khi nào dùng
II- cú pháp
III- luồng hoạt động

*/
// let i;
// for ( i = 1; i <= 10; i +=3) { // i=10 <=10
//  // thân for
//  console.log("i", i); // 1  4  7

// }
// // console.log(i); // hoàng 7 NaN

for (let i = 1; i <= 10; i++) {
  document.write(`bang cửu chương ${i} là : <br>`);
  for (let j = 1; j <= 10; j++) {
    document.write(`${i} x ${j} = ${i * j}`);
    document.write("<br>");
  }
}
/* 
    i=1:  
        j =1;
        j =2;
        j =3;
    i=2:
        j=1;
        j=2;
        j=3;

    i=3;


*/
let number = 5;
for (let i = 1; i <= 10; i++) {
  console.log(` ${number} x ${i}= ${number * i}`);
}
