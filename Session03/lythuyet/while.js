/* 
    Vòng lặp while
    1. Khi nào dùng? không biết trước số lần lặp
    2. Cú pháp : while(condition){

    }
    3. Luồng hoạt động : khi điều kiện đúng thì chạy , điều kiện sai dừng

*/
let password; // 12345
let count = 0;
password = prompt("nhập password");
while (password != "12345") {
  password = prompt("nhập lại password");
  count++;
  if (count == 2) {
     break;
  }
}
if(password=="12345"){
    console.log("chào admin");  
}else{
    console.log("quá số lần");
    
}
// while (true) {
//   password = prompt("mời nhập password");
//   if (password != "12345") {
//     console.log("nhập sai");
//     count++;
//     continue;

//   }else if(count==3){

//   }
// }


// đúng thì hiển thị chào admin còn sai thì bạn nhập quá số lần rồi
