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
// Generate Temporary PIN
// -------------------------------

const generatePin = () => {
    return Math.floor(100000 + Math.random() * 900000);
};


// -------------------------------
// Show / Hide PIN
// -------------------------------



// -------------------------------
// Display Customers
// -------------------------------

const displayCustomers = () => {

    table.innerHTML = "";

    const customers =
        JSON.parse(localStorage.getItem("customers")) || [];

    customers.forEach((customer, index) => {

        table.innerHTML += `

<tr class="border-t border-[#403327] text-center">

    <td class="px-6 py-4">${customer.id}</td>

    <td class="px-6 py-4">${customer.name}</td>

    <td class="px-6 py-4">${customer.room}</td>

    <td class="px-6 py-4">${customer.checkin}</td>

    <td class="px-6 py-4">

        <span id="pin-${index}">••••••</span>

        <button
            onclick="toggleCustomerPin(${index})"
            class="ml-3 text-[#C8A96A] hover:text-yellow-300 transition">

            <i class="fa-solid fa-eye"></i>

        </button>

    </td>

</tr>

`;

    });

};

const toggleCustomerPin = (index) => {

    const customers =
        JSON.parse(localStorage.getItem("customers")) || [];

    const span =
        document.getElementById(`pin-${index}`);

    if (span.innerText === "••••••") {

        span.innerText = customers[index].pin;

    } else {

        span.innerText = "••••••";

    }

};

displayCustomers();

// -------------------------------
// Register Customer
// -------------------------------

const registerCustomer = () => {

    const id = generateCustomerId();
    const pin = generatePin();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const checkin = document.getElementById("checkin").value;
    const room = document.getElementById("room").value;
    const address = document.getElementById("address").value.trim();

    const gender =
        document.querySelector('input[name="gender"]:checked');

    const file =
        document.getElementById("file");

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

    if (file.files.length === 0) {
        alert("Upload Government ID");
        return;
    }

    if (address === "") {
        alert("Enter Address");
        return;
    }

    // -------------------------------
    // Customer Object
    // -------------------------------

    const customer = {

        id,

        pin,

        name,

        email,

        phone,

        checkin,

        gender: gender.value,

        room,

        file: file.files[0].name,

        address

    };

    // -------------------------------
    // Save to Local Storage
    // -------------------------------

    const customers =
        JSON.parse(localStorage.getItem("customers")) || [];

    customers.push(customer);

    localStorage.setItem(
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
    document.getElementById("file").value = "";

    document
        .querySelectorAll('input[name="gender"]')
        .forEach(r => r.checked = false);

    // -------------------------------
    // New Customer ID & PIN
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