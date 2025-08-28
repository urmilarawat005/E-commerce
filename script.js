    const productList = document.getElementById('product-list');
    const cartItems = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');

    const modal = document.getElementById('product-modal');
    const modalImg = document.getElementById('modal-img');
    const modalTitle = document.getElementById('modal-title');
    const modalDesc = document.getElementById('modal-desc');
    const modalPrice = document.getElementById('modal-price');
    const modalAddBtn = document.getElementById('modal-add-btn');

    let cart = [];
    let currentProduct = null;

    function renderCart() {
      cartItems.innerHTML = "";
      let total = 0;
      cart.forEach((item, index) => {
        total += item.price * item.quantity;
        const li = document.createElement("li");
        li.innerHTML = `${item.title} (x${item.quantity}) - ₹${(item.price * item.quantity).toFixed(2)} 
        <button onclick="removeFromCart(${index})">Remove</button>`;
        cartItems.appendChild(li);
      });
      cartTotal.textContent = total.toFixed(2);
    }

    function removeFromCart(index) {
      cart.splice(index, 1);
      renderCart();
    }

    function addToCart(product) {
      const existing = cart.find(item => item.id === product.id);
      if (existing) {
        existing.quantity += 1;
      } else {
        cart.push({ ...product, quantity: 1 });
      }
      renderCart();
    }

    function showProductModal(product) {
      currentProduct = product;
      modalImg.src = product.image;
      modalTitle.textContent = product.title;
      modalDesc.textContent = product.description;
      modalPrice.textContent = product.price.toFixed(2);
      modal.style.display = "flex";
    }

    function closeModal() {
      modal.style.display = "none";
    }

    modalAddBtn.onclick = () => {
      if (currentProduct) {
        addToCart(currentProduct);
        closeModal();
      }
    };

    fetch('https://fakestoreapi.com/products')
      .then(res => res.json())
      .then(products => {
        productList.innerHTML = "";
        products.forEach(product => {
          const div = document.createElement("div");
          div.className = "product";
          div.innerHTML = `
            <img src="${product.image}" alt="${product.title}">
            <h3>${product.title}</h3>
            <p>₹${product.price.toFixed(2)}</p>
          `;
          div.onclick = () => showProductModal(product);
          productList.appendChild(div);
        });
      })
      .catch(error => {
        productList.innerHTML = "<p>Failed to load products.</p>";
        console.error("Error:", error);
      });
