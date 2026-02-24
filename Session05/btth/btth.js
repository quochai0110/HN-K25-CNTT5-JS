let choose;
let books = ["nha gia kim", "dac nhan tam", "tuan lam viec 4 gio"];
do {
  choose = +prompt(`
        THƯ VIỆN KHOA HỌC
        1. Xem danh sách
        2. Nhập sách mới
        3. Mượn sách
        4. Sửa tên sách
        5. Sắp xếp sách theo tên
        0. Thoát
        
        `);
  switch (choose) {
    case 0:
      console.log("thoát chương trình");
      break;
    case 1:
      //   console.log("xem danh sách");
      for (let i = 0; i < books.length; i++) {
        console.log(` sách thứ ${i + 1} có tên là: ${books[i]}`);
      }
      break;
    case 2:
      console.log("Thêm sách");
      // Nhập tên sách, kiểm tra xem sách đã tồn tại hay chưa
      // Nếu chưa tồn tại thì thêm vào đầu, còn tồn tại rồi báo sách đã tồn tại
      let newBook = prompt("nhập tên sách mới");
      if (books.includes(newBook)) {
        console.log("sách đã tồn tại");
      } else {
        books.unshift(newBook);
        alert("thêm sách thành công!");
      }
      break;
    case 3:
      //   console.log("Mượn sách");
      let bookName = prompt("nhập tên sách muốn mượn");
      let check_index = books.indexOf(bookName);
      if (check_index == -1) {
        console.log("sách không tồn tại");
      } else {
        console.log(`Đã cho mượn sách ${books[check_index]}`);
        books.splice(check_index, 1);
      }
      break;
    case 4:
      //   console.log("Sửa sách");
      let updateBook = prompt("mời nhập tên sách cần sửa");
      let index = books.indexOf(updateBook);
      if (index == -1) {
        console.log(` Sách ${books[index]} không tồn tại!`);
      } else {
        let newBook = prompt("nhập tên sách mới");
        books[index] = newBook;
      }

      break;
    case 5:
      console.log("Sắp xếp");
      break;
    default:
      console.log("lựa chọn không hợp lệ!");
  }
} while (choose != 0);

/*  vu hong van 
    Vu Hong Van
*/
let students = ["hoa", "an", "bình", "vân", "long"];
let numbers = [1, 11, 7, 9, 21, 15]; // 1 11 15 21

// console.log(students.sort());
console.log(numbers.sort());
