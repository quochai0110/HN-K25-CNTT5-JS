/* 
    Toán tử
    1. Toán tử số học :
        + - * /
        % ( chia lấy dư)
        ** (số mũ)
    2. Toán tử so sánh
       >, >=, <, <=, ==, ===, !=, !==
       == : so sánh tương đối : chỉ kiểm tra giá trị
       ===: so sánh tuyệt đối : so sánh cả giá trị và kiểu dữ liệu
       != : so sánh khác giá trị
       !==: so sánh khác giá trị và kiểu dữ liệu
    3. Toán tử logic
      || : trái sang phải gặp truthy thì lấy còn không gặp thì lấy giá trị cuối cùng!
      && : trái sang phải gặp falsy thì lấy còn không gặp thì lấy giá trị cuối cùng!
        HAI KHÁI NIỆM
        TRUTHY: không phải là falsy
        FALSY: 0, "", false, NaN, undefined, null

    4. Toán tử 3 ngôi viết tắt của if-else
     condition ? nếu đúng : sai 
    5. Toán tử tăng giảm
      ++i : tiền tố  : tăng trước
      i++ : hậu tố   : tăng sau 

*/
// console.log(5 > 31 ? "đúng" : "sai");
// if (5 > 3) {
//   console.log("đúng");
// } else {
//   console.log("sai");
// }
// let a = 5;
// console.log(a++);
// console.log(a);

let a = 5;
let result = ++a + a++ + ++a - a-- - a;
console.log(result);
let sum=5;
sum+=6; 
sum= sum+6
sum*=9; 
// 6 + 6 + 8- 8 -7
//  4;  7; 6; 5
