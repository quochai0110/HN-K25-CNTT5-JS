/* 

findIndex : trả về vị trí

1. ĐẦU VÀO : HÀM
2. ĐẦU RA  : 
    + nếu  tồn tại : trả về vị trí
    + nếu không tồn tại: trả về -1
*/
let students = [
  ["chi", "bcdn11", "cntt5", 2005],
  ["hoa", "bcdn14", "cntt5", 2006],
  ["hong", "bcdn15", "cntt5", 2007],
  ["ngoc", "bcdn17", "cntt5", 2009],
];
//  cho người dùng nhập mã sinh viên sau đó cập nhật năm sinh
let maSV=  "bcdn151";
let result=  students.findIndex((value)=>{
    return value[1]==maSV;
})
console.log("result",result);

