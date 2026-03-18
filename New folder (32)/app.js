const products = [
    {id : 1, name: "Nguyễn Văn An", phone: "09011234567", email: "nguyenvanan@email.com", }, 
     {id : 2, name: "Trần Thị Bình", phone: "0912345678", email: "tranthibinh@email.com", }, 
      {id : 3, name: "Lê Văn Cường", phone: "0923456789", email: "levancuong@email.com", }, 
       {id : 4, name: "Phạm Thị Dung", phone: "093456789", email: "phamthidung@email.com", }, 
        {id : 5, name: "Hoàng Văn Em", phone: "0945678901", email: "nguyenvanan@email.com", }
]


let init = () => {
    renderProducts(products); 
}


let nextId = 6; 
let tbodyProducts = document.getElementById("contact-tbody"); 
const renderProducts = () => {
    let render = ""; 
    products.forEach((product) => { 
        render += `
         <tr>
                <td>${product.id}</td>
                <td>${product.name}</td>
                <td>${product.phone}</td>
                <td>${product.email}</td>
                <td>
                  <div class="action-buttons">
                    <button class="btn-edit" onclick="editProduct(${product.id})">
                    Sửa
                    </button>
                    <button class="btn-delete" onclcik="deleteProduct(${product.id})" >
                    Xóa
                    </button>
                  </div>
                </td>
              </tr>
        `
    }); 
    tbodyProducts.innerHTML = render;  
}
renderProducts();  


let deleteProduct = (id) => {
    let findId = products.find(product => product.id === id);
    console.log(findId);

    if (!findId);

    let confirmDelete = confirm("bạn có muốn xóa không");
    if (confirmDelete) {
        products = products.filter(product => product.id !== findId.id);
        console.log("before", products);

        renderProducts(products);

    } else {
        return;
    }
}
init() ; 


