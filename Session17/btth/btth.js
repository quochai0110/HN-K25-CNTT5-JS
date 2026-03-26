/* 

ĐANG CÓ DANH SÁCH SẢN PHẨM : RENDER THEO HTML
1. TẠO MẢNG CHỨA DANH SÁCH SẢN PHẨM
*/
let products= JSON.parse(localStorage.getItem("products")) || [];
// tạo hàm hiển thị danh sách sản phẩm
function renderProducts() {
  let str = "";
  let sum = 0;

  for (let i = 0; i < products.length; i++) {
    str += `
              <div class="product-card">
                    <img src="/img/banhchung.webp" alt="">
                    <h3>${products[i].name}</h3>
                    <p class="price">${products[i].price}đ</p>
                    <button class="btn-add" >Thêm vào giỏ</button>
                </div>
        
       `;
  }
  document.getElementById("product-list").innerHTML= str;
}
renderProducts();
