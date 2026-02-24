/* 

Các phương thức làm việc với mảng giúp xử lý các nghiệp vụ nhanh hơn.
    1. indexOf(): kiểm tra xem phần tử có tồn tại trong mảng hay không?
        + Nếu có trả về index
        + Nếu không có trả về -1
    2. includes(): kiểm tra phần tử có tồn tại trong mảng hay không
        + Trả về true || flase
    3. reverse() : đảo ngược các phần tử trong mảng
    4. join()    : nối các phần tử trong mảng thành string
    5. split()   : chuyển string sang mảng
    6. slice(start, end)   : cắt, sao chép
    7. concat()  : nối, gộp mảng

*/
let students = ["Thu", "Hoa", "Hồng", "Lan"];
students.reverse();
console.log("students", students);

let result = students.indexOf("Lan");
// console.log("result: ", result);

if (result != -1) {
  students.splice(result, 1);
} else {
  console.log("sinh viên không tồn tại!");
}

/* 
    nhập tên sinh viên bất kì, kiểm tra sinh viên có tồn tại
    trong mảng students hay không?

*/
// let studentName= prompt("nhập tên SV");
let flag = 0;
for (let i = 0; i < students.length; i++) {
  if (students[i] == "Hoa") {
    flag = 1;
    break;
  }
}
if (flag) {
  // console.log("có tồn tại sinh viên");
} else {
  // console.log("không có");
}

let courses = ["HTML", "CSS", "JS", "PYTHON", "JAVA"]; // HTML_CSS_JS
let slice_course = courses.slice(0, 3);
console.log("slice_course", slice_course);

console.log(courses);
let fullName = "lê_minh thu";
console.log(fullName.split("_"));

let scores = [7, 8, 4, 5, 6];
for (let i = 0; i < scores.length-1; i++) {
   for (let j = 0; j < scores.length; j++) {
   
        if(scores[j]>scores[j+1]){
            let temp = scores[j];
            scores[j]= scores[j+1];
            scores[j+1]= temp;
        }
}
    
}
console.log(scores);


// tính điểm trung bình của lớp.
// tìm điểm lớn nhất 
