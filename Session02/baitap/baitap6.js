let nameBook = prompt("Nhập tên sách:");
let name = prompt("Nhập tên người mượn sách:");
let bookStatus = prompt("Tình trạng sách (có sẵn, đã mượn, không có sẵn): ")
  .trim()
  .toLowerCase();
let numberOfDayBorrowed = +prompt("Số ngày mượn sách là:");

let card_library = prompt("Bạn có thẻ thư viện không?(có hay không)");

if (bookStatus === "có sẵn" && card_library) {
  console.log("Chúc mừng, bạn có thể mượn sách này");
} else if (bookStatus === "đã mượn" && numberOfDayBorrowed < 30) {
  if (coTheThuVien === "có") {
    console.log("Sách đang được mượn, vui lòng đợi đến khi trả lại");
  } else if (coTheThuVien === "không") {
    console.log("Bạn không thể mượn sách nếu không có thẻ thư viện");
  }
} else if (bookStatus === "không có sẵn") {
  console.log(
    "Sách này hiện tại không có sẵn trong thư viện, bạn có thể đăng ký mượn sau",
  );
} else {
  console.log("Thông tin không hợp lệ, vui lòng nhập lại");
}
