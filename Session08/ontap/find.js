/* 
    FIND: tìm kiếm phần tử
    1. ĐẦU VÀO : 1 hàm
    2. ĐẦU RA  :
        + nếu tìm thấy trả về phần tử
        + nếu không thấy thì trả về undefined

*/
let students = [
  ["chi", "bcdn11", "cntt5"],
  ["hoa", "bcdn14", "cntt5"],
  ["hong", "bcdn15", "cntt5"],
  ["ngoc", "bcdn17", "cntt5"],
];
let maSV= "bcdn141";
let result= students.find((value)=>{
        return value[1]==maSV;
})


