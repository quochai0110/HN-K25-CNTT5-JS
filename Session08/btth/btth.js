const squad = [
  ["Nguyen Van A", 10, "FW"],

  ["Tran Van B", 5, "MF"],

  ["Le Van C", 2, "DF"],

  ["Pham Van D", 12, "FW"],

  ["Hoang Van E", 0, "GK"],

  ["Dang Van F", 7, "MF"],
];

let choose;
do {
  choose = +prompt(` nhập lựa chọn:
        1: Xem danh sách
        2: Tìm kiếm
        3: Lọc vị trí
        4: Tổng bàn thắng
        5: Kiểm tra hiệu suất
        0: thoát chương trình`);
  switch (choose) {
    case 0:
      console.log("thoát chương trình");
      break;
    case 1:
      show();
      break;
    case 2:
      console.log("tìm kiếm cầu thủ");
        if(searchForPlayer()){
            console.log(` cầu thủ tìm thấy!:`);
            
        }else{
            console.log("không tìm thấy!");
            
        }
      break;
    default:
      console.log("lựa chọn không hợp lệ!");
  }
} while (choose != 0);

// hàm hiển thị danh sách cầu thủ
function show() {
  squad.forEach((value, index) => {
    console.log(` tên cầu thủ: ${value[0]}  vị trí : ${value[2]} bàn thắng:
            ${value[1]} `);
  });
}
// hàm tìm kiếm cầu thủ
 
function searchForPlayer(){
    let name= prompt("nhập tên cầu thủ");
    let result= squad.find((value)=>{
        return value[0].toLowerCase() == name .toLowerCase();
    })
    return result
}
