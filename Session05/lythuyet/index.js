/* 
 1. Array (mảng): là 1 kiểu dữ liệu có thể lưu nhiều giá trị khác.
 2. Cú pháp khai báo mảng:
  TÊN TỪ KHÓA + TÊN MẢNG = [];
 TÊN TỪ KHÓA:  (let, const, var)
 TÊN MẢNG   : đặt tên theo tên tiếng anh, theo quy tắc camel_case
 3. THAO TÁC VỚI MẢNG dùng các PHƯƠNG THỨC (method)
    CRUD với mảng:
    C(CREATE: TẠO_ THÊM PHẦN TỬ)
        + push(): thêm phần tử vào cuối mảng
        + unshift(): thêm vào đầu mảng
        + splice(index, deleteCount,item);
    R(READ: ĐỌC, HIỂN THỊ)
        + dùng vòng lặp for
    U(UPDATE: CẬP NHẬT PHẦN TỬ)
         cập nhập theo chỉ số index
       + splice(index, deleteCount,item);
    D(DELETE_ XÓA);
        + pop(): xóa phần tử ở cuối mảng
        + shift(): xóa phần tử đầu mảng
        + splice(): xóa phần tử ở vị trí bất kì

 


*/
// khai báo mảng danh sách sinh viên
let students = [];
students.push("Minh");
students.push("Quang"); // [Minh, Quang] // [Minh, Văn, Quang]
students.splice(1, 0, "Văn");
students[1] = "Mạnh";
students.splice(1, 1, "Ngọc");
console.log("students", students);

let courses = ["HTML", "CSS", "C++", "C", "JS"];
// ["HTML", "CSS", "C++","Python", "C", "JS"];
courses.splice(3, 0, "Python");
courses.splice(3, 1, "java");
courses.splice(2,1);
console.log("courses", courses);

for (let i = 0; i < courses.length; i++) {
  console.log(` khóa học thứ ${i + 1}: ${courses[i]}`);
}
let numbers = [5, 15, 25];
console.log(" phần tử", numbers[2]);
