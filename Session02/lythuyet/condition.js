/* 
    CÂU ĐIỀU KIỆN
    1. IF-ELSE
    2. IF_ELSE IF BẬC THANG
    3. IF_ELSE LỒNG 

    SWITCH_CASE

*/
let age = 19;
/* chỉ cần giá trị biểu thức là TRUTHY */
if (0) {
  console.log("đủ tuổi xem phim");
} else {
  console.log("chưa đủ tuổi");
}
let day = +prompt("mời nhập ngày trong tuần");
if (day == 2) {
  console.log("ngày thứ 2");
} else if (day == 3) {
  console.log("ngày thứ 3");
} else if (day == 4) {
  console.log("ngày thứ 4");
}
let number = 17;
if (number > 5) {
  if (number % 4 == 0) {
    if (number % 8 == 0) {
    }
  } else {
    console.log("111");
  }
} else {
}
let month = +prompt("mời nhập tháng trong năm"); // string
switch (month) {
  case 2 /* === */:
    console.log("tháng 2 có 28||29 ngày");

  case 3:
    console.log("tháng 3 có 31 ngày");
    break;
  case 4:
    console.log("tháng 4 có 30 ngày");
    break;

  default:
    console.log("tháng không tồn tại trong năm");
    break;
}
let a = 5;
let b = 6;
switch (a > b) {
  case true:
    break;
  case false:
    break;

  default:
    break;
}
