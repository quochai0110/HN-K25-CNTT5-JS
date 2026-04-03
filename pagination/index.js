let products = [
  {
    id: 1,
    name: "iphone5",
  },
  {
    id: 2,
    name: "iphone6",
  },
  {
    id: 3,
    name: "iphone7",
  },
  {
    id: 4,
    name: "iphone8",
  },
  {
    id: 5,
    name: "iphone9",
  },
];
/* 

PHÂN TRANG
1. số lượng phần tử trên 1 trang: pageSize:
2. tổng số trang:  totalPage
3. trang hiện tại: currentPage

*/
let pageSize = 2;
let totalPage = Math.ceil(products.length / pageSize);
let currentPage = 1;
let start;
let end;
// Hàm hiển thị danh sách sản phẩm
function choosePage(index) {
    console.log("index", index);
    
  currentPage = index;
  start = (currentPage - 1) * pageSize; // 0 2
  end = start + pageSize; // 2 4
  renderProduct();
}
choosePage(1);
function renderProduct() {
  let str = "";
  for (let i = 0; i < products.length; i++) {
    if (i >= start && i < end) {
      str += ` <li> ${products[i].name}</li>`;
    }
  }
  document.getElementsByClassName("product")[0].innerHTML = str;
}
// viết hàm hiển thị số lượng trang
renderProduct();
function renderTotalPage() {
  let str = "";
  for (let i = 0; i < totalPage; i++) {
    str += ` <li onclick= choosePage(${i + 1})>${i + 1}</li>`;
  }
  document.getElementsByClassName("pages")[0].innerHTML = str;
}
renderTotalPage();

// tạo hàm khi click vào trang hiện tại
