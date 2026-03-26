/* 
DOM: DOCUMENT OBJECT MODEL : MÔ HÌNH TÀI LIỆU DẠNG ĐỐI TƯỢNG
AI TẠO RA DOM? ==> khi trang web được tải lên thì trình duyệt sẽ tạo ra mô hình cây dom
Dựa vào mô hình DOM này chúng ta có thể làm?
    + thay đổi nội dung trang web
    + thay đổi các phần tử, thuộc tính, ... của các thẻ HTML
    + tương tác các sự kiện trong phần tử HTML
CÁC THÀNH PHẦN TRONG DOM
1. ELEMENT (đối tượng )
    Các cách để lấy element.
    1. lấy theo id : document.getElementById(); ==> trả về duy nhất 1 đối tượng
    2. lấy theo class: document.getElementsByClassName ==> trả về HTML collection gần giống mảng
    3. lấy theo tên thẻ: document.getElementsByTagName 
        ==> kết quả trả về HTML collection dạng mảng
2. ATRIBUTE (THUỘC TÍNH)
    Tương tác như tương tác với thuộc tính của đối tượng
3. TEXT : Nội dung
    innerHTML
    innerText
    textContent

*/

function changeColor() {
  document.getElementById("heading").style.color = "red";
}
let h1_element = {
  style: {
    color: "red",
    backgroundColor: "green",
  },
};
// tên class là từ khóa đặc biệt
class Student {}
let numbers = [5, 6];
console.log(numbers[1]);

console.log(
  "getElementsByClassName",
  document.getElementsByClassName("title")[0],
);
console.log("getElementsByTagName", document.getElementsByTagName("a"));
function increaseSize() {
  // lấy element
  document.getElementById("content").className = "content_p";
  // thêm thuộc tính cho đối tượng
   document.getElementById("content").innerHTML= " học lập trình DOM-EVENT!"
}
let user = {};
user.name = "minh thu";

function addCourse() {
    document.getElementById("list").innerHTML=
    `
        <li>C++</li>
        <li>C</li>
        <li>JS</li>
    `
    
}
