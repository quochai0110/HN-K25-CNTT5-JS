/*
  Biến là gì? dùng để lưu trữ dữ liệu 

  3 cách khai báo biến
    js 1995
  1. var
    + có thể khai báo lại 
    + có thể gán lại giá trị
    + phạm vi truy cập function
    + có hoisting truy cập được
    ĐƯA PHẦN KHAI KHÁO LÊN ĐẦU 
  2. let sinh ra ở bản ES6 (2015)
    + không thể khai báo lại
    + có thể gán lại giá trị
    + phạm vi block scope {}
    + có hoisting nhưng không truy cập được
  3. const sinh ra ở bản ES6 (2015) : thường dùng khai báo hằng số 
    + không thể khai báo lại
    + không thể gán lại giá trị
    + phạm vi block scope {}
    + có hoisting nhưng không truy cập được

  Quy tắc đặt tên biến: 
    + không bắt đầu bằng số, ký tự đặc biệt trừ (_,$)
    + tránh trùng từ khóa đặt biệt ( let, const, var, class, function...)
    + theo quy tắc con lạc đà (camel_case)
    + phân biệt hoa thường

  
*/
var b; 
var fullName = "Lê Minh Thu";
var fullName = " Vũ Hồng Vân";
fullName = " Lê Minh Huyền";
{
    let a=8;
    a = 5;
    {
        {
            a=100;  
        }
    }
}
console.log("giá trị b",b);
 b=5;


