// Data Structures
class Stack {
    constructor() { this.items = []; }
    push(x) { this.items.push(x); }
    pop() { if (this.items.length === 0) return null; return this.items.pop(); }
}

class Queue {
    constructor() { this.items = []; }
    enqueue(x) { this.items.push(x); }
    dequeue() { if (this.items.length === 0) return null; return this.items.shift(); }
}

// Global Variables
let users = JSON.parse(localStorage.getItem("users")) || [];
let medicines = JSON.parse(localStorage.getItem("medicines")) || [];
let orders = JSON.parse(localStorage.getItem("orders")) || [];
let cart = [];
let totalSales = JSON.parse(localStorage.getItem("sales")) || 0;
let filteredMedicines = [];

let cartStack = new Stack();
let orderQueue = new Queue();
let medicineMap = new Map();

// Initialize medicines if empty
if (medicines.length === 0) {
    initializeMedicines();
}

function initializeMedicines() {
    const rawList = [
        { name: "Paracetamol", price: 20, img: "https://www.biofieldpharma.com/wp-content/uploads/2023/06/BIOFIELD-PYREGEM-TAB-1-scaled.jpg" },
        { name: "Ibuprofen", price: 35, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSm4YmFnn4ZjkdeTEf_WoN0XMRoD-SuVhXIQQ&s" },
        { name: "Azithromycin", price: 150, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbH4gAnUymUgChEBnTrYfLzGbQgIZR25PtyA&s" },
        { name: "Amoxicillin", price: 120, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnWLyV3yK7w0R3rwmhZdYfm1m1ygIsch5oaQ&s" },
        { name: "Dolo 650", price: 30, img: "https://5.imimg.com/data5/SELLER/Default/2024/5/420344701/PF/LS/HF/33400885/dolo-650-mg-paracetamol-tablet.jpeg" },
        { name: "Vitamin C Tablets", price: 60, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8uxRqZMVPJZPKJMYm50w8BJTGkx_bRu29HA&s" },
        { name: "Vitamin D3", price: 90, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTINjtYuBK9N7lFMi4DPQKJpB_0mvTYlPFYwg&s" },
        { name: "Zinc Tablets", price: 45, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFQwGoOkiABYAMblS0Yyh6D9Tasf_BtxcF9A&s" },
        { name: "Calcium Tablets", price: 70, img: "https://cdn01.pharmeasy.in/dam/products/324074/shell-calcium-tablets-3-1656402886.jpg" },
        { name: "Iron Tablets", price: 55, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQuNgyeTbzECn_h6i0aTgBIh23v8DKqdzoohQ&s" },
        { name: "Cough Syrup", price: 75, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTHelIhHiJDKirfPazlKZXNseqfdU-3SLtE8A&s" },
        { name: "ORS Powder", price: 25, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmZFUwCo-XNEf-ZIf5BBkOGk4Z8xOLbl9iOg&s" },
        { name: "Insulin Injection", price: 500, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwGPBD4fUPLOTm5oF_8bNntr-vx-gagT9lJw&s" },
        { name: "Glucose Powder", price: 80, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYMPzJZ0GIeKYKTZ4XPWt-tYuOJxs70KdDEw&s" },
        { name: "Antacid Gel", price: 65, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTkmzH95ZZfDv3BEDphQhT2h9hsV5rw8YT2bw&s" },
        { name: "Ranitidine", price: 40, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBaOg9m80tcIlLfjV4yGM94dYUjrZM_msHNg&s" },
        { name: "Metformin", price: 110, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBy0a3B3uMKZCepWXD1SsRKjeXa-Rja4tJUw&s" },
        { name: "Atorvastatin", price: 140, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-iqLfMcw7XljeAMmhuNbUusDpWAOUpTS2JQ&s" },
        { name: "Aspirin", price: 25, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCeIfr0UEUuInFvEhsJRyF3aVQKXuaMSIalA&s" },
        { name: "Cetirizine", price: 30, img: "https://tiimg.tistatic.com/fp/1/007/645/cetirizine-tablets-317.jpg" },
        { name: "Loratadine", price: 38, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT94b-SQ5l4z0i7h01aeECpXCCmHmm8aHAFGA&s" },
        { name: "Pantoprazole", price: 95, img: "https://www.krishlarpharma.com/wp-content/uploads/2019/12/KRITZOL-40-tablet.jpg" },
        { name: "Omeprazole", price: 85, img: "https://pics.walgreens.com/prodimg/400302/3_450.jpg" },
        { name: "Levocetirizine", price: 32, img: "https://5.imimg.com/data5/SELLER/Default/2023/1/MR/JO/ZK/129887935/cetirizine-tablet.jpg" },
        { name: "Diclofenac", price: 45, img: "https://pokupharmagh.com/wp-content/uploads/2017/07/Diclofenac-Sodium.png" },
        { name: "Naproxen", price: 50, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCdbiC7URXN-FeHhnRRcnFg7MRttNwcjNp5A&s" },
        { name: "Hydroxychloroquine", price: 160, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRi90K3P_gh2HJzdttP4LmgpmGarb4mfyMhkQ&s" },
        { name: "Clarithromycin", price: 180, img: "https://cdn-ileejef.nitrocdn.com/fDBZtanQowUTomAScRiYmjFHaQwhNkjS/assets/images/optimized/rev-cb06799/www.pharvaxbio.in/wp-content/uploads/2024/11/13.jpg" },
        { name: "Albendazole", price: 42, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtb-nJ8JOSocsuWDVTdw6OmxfPKa3I7fMTYw&s" },
        { name: "Fluconazole", price: 125, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoTFCB-YN4-TF9aHMKyFSZ6wetc3g2wA8Rbw&s" },
        { name: "Multivitamin Syrup", price: 95, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1vYOII56WNhH3BTOR9No1qhXk-t0dtCZ4Qg&s" },
        { name: "Betadine Solution", price: 60, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSA27e1Zp4Uh92YIj54yjF6XhaRjiWTai2cIA&s" },
        { name: "Hand Sanitizer", price: 50, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFoGZC99PIVQ0sB8PwHbHS9UXek0mxMleFPQ&s" },
        { name: "Face Mask Pack", price: 100, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcKN_Xwz31DNqqVUoNfyne6pLz9dYjaIQiSg&s" },
        { name: "Digital Thermometer", price: 250, img: "https://m.media-amazon.com/images/I/41mzByf+J9L.jpg" },
        { name: "Blood Pressure Monitor", price: 1500, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwSII90iJdChRm7gxAF5dGLJHNEgRLYKMN-w&s" },
        { name: "Pulse Oximeter", price: 1200, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcREbqoR9FJ_I7G3e_I01QNWnsOmZsS30R5o3g&s" },
        { name: "Glucometer", price: 900, img: "https://m.media-amazon.com/images/I/5112BwL8EiL.jpg" },
        { name: "Bandage Roll", price: 20, img: "https://rukminim2.flixcart.com/image/480/640/ky65wnk0/medical-dressing/0/a/j/11-5-np-roll-bandage7-502-nivisplus-10-original-imagagtfgjvghahb.jpeg?q=90" },
        { name: "Cotton Roll", price: 35, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJgh8kwaj6Nq0TwGzgqK5zXM9K4EvJhvtHug&s" },
        { name: "Dettol Liquid", price: 90, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWEXF3XNAr2SZh9nUOjk85y70f5EkcgFM6zw&s" },
        { name: "Volini Spray", price: 180, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtTSQ9MlDlKQy2z1JyQ9TN7F16VOk5nr7Cvg&s" },
        { name: "Vicks Vaporub", price: 65, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpOVC7qOrpjW4clEcfj0XpD1nqzBAL1EF-Q&s" },
        { name: "Benadryl Syrup", price: 85, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS8BOA8o1MK2d2CjDSHpuUr8iTIxvQsxjIe7w&s" },
        { name: "Digene Tablets", price: 55, img: "https://5.imimg.com/data5/SELLER/Default/2021/8/IU/QO/CW/135774074/digene-m-tab.jpg" },
        { name: "Crocin Advance", price: 28, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSW7xArFHsB-OHZ8C2qg8WTrvfvlAvt8oJ89g&s" },
        { name: "Combiflam", price: 40, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQi4ODou2-8eefDyPdw85UPuy-beU-atFtdpg&s" },
        { name: "Liv 52 Syrup", price: 110, img: "https://cdn01.pharmeasy.in/dam/products_otc/105910/himalaya-liv52-syrup-200ml-3-1671741073.jpg" },
        { name: "ORS Electrolyte Drink", price: 30, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWt5yErrfremS0tL8AnQRr5pMPvAMrIQKOlw&s" },
        { name: "Protein Powder", price: 2700, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRt5yBTZYl5Y7HvZ4eBiXcSaCDOijv3ZCOHpg&s" }
    ];

    medicines = rawList.map(item => ({
        ...item,
        qty: 100,
        category: "Tablet",
        expiry: generateRandomExpiry()
    }));

    localStorage.setItem("medicines", JSON.stringify(medicines));
}

// Utility Functions
function generateRandomExpiry() {
    let d = new Date();
    let months = Math.floor(Math.random() * 18) + 6;
    d.setMonth(d.getMonth() + months);
    return d.toISOString().split("T")[0];
}

function checkExpiry(date) {
    let diff = (new Date(date) - new Date()) / (1000 * 60 * 60 * 24);
    if (diff < 0) return "expired";
    if (diff < 30) return "expiring";
    return "valid";
}

function buildMedicineMap() {
    medicines.forEach(m => {
        medicineMap.set(m.name.toLowerCase(), m);
    });
}

// Page Navigation
function show(id) {
    ["loginPage", "adminPage", "buyerPage", "registerPage"].forEach(x =>
        document.getElementById(x).classList.add("hidden")
    );
    document.getElementById(id).classList.remove("hidden");
    
    if (id === "buyerPage") {
        filteredMedicines = [...medicines];
        displayStore(filteredMedicines);
        displayHistory();
        buildMedicineMap();
    } else if (id === "adminPage") {
        updateAdmin();
    }
}

function showRegister() {
    show("registerPage");
}

// Authentication
function login() {
    let role = document.getElementById("role").value;
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    if (role === "admin" && user === "admin" && pass === "123") {
        show("adminPage");
        updateAdmin();
    } else if (role === "buyer") {
        let u = users.find(x => x.user === user && x.pass === pass);
        if (u) {
            show("buyerPage");
        } else {
            alert("Invalid credentials");
        }
    }
}

function register() {
    let user = document.getElementById("regUser").value;
    let pass = document.getElementById("regPass").value;

    if (!user || !pass) {
        alert("Enter username and password");
        return;
    }

    users.push({ user, pass });
    localStorage.setItem("users", JSON.stringify(users));
    alert("Registered successfully!");
    show("loginPage");
}

function logout() {
    location.reload();
}

// Admin Functions
function addMedicine() {
    let name = document.getElementById("mname").value.trim();
    let price = parseInt(document.getElementById("mprice").value);
    let qty = parseInt(document.getElementById("mqty").value);
    let cat = document.getElementById("mcat").value;

    if (!name || !price || !qty) {
        alert("Enter valid details");
        return;
    }

    let exists = medicines.find(m => m.name.toLowerCase() === name.toLowerCase());
    if (exists) {
        alert("Medicine already exists");
        return;
    }

    let med = {
        name: name,
        price: price,
        qty: qty,
        category: cat,
        expiry: generateRandomExpiry(),
        img: "https://via.placeholder.com/200x130?text=" + name
    };

    medicines.push(med);
    medicineMap.set(name.toLowerCase(), med);
    localStorage.setItem("medicines", JSON.stringify(medicines));
    updateAdmin();
    
    // Clear inputs
    document.getElementById("mname").value = "";
    document.getElementById("mprice").value = "";
    document.getElementById("mqty").value = "";
}

function updateAdmin() {
    let list = document.getElementById("adminList");
    let stats = document.getElementById("adminStats");

    list.innerHTML = "";
    let low = 0;
    let expired = 0;
    let totalUnits = 0;

    medicines.forEach((m, i) => {
        if (m.qty <= 5) low++;
        if (checkExpiry(m.expiry) === "expired") expired++;
        totalUnits += m.qty;

        list.innerHTML += `
            <div class="card">
                ${m.name} - Stock: ${m.qty} - Exp: ${m.expiry}
                <button onclick="deleteMed(${i})" style="background:red">Remove</button>
            </div>
        `;
    });

    stats.innerHTML = `
        <div class="stat-item">Medicines: ${medicines.length}</div>
        <div class="stat-item">Low Stock: ${low}</div>
        <div class="stat-item">Expired: ${expired}</div>
        <div class="stat-item">Total Units: ${totalUnits}</div>
        <div class="stat-item">Sales: ₹${totalSales}</div>
    `;
}

function deleteMed(i) {
    if (confirm("Are you sure you want to remove this medicine?")) {
        medicines.splice(i, 1);
        localStorage.setItem("medicines", JSON.stringify(medicines));
        updateAdmin();
    }
}

// Store Functions
function applyFilters() {
    let search = document.getElementById("search").value.toLowerCase();
    let cat = document.getElementById("categoryFilter").value;
    let sort = document.getElementById("sort").value;

    filteredMedicines = medicines.filter(m =>
        (cat === "All" || m.category === cat) &&
        m.name.toLowerCase().includes(search)
    );

    if (sort === "low") filteredMedicines.sort((a, b) => a.price - b.price);
    if (sort === "high") filteredMedicines.sort((a, b) => b.price - a.price);

    displayStore(filteredMedicines);
}

function displayStore(list) {
    let store = document.getElementById("store");
    store.innerHTML = "";

    list.forEach((m, i) => {
        let expiryStatus = checkExpiry(m.expiry);
        let stockText = m.qty;

        if (m.qty <= 5) stockText = "<span style='color: #ef4444;'>Low Stock</span>";

        if (m.qty === 0) {
            store.innerHTML += `
                <div class="card medicine">
                    <img src="${m.img}" alt="${m.name}">
                    <b>${m.name}</b><br>
                    <span style="color: #ef4444;">Out of Stock</span>
                </div>
            `;
            return;
        }

        store.innerHTML += `
            <div class="card medicine">
                <img src="${m.img}" alt="${m.name}">
                <b>${m.name}</b><br>
                ₹${m.price}<br>
                Stock: ${stockText}<br>
                Expiry: ${m.expiry}<br>
                <input type="number" id="q${i}" value="1" min="1" max="${m.qty}" style="width: 60px; margin: 5px 0;">
                <button onclick="addCart(${i})">Add to Cart</button>
            </div>
        `;
    });
}

// Cart Functions
function addCart(i) {
    let m = filteredMedicines[i];
    let qtyInput = document.getElementById("q" + i);
    let qty = parseInt(qtyInput.value);

    if (checkExpiry(m.expiry) === "expired") {
        alert("Medicine expired!");
        return;
    }

    if (qty > m.qty) {
        alert("Not enough stock available!");
        return;
    }

    m.qty -= qty;
    let item = { ...m, qty };
    cart.push(item);
    cartStack.push(item);

    localStorage.setItem("medicines", JSON.stringify(medicines));
    updateCart();
    applyFilters();
}

function updateCart() {
    let div = document.getElementById("cart");
    let total = 0;

    div.innerHTML = "";

    cart.forEach((c, i) => {
        total += c.price * c.qty;
        div.innerHTML += `
            <div>
                <span>${c.name} x${c.qty}</span>
                <button onclick="removeCart(${i})" style="background: #ef4444;">Remove</button>
            </div>
        `;
    });

    document.getElementById("total").innerText = total;
}

function removeCart(i) {
    let item = cart[i];
    let med = medicines.find(m => m.name === item.name);
    med.qty += item.qty;
    cart.splice(i, 1);
    updateCart();
    applyFilters();
}

function clearCart() {
    cart.forEach(item => {
        let med = medicines.find(m => m.name === item.name);
        if (med) med.qty += item.qty;
    });
    cart = [];
    updateCart();
    applyFilters();
}

function undoCart() {
    let item = cartStack.pop();
    if (!item) {
        alert("Nothing to undo!");
        return;
    }
    cart.pop();
    let med = medicines.find(m => m.name === item.name);
    if (med) med.qty += item.qty;
    updateCart();
    applyFilters();
}

// Checkout
function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    let amount = parseInt(document.getElementById("total").innerText);
    let order = {
        date: new Date().toLocaleString(),
        amount: amount,
        items: [...cart]
    };

    orderQueue.enqueue(order);
    orders.push(order);
    totalSales += amount;

    localStorage.setItem("sales", totalSales);
    localStorage.setItem("orders", JSON.stringify(orders));

    alert(`Order placed successfully! Total: ₹${amount}`);
    
    cart = [];
    updateCart();
    displayHistory();
}

// Order History
function displayHistory() {
    let h = document.getElementById("history");
    h.innerHTML = "";

    if (orders.length === 0) {
        h.innerHTML = "<p>No orders yet.</p>";
        return;
    }

    orders.slice().reverse().forEach(o => {
        h.innerHTML += `<div>📅 ${o.date} - ₹${o.amount}</div>`;
    });
}

// Theme Toggle
function toggleTheme() {
    document.body.classList.toggle("dark-theme");
    let btn = document.querySelector(".theme-btn");
    btn.textContent = btn.textContent === "🌙" ? "☀️" : "🌙";
}

// Initialize on page load
document.addEventListener("DOMContentLoaded", function() {
    // Show login page by default
    show("loginPage");
    
    // Add undo cart button to cart section
    let cartSection = document.querySelector("#cart").parentNode;
    let undoBtn = document.createElement("button");
    undoBtn.textContent = "Undo Last Item";
    undoBtn.onclick = undoCart;
    undoBtn.style.marginRight = "10px";
    undoBtn.style.background = "#6b7280";
    
    let clearBtn = document.createElement("button");
    clearBtn.textContent = "Clear Cart";
    clearBtn.onclick = clearCart;
    clearBtn.style.background = "#ef4444";
    
    let btnContainer = document.createElement("div");
    btnContainer.style.display = "flex";
    btnContainer.style.gap = "10px";
    btnContainer.style.marginTop = "10px";
    btnContainer.appendChild(undoBtn);
    btnContainer.appendChild(clearBtn);
    
    cartSection.insertBefore(btnContainer, document.querySelector("#cart").nextSibling);
});