let products = JSON.parse(localStorage.getItem("products")) || [
    { name: 'Mouse logitech G203' , code: 'PRD001', category: 'Perifericos', quantity: 25 },
    { name: 'Teclado Mecânico' , code: 'PRD002' , category: 'Perifericos' , quantity: 3 },
    { name: 'Monitor 24 Polegadas' , code: 'PRD003' , category: 'Monitores' , quantity: 12 }
];

function saveProducts() {
    localStorage.setItem("products", JSON.stringify(products));
}

const modalTitle = document.getElementById('modal-title');

const submitProductButton = document.getElementById('submit-product-button');

const addProductButton = document.getElementById('add-product-button');

const productsTableBody = document.getElementById('products-table-body');

const productForm = document.getElementById('product-form');

let currentEditingProductCode = null;

const productName = document.getElementById('product-name');
const productCode = document.getElementById('product-code');
const productCategory = document.getElementById('product-category');
const productQuantity = document.getElementById('product-quantity');

function renderProducts() {
    productsTableBody.innerHTML = "";

    products.sort(function(a, b) {
        return a.code.localeCompare(b.code, "pt-br", {
            numeric: true
        });

    });

    products.forEach(function(product) {

        let status = '';

        if (product.quantity < 5) {
            status = 'Estoque Baixo';
        } else {
             status = 'Disponível';
        }


        const row = document.createElement("tr");

        row.innerHTML = `
         <td>${product.name}</td>
         <td>${product.code}</td>
         <td>${product.category}</td>
         <td>${product.quantity}</td>
         <td>${status}</td>
         <td>

          <button class="delete-button" data-code="${product.code}">
            Excluir
          </button>

          <button class="edit-button" data-code="${product.code}">
            Editar
          </button>

         </td>
        `;

        const deleteButton = row.querySelector(".delete-button");

        deleteButton.addEventListener("click", function() {

            const confirmation = confirm(
               `Tem certeza que deseja excluir o produto "${product.name}"?`
            );

             if (!confirmation) {
                 return;
             }

            const productIndex = products.findIndex(function(item){
                return item.code ===product.code;
            });

            if (productIndex !== -1) {
                products.splice(productIndex, 1);
                saveProducts();
            }

            renderProducts();
        });

        const editButton = row.querySelector(".edit-button");

        editButton.addEventListener("click", function() {

            const selectProduct = products.find(function(item) {
                return item.code === product.code;
            });

            currentEditingProductCode = selectProduct.code;

            modalTitle.textContent = "Editar Produto";

            submitProductButton.textContent = "Salvar Alterações";

            productName.value = selectProduct.name;
            productCode.value = selectProduct.code;
            productCategory.value = selectProduct.category;
            productQuantity.value = selectProduct.quantity;
            
            const editModal = bootstrap.Modal.getOrCreateInstance(
                document.getElementById('product-modal')
            );

            editModal.show();
        });
        
        productsTableBody.appendChild(row)

    });
    
}

addProductButton.addEventListener("click", function() {

    currentEditingProductCode = null;

    productForm.reset();

    modalTitle.textContent = "Novo Produto";

    submitProductButton.textContent = "Cadastrar Produto";

});

productForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const newProduct = {
        name: productName.value.trim(),
        code: productCode.value.trim().toUpperCase(),
        category: productCategory.value.trim(),
        quantity: Number(productQuantity.value)
    };

    if (
    !newProduct.name ||
    !newProduct.code ||
    !newProduct.category
) {
    alert("Preencha todos os campos obrigatórios.");
    return;
}

// Validar quantidade
if (
    productQuantity.value.trim() === "" ||
    !Number.isInteger(newProduct.quantity) ||
    newProduct.quantity < 0
) {
    alert("Informe uma quantidade inteira e não negativa.");
    return;
}

    const duplicateCode = products.some(function(item) {
    return item.code.trim().toUpperCase() === newProduct.code
        && item.code !== currentEditingProductCode;
});

if (duplicateCode) {
    alert("Este código já está cadastrado!");
    return;
}

    if (currentEditingProductCode !== null) {

    const productIndex = products.findIndex(function(item) {
        return item.code === currentEditingProductCode;
    });

    if (productIndex === -1) {
        alert("Produto não encontrado.");
        return;
    }

    products[productIndex] = newProduct;

} else {


    products.push(newProduct);

}

  saveProducts();

  renderProducts();

  productForm.reset();

  currentEditingProductCode = null;

  const modal = bootstrap.Modal.getOrCreateInstance(
    document.getElementById('product-modal')
  );

  modal.hide();

});

renderProducts();