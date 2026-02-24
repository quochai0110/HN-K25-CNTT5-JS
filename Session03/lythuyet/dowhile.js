/* 
1. dùng khi nào :
+ muốn task vụ chạy ít nhất 1 lần
+ thường dùng trong bài toán chọn menu
2. cú pháp
do{
}while(điều kiện)
3. luồng hoạt động
_ CHẠY LẦN DO ĐẦU TIÊN SAU ĐÓ KIỂM TRA ĐIỀU KIỆN
+ NẾU ĐIỀU KIỆN ĐÚNG ==> CHẠY TIẾP DO
+ NẾU ĐIỀU KIỆN SAI  ==> DỪNG CHƯƠNG TRÌNH
                
*/
/* 
    Dùng dowhile tạo menu chức năng
    người dùng nhấn phím 1: chọn chức năng 1
                         2: chọn chức năng 2
                         3: thoát chương trình
                         khác: lựa chọn không hợp lệ
*/
let choose;
do {
  choose = +prompt("mời nhập lựa chọn");
  switch (choose) {
    case 1:
      console.log("chọn chức năng 1");
      break;
    case 2:
      console.log("chọn chức năng 2");
      break;
    case 3:
      console.log("thoát chương trình!");
      break;
    default:
      console.log("lựa chọn không hợp lệ ");
      break;
  }
} while (choose != 3);
