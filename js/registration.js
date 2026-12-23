function escapeGuest(value) {
    const text = document.createElement("span");
    text.textContent = String(value ?? "");
    return text.innerHTML;
}

// ================================
// Hotel Staff Management - Lab 3
// Customer Registration
// ================================

// Elements
const registerBtn = document.getElementById("registerBtn");
const table = document.getElementById("customerTable");


// -------------------------------
// Generate Customer ID
// -------------------------------

const generateCustomerId = () => {
    return "CUS" + Math.floor(1000 + Math.random() * 9000);
};

// -------------------------------

// -------------------------------




// -------------------------------

// -------------------------------



// -------------------------------
// Display Customers
// -------------------------------

const displayCustomers = () => {

    table.innerHTML = "";

    const customers =
        JSON.parse(sessionStorage.getItem("customers")) || [];

    customers.forEach((customer, index) => {

        table.innerHTML += `

<tr class="border-t border-[#403327] text-center">

    <td class="px-6 py-4">${escapeGuest(customer.id)}</td>

    <td class="px-6 py-4">${escapeGuest(customer.name)}</td>

    <td class="px-6 py-4">${escapeGuest(customer.room)}</td>

    <td class="px-6 py-4">${escapeGuest(customer.checkin)}</td>

    

</tr>

`;

    });

};



displayCustomers();

// -------------------------------
// Register Customer
// -------------------------------

const registerCustomer = () => {

    const id = generateCustomerId();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const checkin = document.getElementById("checkin").value;
    const room = document.getElementById("room").value;
    const address = document.getElementById("address").value.trim();

    const gender =
        document.querySelector('input[name="gender"]:checked');



    // -------------------------------
    // Validation
    // -------------------------------

    if (name === "") {
        alert("Enter Customer Name");
        return;
    }

    if (!email.includes("@")) {
        alert("Enter Valid Email");
        return;
    }

    if (phone.length != 10) {
        alert("Enter Valid Mobile Number");
        return;
    }

    if (checkin === "") {
        alert("Select Check-in Date");
        return;
    }

    if (gender == null) {
        alert("Select Gender");
        return;
    }

    if (room === "") {
        alert("Select Room Type");
        return;
    }

    

    if (address === "") {
        alert("Enter Address");
        return;
    }

    // -------------------------------
    // Customer Object
    // -------------------------------

    const customer = { id, name, room, checkin };

    // -------------------------------
    // Save to Local Storage
    // -------------------------------

    const customers =
        JSON.parse(sessionStorage.getItem("customers")) || [];

    customers.push(customer);

    sessionStorage.setItem(
        "customers",
        JSON.stringify(customers)
    );

    // -------------------------------
    // Refresh Table
    // -------------------------------

    displayCustomers();

    // -------------------------------
    // Reset Form
    // -------------------------------

    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("phone").value = "";
    document.getElementById("checkin").value = "";
    document.getElementById("room").value = "";
    document.getElementById("address").value = "";

    document
        .querySelectorAll('input[name="gender"]')
        .forEach(r => r.checked = false);

    // -------------------------------
    
    // -------------------------------

   

    alert("Customer Registered Successfully!");

};

// -------------------------------
// Button Event
// -------------------------------

registerBtn.addEventListener(
    "click",
    registerCustomer
);