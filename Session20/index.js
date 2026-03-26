/* 
Quản lý danh mục
1. dùng mảng lưu tất cả danh mục
2. DÙNG CÁI GÌ ĐỂ MÔ TẢ 1 DANH MỤC: OBJECT 
    + 1 DANH MỤC CÓ THÔNG TIN: TÊN DANH MỤC VÀ ID DANH MỤC

*/
let categories = JSON.parse(localStorage.getItem("categories")) || [];
// if(categories==null){
//     categories=[];
// }
// TẠO HÀM THÊM DANH MỤC
function addCategory() {
  let categoryName = document.getElementById("categoryName").value.trim();
  let id;
  //   let categoryId = document.getElementById("categoryId").value;
  for (let i = 0; i < categories.length; i++) {
    if (categories[i].name == categoryName) {
      console.log("name đã tồn tại!");
      document.getElementsByClassName("error-name")[0].style.display = "block";
      return;
    }
  }
  if (categories.length == 0) {
    id = 1;
  } else {
    id = categories[categories.length - 1].id + 1;
  }
  /* 
  
    Nếu trong mảng danh mục chưa có sản phẩm thì id=1;
    Nếu có rồi thì id= lấy id phần tử cuối cùng +1
  */
  let obj = {
    id: id,
    name: categoryName,
  };
  categories.push(obj);
  localStorage.setItem("categories", JSON.stringify(categories));
  renderCategories(categories);

  // tên danh mục không được trùng!

  // đợi duyệt hết, thêm sau
}

// TẠO HÀM HIỂN THỊ DANH MỤC
function renderCategories(list_categoty) {
  let str = "";
  for (let i = 0; i < list_categoty.length; i++) {
    str += ` <tr>
             <td>${i + 1}</td>
             <td>${list_categoty[i].name}</td>
             <td> 
                <button> sửa</button>
                <button onclick="deleteCategory(${list_categoty[i].id})">xóa</button>
            </td>
        </tr>
        `;
  }
  document.getElementById("list").innerHTML = str;
}
renderCategories(categories);

// tạo hàm tìm kiếm

function searchByName() {
  console.log("111");
  /* 
  B1: lấy giá trị người dùng nhập
  
  B2: đi lọc lấy kết quả
  */
  let keyword = document.getElementById("search").value;
  console.log("giá trị người dùng nhập", keyword);
  let result = [];
  for (let i = 0; i < categories.length; i++) {
    if (categories[i].name.includes(keyword.toLowerCase())) {
      result.push(categories[i]);
    }
  }
  renderCategories(result);
  //  console.log("result",result);
}

// tạo hàm tìm kiếm khi nhập
function search() {
  let keyword = document.getElementById("search").value;
  console.log("giá trị người dùng nhập", keyword);
  let result = [];
  for (let i = 0; i < categories.length; i++) {
    if (categories[i].name.includes(keyword.toLowerCase())) {
      result.push(categories[i]);
    }
  }
  renderCategories(result);
}
// tạo hàm xóa danh mục
function deleteCategory(id) {
  // for (let i = 0; i < categories.length; i++) {
  //     if(categories[i].id==id){
  //       categories.splice(i,1);
  //       renderCategories(categories);
  //       localStorage.setItem("categories", JSON.stringify(categories));
  //       break;
  //     }
  // }
  let result = categories.filter((item) => item.id != id);
  categories=[...result];
  renderCategories(result);
  localStorage.setItem("categories", JSON.stringify(result));
}
