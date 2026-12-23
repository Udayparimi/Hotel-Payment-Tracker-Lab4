function escapePayment(value) {
    const span = document.createElement("span");
    span.textContent = String(value ?? "");
    return span.innerHTML;
}
// =============================
// Hotel Payment Tracker
// Lab 4 - Complete CRUD with Local Storage
// =============================

// Modal Elements
const modal = document.getElementById("paymentModal");
const openModal = document.getElementById("openModal");
const closeModal = document.getElementById("closeModal");
const cancelBtn = document.getElementById("cancelBtn");

// Form Elements
const customer = document.getElementById("customer");
const room = document.getElementById("room");
const amount = document.getElementById("amount");
const paymentDate = document.getElementById("paymentDate");
const status = document.getElementById("status");
const saveBtn = document.getElementById("saveDraft");

// Table
const paymentTable = document.getElementById("paymentTable");

// Search and Filter
const searchInput = document.querySelector('input[placeholder="Search Customer..."]');

// Store all payments
let payments = (JSON.parse(sessionStorage.getItem("payments")) || []).filter(p => /^[a-z0-9_-]+$/i.test(String(p.id ?? "")));
let editingId = null;

// =============================
// Helper Functions
// =============================

function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

function updateSummaryCards() {
    const totalRevenue = payments.filter(p => p.status === "Paid").reduce((sum, p) => sum + Number(p.amount || 0), 0);
    const paidCount = payments.filter(p => p.status === "Paid").length;
    const pendingCount = payments.filter(p => p.status === "Pending").length;

    const cards = document.querySelectorAll('.dashboard-card');
    
    if (cards.length >= 3) {
        // Card 0: Total Revenue
        const card0P = cards[0].querySelector('p');
        if (card0P) card0P.textContent = `₹${totalRevenue.toLocaleString('en-IN')}`;
        
        // Card 1: Paid
        const card1P = cards[1].querySelector('p');
        if (card1P) card1P.textContent = paidCount;
        
        // Card 2: Pending
        const card2P = cards[2].querySelector('p');
        if (card2P) card2P.textContent = pendingCount;
    }
}

function savePayments() {
    sessionStorage.setItem("payments", JSON.stringify(payments));
    updateSummaryCards();
    displayPayments();
    document.dispatchEvent(new CustomEvent('paymentsUpdated'));
}

// =============================
// Open Modal
// =============================

openModal.addEventListener("click", () => {
    editingId = null;
    customer.value = "";
    room.value = "";
    amount.value = "";
    paymentDate.value = new Date().toISOString().split('T')[0];
    status.value = "Paid";
    saveBtn.textContent = "Add Payment";
    document.querySelector('.flex.justify-between.items-center h2').textContent = "Add Payment";
    modal.classList.remove("hidden");
});

// =============================
// Close Modal
// =============================

function hideModal() {
    modal.classList.add("hidden");
    editingId = null;
}

closeModal.addEventListener("click", hideModal);
cancelBtn.addEventListener("click", hideModal);

// =============================
// Display Payments
// =============================

let activeStatus = "All";
function displayPayments() {
    const term = (searchInput?.value || "").trim().toLowerCase();
    const displayList = payments.filter(p => (activeStatus === "All" || p.status === activeStatus)
        && String(p.customer).toLowerCase().includes(term));
    paymentTable.innerHTML = "";

    if (displayList.length === 0) {
        paymentTable.innerHTML = `
            <tr>
                <td colspan="4" class="text-center p-8 text-gray-400">
                    No payments added yet.
                </td>
            </tr>
        `;
        return;
    }

    displayList.forEach(payment => {
        const statusColor = payment.status === "Paid" ? "bg-green-600" : "bg-yellow-600";
        paymentTable.innerHTML += `
            <tr class="border-t border-[#403327]">
                <td class="p-5">${escapePayment(payment.customer)}</td>
                <td class="p-5">${escapePayment(payment.room)}</td>
                <td class="p-5">₹${parseFloat(payment.amount).toLocaleString('en-IN')}</td>
                <td class="p-5">
                    <div class="flex items-center gap-3">
                        <span class="${statusColor} px-4 py-1 rounded-full">
                            ${escapePayment(payment.status)}
                        </span>
                        <button class="text-[#C8A96A] hover:text-white text-sm" onclick="editPayment('${payment.id}')">
                            <i class="fa-solid fa-pen-to-square mr-1"></i>Edit
                        </button>
                        <button class="text-red-400 hover:text-red-300 text-sm" onclick="deletePayment('${payment.id}')">
                            <i class="fa-solid fa-trash mr-1"></i>Delete
                        </button>
                    </div>
                </td>
            </tr>
        `;
    });
}

// =============================
// Edit Payment
// =============================

function editPayment(id) {
    const paymentIndex = payments.findIndex(p => p.id === id);
    if (paymentIndex === -1) return;

    const payment = payments[paymentIndex];
    editingId = id;
    customer.value = payment.customer;
    room.value = payment.room;
    amount.value = payment.amount;
    paymentDate.value = payment.paymentDate || new Date().toISOString().split('T')[0];
    status.value = payment.status;
    
    document.querySelector('.flex.justify-between.items-center h2').textContent = "Edit Payment";
    saveBtn.textContent = "Update Payment";
    modal.classList.remove("hidden");
}

// =============================
// Delete Payment
// =============================

function deletePayment(id) {
    if (confirm("Are you sure you want to delete this payment?")) {
        payments = payments.filter(p => p.id !== id);
        savePayments();
    }
}

// =============================
// Search Payments
// =============================

function searchPayments() { displayPayments(); }

// =============================
// Filter by Status
// =============================

function filterByStatus(selectedStatus) { activeStatus = selectedStatus; displayPayments(); }

// =============================
// Add or Update Payment
// =============================

saveBtn.addEventListener("click", () => {
    if (
        customer.value === "" ||
        room.value === "" ||
        !Number.isFinite(Number(amount.value)) || Number(amount.value) <= 0 ||
        paymentDate.value === ""
    ) {
        alert("Please fill all fields.");
        return;
    }

    if (editingId) {
        const paymentIndex = payments.findIndex(p => p.id === editingId);
        if (paymentIndex !== -1) {
            payments[paymentIndex] = {
                id: editingId,
                customer: customer.value,
                room: room.value,
                amount: amount.value,
                paymentDate: paymentDate.value,
                status: status.value
            };
        }
    } else {
        const payment = {
            id: generateId(),
            customer: customer.value,
            room: room.value,
            amount: amount.value,
            paymentDate: paymentDate.value,
            status: status.value
        };
        payments.push(payment);
    }

    savePayments();

    customer.value = "";
    room.value = "";
    amount.value = "";
    paymentDate.value = new Date().toISOString().split('T')[0];
    status.value = "Paid";
    editingId = null;
    saveBtn.textContent = "Add Payment";
    document.querySelector('.flex.justify-between.items-center h2').textContent = "Add Payment";

    hideModal();
});

// =============================
// Search Event Listener
// =============================

if (searchInput) {
    searchInput.addEventListener("input", searchPayments);
}

// =============================
// Close Modal on Outside Click
// =============================

window.addEventListener("click", (e) => {
    if (e.target === modal) {
        hideModal();
    }
});

// =============================
// Load Payments
// =============================

displayPayments();
updateSummaryCards();