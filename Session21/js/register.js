/* 

 QUẢN LÝ TÀI KHOẢN NGƯỜI DÙNG
 1. DANH SÁCH NGƯỜI DÙNG ==> MẢNG
 2. CHI TIẾT 1 NGƯỜI DÙNG==> OBJECT
    + 1 NGƯỜI DÙNG CÓ NHỮNG THÔNG TIN GÌ?
    - ID:
    - NAME:
    - EMAIL:
    - PASSWORD
    - CONFIRM_PASSWORD

*/
// TẠO HÀM ĐĂNG KÝ TÀI KHOẢN
function register(e) {
  e.preventDefault();
  let username = document.getElementById("username").value.trim();
  if (username.length == 0) {
    showErrorName("block", "tên không được để trống!");
    return;
  }
  if (username.length < 3) {
    showErrorName("block", "tên phải nhiều hơn 2 ký tự!");
    return;
  }
  showErrorName("none", "");
  let email = document.getElementById("email").value.trim();
  // kiểm tra email phải đúng định dạng.
  if (!validateEmail(email)) {
    document.getElementsByClassName("error-email")[0].style.display = "block";
    return;
  } else {
    document.getElementsByClassName("error-email")[0].style.display = "none";
  }
}

// Hàm tái sử dụng bug hiển thị khi nhập tên
function showErrorName(display, value) {
  document.getElementsByClassName("error-name")[0].style.display = display;
  document.getElementsByClassName("error-name")[0].innerHTML = value;
}
// hàm kiểm tra định dạng email
function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; /* REGEX */
  return re.test(String(email).toLowerCase());
}
