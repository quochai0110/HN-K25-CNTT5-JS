/* 

1. từ khóa khai báo biến : var, const, let
2. toán tử : operator
    + toán tử số học : +,-, *, /, %, **
    + toán tử logic  : &&, ||
    + toán tử gán    : =
    + toán tử so sánh: >,<, >=, ==, ===, !=, !==...
    + toán tử ba ngôi: ? : 
    + toán tử tăng giảm : a++, ++a
3. câu điều kiện : condition
    if_else
    if_else : lồng
    if_else : bậc thang
    switch-case: 
4. vòng lặp : loop
    + for, for lồng 
    + while
    + do while
5. mảng : array
    let, var, const TÊN MẢNG =[ ];
    CRUD : với mảng
    5.1 C: CREATE : thêm
        + push()  : thêm vào cuối
        + unshift(): thêm vào đầu mảng
        + splice (index, count, update): thêm vào vị trí bất kì
    5.2 R: Read  : đọc, hiển thị
        for, for_in, for_of
    5.3 U: Update (): cập nhật
        splice()
        cập nhật theo vị trí
        arr[index]= giá trị mới
    5.4 D: Delete(): xóa
        pop(): xóa cuối
        shift(): xóa đầu
        splice(): xóa vị trí bất kì
6. các method làm việc với mảng
    + reverce() : đảo ngược phần tử của mảng
    + indexOf() : tìm xem phần tử có tồn tại trong mảng hay không==> index|| -1
    + includes(): tìm kiểm phần tử có tồn tại ==> true|| flase
    + slice()   : cắt và sao chép các phần tử trong mảng
    + trim()    : xóa khoảng trắng 2 đầu
    + split()   : chuyển string sang mảng
    + join()    : chuyển mảng sang string
    + concat()  : gộp các mảng
    + sort()    : sắp xếp 
    + replace() : thay thế phần tử....
 7. function 
      1. declaration
      2. expression 
      3. arrow function
 8. các phương thức làm việc với mảng
     map, forEach, filter, reduce, some, every, find, findIndex
*/
/* 
    KHI LÀM VIỆC VỚI CÁC METHOD
    1. ĐẦU VÀO NHẬN LÀ GÌ?
    2. KẾT QUẢ TRẢ VỀ LÀ GÌ? 

*/
/*
    filter :
        ĐẦU VÀO : HÀM
        ĐẦU RA  : 1 MẢNG
*/

let numbers = [5, 7, 23, 11, 5];
// let result = [];

for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] > 10) {
    // result.push(numbers[i]);
  }
}

// console.log("result", result);

let students = [
  ["Thuy", 5],
  ["Chi", 6],
  ["Văn", 3],
];

let score = students.filter((value)=>{
    return value[1]>=5
})
console.log("score",score);

for (let i = 0; i < students.length; i++) {
  if (students[i][1] >= 5) {
    // console.log(`sinh viên: ${students[i][0]}`);
  }
}

let arr = [5, 7, 88, 4, 55];

// let result= arr.filter(function test(value, index, arr){
//         return value>50;
    
// })

let result= arr.filter((value, index, arr)=>{
    return value>50;
})

