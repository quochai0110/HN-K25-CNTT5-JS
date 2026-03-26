/* 
    Local storage : Dịch vụ lưu trữ dữ liệu trên trình duyệt
    Dung lượng: 
        local storage, session storage: tầm 5-10 MB : 1MB= ? 1024KB
        1 ảnh tầm 100kb

        localstorage: lưu dữ liệu mãi mãi, tức là khi các em đóng trình duyệt,
        tắt máy... thì dữ liệu không bị mất
        session storage: phiên làm việc, nếu đóng trình duyệt, tắt máy thì dữ liệu
        sẽ bị mất. 

        CÁCH LƯU DỮ LIỆU
        THAO TÁC LÀM VIỆC ( LẤY VỀ, CẬP NHẬT, XÓA)

        1. THAO TÁC LƯU DỮ LIỆU
        localStorage.setItem("tên giá trị cần lưu",giá trị cần lưu)

        KHI LƯU DỮ LIỆU DẠNG OBJECT VÀ ARRAY THÌ CÁC EM PHẢI CHUYỂN SANG ĐỊNH DẠNG
        JSON.
        CÁCH CHUYỂN SANG ĐỊNH DẠNG JSON: JSON.stringify(giá trị)
        2. LẤY DỮ LIỆU
        localStorage.getItem("tên key");
        KHI LẤY DỮ LIỆU DẠNG ARRAY, OBJECT THÌ PHẢI CHUYỂN SANG ĐỊNH DẠNG BAN ĐẦU
        JSON.parse(GIÁ TRỊ LẤY VỀ);
        3. XÓA DỮ LIỆU ( XÓA THEO TÊN KEY);

        XÓA 1 HÀNG:  localStorage.removeItem("TÊN_KEY")
        XÓA HẾT   : localStorage.clear();


*/
// let fullName=" Lê Minh Thu";
// localStorage.setItem("fullName",fullName);
// let students = ["hoa", "thu", "vân"];
// localStorage.setItem("students",JSON.stringify(students));
let age = 18;
localStorage.setItem("age", typeof(localStorage.getItem("age")));
console.log("giá trị tuổi", localStorage.getItem("age"));

localStorage.removeItem("age");
localStorage.clear();
// console.log(localStorage.getItem("fullname"));

let students = localStorage.getItem("students");
// console.log("students",students);

let products = [
  {
    id: 1,
    name: "mì tôm",
    price: 5000,
  },
  {
    id: 2,
    name: "bim bim",
    price: 15.000,
  },
];
// localStorage.setItem("products", JSON.stringify(products));

console.log("products", JSON.parse(localStorage.getItem("products")));

