// Menu Data
    const menuItems = [
      {
        id: 1,
        name: "Margherita Pizza",
        description: "Fresh mozzarella, tomato sauce, and basil on our signature crust",
        price: 800,
        category: "pizza",
        image: "./images/margaretaPizza.jpg",
        time: "25-30",
        rating: 4.8,
        badge: "Popular"
      },
      {
        id: 2,
        name: "Shiro",
        description: "Ethiopian stew made from ground chickpeas or beans, cooked with spices and served hot with injera.",
        price: 190,
        category: "ethiopian",
        image: "./images/shiro2.jpg",
        time: "25-30",
        rating: 5
      },
      {
        id: 3,
        name: "Cheeseburger",
        description: "Angus beef patty with cheddar, lettuce, tomato, and special sauce",
        price: 550,
        category: "burger",
        image: "./images/cheeseBurger2.jpg",
        time: "15-20",
        rating: 4.7
      },
      {
        id: 4,
        name: "Salmon Sushi Roll",
        description: "Fresh Atlantic salmon with avocado and cucumber, 8 pieces",
        price: 1100,
        category: "sushi",
        image: "./images/salmon3.jpg",
        time: "20-25",
        rating: 4.9,
        badge: "New"
      },
      {
        id: 5,
        name: "chicken leg",
        description: "most flavorful and succulent part of the bird due to its higher fat content and connective tissue",
        price: 540,
        category: "chicken",
        image: "./images/chickenLeg1.jpg",
        time: "20-30",
        rating: 4
      },
      {
        id: 6,
        name: "Pepperoni Pizza",
        description: "Classic pepperoni with mozzarella and our signature tomato sauce",
        price: 870,
        category: "pizza",
        image: "./images/pepperoniPizza.jpg",
        time: "25-30",
        rating: 4.8
      },
      {
        id: 7,
        name: "Chocolate Lava Cake",
        description: "Warm chocolate cake with a molten center, served with vanilla ice cream",
        price: 490,
        category: "dessert",
        image: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=400&h=300&fit=crop",
        time: "15-20",
        rating: 4.9,
        badge: "Best Seller"
      },
      {
        id: 8,
        name: "BBQ Bacon Burger",
        description: "Double patty with crispy bacon, BBQ sauce, and onion rings",
        price: 670,
        category: "burger",
        image: "./images/bbqBurger.jpg",
        time: "15-20",
        rating: 4.6
      },
      {
        id: 9,
        name: "Fresh Lemonade",
        description: "House-made lemonade with fresh mint and a hint of honey",
        price: 290,
        category: "drinks",
        image: "./images/lemonade.jpg",
        time: "5",
        rating: 4.4
      },
      {
        id: 10,
        name: "Dragon Roll",
        description: "Eel, crab, and cucumber topped with avocado and unagi sauce",
        price: 550,
        category: "sushi",
        image: "./images/dragonRoll2.jpg",
        time: "20-25",
        rating: 4.8
      },
      {
        id: 11,
        name: "Grilled Chicken",
        description: "a juicy, tender chicken dish marinated with spices and herbs, then grilled to perfection for a smoky, flavorful taste.",
        price: 480,
        category: "chicken",
        image: "./images/grilledChicken.jpg",
        time: "25-35",
        rating: 4.6
      },
      {
        id: 12,
        name: "Tiramisu",
        description: "Classic Italian dessert with espresso-soaked ladyfingers and mascarpone",
        price: 360,
        category: "dessert",
        image: "./images/tiramisu.jpg",
        time: "5",
        rating: 4.7
      },
      {
        id: 13,
        name: "Iced Coffee",
        description: "Cold brew coffee served over ice with your choice of milk",
        price: 260,
        category: "drinks",
        image: "./images/icedCoffee3.jpg",
        time: "5",
        rating: 4.5
      },
      {
        id: 14,
        name: "pesto pasta",
        description: "pasta tossed in a fresh sauce of basil, garlic, olive oil, pine nuts, and Parmesan cheese.",
        price: 600,
        category: "italian",
        image: "./images/pesto pasta 2.jpg",
        time: "15-25",
        rating: 4.8
      },
      {
        id: 15,
        name: "Lasagna",
        description: "layers of pasta sheets, rich meat or vegetable sauce, creamy béchamel, and melted cheese.",
        price: 720,
        category: "italian",
        image: "./images/lasagna.jpg",
        time: "25-30",
        rating: 4.7
      },
      {
        id: 16,
        name: "Tebs",
        description: "sautéed beef or lamb cooked with onions, peppers, and spices, often served sizzling with injera.",
        price: 420,
        category: "ethiopian",
        image: "./images/tebs2.jpg",
        time: "30-40",
        rating: 4.9
      },
      {
        id: 17,
        name: "Doro Wet",
        description: "a rich, slow-cooked chicken stew known for its incredible depth of flavor and vibrant red color.",
        price: 1020,
        category: "ethiopian",
        image: "./images/doroWet.jpg",
        time: "40-60",
        rating: 5
      },
      {
        id: 18,
        name: "chicken wings",
        description: "popular global snack and finger food consisting of the three-jointed wing of a chicken",
        price: 520,
        category: "chicken",
        image: "./images/chickenWings.jpg",
        time: "30-40",
        rating: 4.9
      }
    ];

    // State
    let cart = [];
    let currentCategory = 'all';

    // DOM Elements
    const menuGrid = document.getElementById('menuGrid');
    const searchBox = document.getElementById("search-box");
    const cartSidebar = document.getElementById('cartSidebar');
    const cartOverlay = document.getElementById('cartOverlay');
    const cartItems = document.getElementById('cartItems');
    const cartEmpty = document.getElementById('cartEmpty');
    const cartCount = document.getElementById('cartCount');
    const subtotalEl = document.getElementById('subtotal');
    const deliveryFeeEl = document.getElementById('deliveryFee');
    const totalEl = document.getElementById('total');
    const checkoutBtn = document.getElementById('checkoutBtn');
    const toast = document.getElementById('toast');
    const header = document.getElementById('header');
     const restaurantList = document.getElementById('restaurantList');
    const categoryList = document.getElementById('categoryList');
    const restaurantButtons = restaurantList.querySelectorAll('.restaurant-item');
    const categoryWrappers = categoryList.querySelectorAll('.category-wrapper');

    // Initialize
    document.addEventListener('DOMContentLoaded', () => {
      renderMenu();
      setupEventListeners();
    });

    // Render Menu
    function renderMenu() {
      const filteredItems = currentCategory === 'all' 
        ? menuItems 
        : menuItems.filter(item => item.category === currentCategory);

      menuGrid.innerHTML = filteredItems.map(item => `
        <article class="menu-card">
          <div class="menu-card-image" style="background-image: url('${item.image}')">
            ${item.badge ? `<span class="menu-card-badge">${item.badge}</span>` : ''}
          </div>
          <div class="menu-card-content">
            <div class="menu-card-header">
              <h3>${item.name}</h3>
              <span class="menu-card-price">${item.price.toFixed(2)} ETB</span>
            </div>
            <p class="menu-card-desc">${item.description}</p>
            <div class="menu-card-footer">
              <div class="menu-card-meta">
                <span>⏱️ ${item.time} min</span>
                <span>⭐ ${item.rating}</span>
              </div>
              <button class="add-to-cart" onclick="addToCart(${item.id})">Add</button>
            </div>
          </div>
        </article>
      `).join('');
    }

    // Setup Event Listeners
    function setupEventListeners() {
      // Cart toggle
      

      //catagorie filter

      document.querySelectorAll('.category-item').forEach(item => {
        item.addEventListener('click', () => {
          document.querySelectorAll('.category-item').forEach(i => i.classList.remove('active'));
          item.classList.add('active');
          currentCategory = item.dataset.category;
          renderMenu();
        });
      });
      //searchBar filter
      document.querySelectorAll('.category-item').forEach(item => {
        document.querySelector("#search-btn").addEventListener('click', () => {
          currentCategory = document.getElementById("search-box").value;
          renderMenu();
        });
      });
      document.querySelector("#search-btn").addEventListener('click', () => {
          
          if(searchBox.value == "" || searchBox.value !== "pizza" ||searchBox.value !== "sushi" ||
          searchBox.value !== "burger" || searchBox.value !== "dessert" ||searchBox.value !== "drinks" ||
          searchBox.value !== "salad"){
            var para = document.createElement("p");
            para.innerText = "Food not found";
            document.getElementById("menu").appendChild(para);
            para.classList.add("para");
          };
           setTimeout(() => {
         para.innerHTML='';
         }, 5500);
        });
      
      // Header scroll effect
      window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
          header.classList.add('scrolled');
        } else {
          header.classList.remove('scrolled');
        }
      });
    }
    restaurantButtons.forEach(button => {
      button.addEventListener('click', function() {
        // Remove active class from all restaurant buttons
        restaurantButtons.forEach(btn => btn.classList.remove('active'));
        
        // Add active class to clicked button
        this.classList.add('active');
        
        // Get selected restaurant
        const selectedRestaurant = this.dataset.restaurant;
        
        // Filter categories based on restaurant
        filterCategories(selectedRestaurant);
      });
    });

    
   

    // Toast Notification
    function showToast(message) {
      toast.textContent = message;
      toast.classList.add('show');
      setTimeout(() => {
        toast.classList.remove('show');
      }, 2500);
    }    

    // Checkout
    function openCheckout() {
      closeCart();
      document.getElementById('checkoutModal').classList.add('active');
      document.body.style.overflow = 'hidden';
    }

    function closeCheckout() {
      document.getElementById('checkoutModal').classList.remove('active');
      document.body.style.overflow = '';
    }

    function submitOrder(e) {
      e.preventDefault();
      const name = document.getElementById('name').value;
      
      // Show success state
      document.getElementById('checkoutForm').innerHTML = `
        <div class="order-success">
          <div class="success-icon">✓</div>
          <h3>Order Confirmed!</h3>
          <p>Thank you, ${name}! Your order is being prepared and will arrive in 30-40 minutes.</p>
          <button class="checkout-btn" onclick="resetOrder()">Order More Food</button>
        </div>
      `;

      // Clear cart
      cart = [];
      updateCart();
    }

    function resetOrder() {
      closeCheckout();
      // Reset form
      document.getElementById('checkoutForm').innerHTML = `
        <form id="orderForm" onsubmit="submitOrder(event)">
          <div class="form-group">
            <label for="name">Full Name</label>
            <input type="text" id="name" required placeholder="Abebe kebede">
          </div>
          <div class="form-group">
            <label for="email">Email</label>
            <input type="email" id="email" required placeholder="abebekebe@/gmail.com">
          </div>
          <div class="form-group">
            <label for="phone">Phone Number</label>
            <input type="tel" id="phone" required placeholder="+251 986148614">
          </div>
          <div class="form-group">
            <label for="address">Delivery Address</label>
            <textarea id="address" rows="2" required placeholder="Addis Abeba, Ethiopia"></textarea>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="cardNumber">Card Number</label>
              <input type="text" id="cardNumber" required placeholder="4242 4242 4242 4242">
            </div>
            <div class="form-group">
              <label for="expiry">Expiry</label>
              <input type="text" id="expiry" required placeholder="MM/YY">
            </div>
          </div>
          <div class="cart-totals" style="margin-top: 1.5rem; padding-top: 1.5rem; border-top: 1px solid var(--border);">
            <div class="cart-total-row total">
              <span>Total</span>
              <span id="checkoutTotal">$0.00</span>
            </div>
          </div>
          <button type="submit" class="checkout-btn" style="margin-top: 1rem;">Place Order</button>
        </form>
      `;
    }
     function filterCategories(restaurant) {
      categoryWrappers.forEach(wrapper => {
        const button = wrapper.querySelector('.category-item');
        const categoryRestaurants = button.dataset.restaurants.split(',');
        
        if (categoryRestaurants.includes(restaurant)) {
          wrapper.style.display = 'flex';
          wrapper.style.flexDirection = 'column';
          wrapper.style.alignItems = 'center';
        } else {
          wrapper.style.display = 'none';
        }
      });
    // Close modal on outside click
    document.getElementById('checkoutModal').addEventListener('click', (e) => {
      if (e.target.id === 'checkoutModal') {
        closeCheckout();
      }
    });
// Reset category selection to 'all'
      const categoryButtons = categoryList.querySelectorAll('.category-item');
      categoryButtons.forEach(btn => btn.classList.remove('active'));
      categoryButtons[0].classList.add('active');
    }

    // Initialize: Show all categories on page load
    filterCategories('all');
