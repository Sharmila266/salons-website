// Like Button Toggle
document.querySelectorAll('.like-icon').forEach(icon => {
    icon.addEventListener('click', () => {
        icon.classList.toggle('liked');
        icon.classList.toggle('bx-heart');
        icon.classList.toggle('bxs-heart');
    });
});

// Add to Cart Function
let cartCount = 0;
const cartBadge = document.getElementById('cartCount');

document.querySelectorAll('.add-cart').forEach(button => {
    button.addEventListener('click', () => {
        cartCount++;
        cartBadge.textContent = cartCount;
        alert("Service added to cart!");
    });
});
// ===== LIKE FUNCTION =====
document.querySelectorAll('.like-icon').forEach(icon => {
    icon.addEventListener('click', () => {
        icon.classList.toggle('liked');
        icon.classList.toggle('bx-heart');
        icon.classList.toggle('bxs-heart');
    });
});

// ===== ADD TO CART WITH PRICE =====
let cart = JSON.parse(localStorage.getItem("salonCart")) || [];

document.querySelectorAll('.service-card').forEach((card, index) => {
    const button = card.querySelector('.add-cart');
    if(button){
        button.addEventListener('click', () => {
            const serviceName = card.querySelector('h5').innerText;
            const price = 999 + (index * 500); // sample price

            cart.push({name: serviceName, price: price});
            localStorage.setItem("salonCart", JSON.stringify(cart));

            updateCartCount();
            alert(serviceName + " added to cart!");
        });
    }
});

// ===== UPDATE CART COUNT =====
function updateCartCount(){
    const badge = document.getElementById('cartCount');
    if(badge){
        badge.textContent = cart.length;
    }
}
updateCartCount();

// ===== LOAD CART PAGE =====
function loadCart(){
    const cartTable = document.getElementById('cartItems');
    const totalElement = document.getElementById('cartTotal');

    if(!cartTable) return;

    cartTable.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price;
        cartTable.innerHTML += `
            <tr>
                <td>${item.name}</td>
                <td>₹ ${item.price}</td>
                <td>
                    <button class="btn btn-danger btn-sm" onclick="removeItem(${index})">
                        Remove
                    </button>
                </td>
            </tr>
        `;
    });

    totalElement.textContent = total;
}
loadCart();

// ===== REMOVE ITEM =====
function removeItem(index){
    cart.splice(index, 1);
    localStorage.setItem("salonCart", JSON.stringify(cart));
    loadCart();
    updateCartCount();
}

// ===== CLEAR CART AFTER CHECKOUT =====
function clearCart(){
    localStorage.removeItem("salonCart");
    cart = [];
    loadCart();
    updateCartCount();
}

// ===== BOOKING FORM =====
const bookingForm = document.getElementById("bookingForm");
if(bookingForm){
    bookingForm.addEventListener("submit", function(e){
        e.preventDefault();
        alert("Appointment Booked Successfully!");
        const modal = bootstrap.Modal.getInstance(document.getElementById('bookingModal'));
        modal.hide();
        this.reset();
    });
}
// ===== PASSWORD TOGGLE =====
function togglePassword(id, icon){
    const input = document.getElementById(id);

    if(input.type === "password"){
        input.type = "text";
        icon.classList.remove("bx-hide");
        icon.classList.add("bx-show");
    } else {
        input.type = "password";
        icon.classList.remove("bx-show");
        icon.classList.add("bx-hide");
    }
}

// ===== SIGNUP VALIDATION =====
const signupForm = document.getElementById("signupForm");
if(signupForm){
    signupForm.addEventListener("submit", function(e){
        e.preventDefault();
        const pass = document.getElementById("signupPassword").value;
        const confirm = document.getElementById("confirmPassword").value;

        if(pass !== confirm){
            alert("Passwords do not match!");
            return;
        }

        alert("Account Created Successfully!");
        window.location.href = "login.html";
    });
}

// ===== LOGIN FORM =====
const loginForm = document.getElementById("loginForm");
if(loginForm){
    loginForm.addEventListener("submit", function(e){
        e.preventDefault();
        alert("Login Successful!");
        window.location.href = "index.html";
    });
}
// ===== LOAD USER DATA =====
function loadUser(){
    const user = JSON.parse(localStorage.getItem("salonUser"));

    if(user){
        document.getElementById("userName").textContent = user.name;
        document.getElementById("userEmail").textContent = user.email;
    }
}
loadUser();

// ===== SIGNUP SAVE USER =====
if(signupForm){
    signupForm.addEventListener("submit", function(e){
        e.preventDefault();

        const name = this.querySelector("input[type='text']").value;
        const email = this.querySelector("input[type='email']").value;
        const pass = document.getElementById("signupPassword").value;
        const confirm = document.getElementById("confirmPassword").value;

        if(pass !== confirm){
            alert("Passwords do not match!");
            return;
        }

        const userData = {name, email, password: pass};
        localStorage.setItem("salonUser", JSON.stringify(userData));

        alert("Account Created!");
        window.location.href = "login.html";
    });
}

// ===== LOGIN CHECK =====
if(loginForm){
    loginForm.addEventListener("submit", function(e){
        e.preventDefault();

        const email = this.querySelector("input[type='email']").value;
        const pass = document.getElementById("loginPassword").value;

        const storedUser = JSON.parse(localStorage.getItem("salonUser"));

        if(storedUser && storedUser.email === email && storedUser.password === pass){
            alert("Login Successful!");
            window.location.href = "dashboard.html";
        } else {
            alert("Invalid Credentials!");
        }
    });
}

// ===== EDIT PROFILE =====
const editForm = document.getElementById("editProfileForm");
if(editForm){
    editForm.addEventListener("submit", function(e){
        e.preventDefault();

        const name = document.getElementById("editName").value;
        const email = document.getElementById("editEmail").value;

        const updatedUser = {name, email};
        localStorage.setItem("salonUser", JSON.stringify(updatedUser));

        alert("Profile Updated!");
        location.reload();
    });
}

// ===== LOGOUT =====
function logoutUser(){
    alert("Logged Out!");
    window.location.href = "login.html";
}
function filterServices(category, event) {
    const services = document.querySelectorAll('.service-item');
    const buttons = document.querySelectorAll('.btn-filter');

    // Active button highlight
    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    services.forEach(service => {
        if (category === 'all') {
            service.style.display = "block";
        } else {
            if (service.classList.contains(category)) {
                service.style.display = "block";
            } else {
                service.style.display = "none";
            }
        }
    });
}
