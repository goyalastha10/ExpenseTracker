
const transactionTitle = document.querySelector("#title");
const amount = document.querySelector("#amount");
const type = document.querySelector("#type");
const category = document.querySelector("#category");

const form = document.querySelector("#transactionForm");
const transactionList = document.querySelector("#transactionList");

const balance = document.querySelector("#balance");
const income = document.querySelector("#income");
const expenses = document.querySelector("#expense");

const search = document.querySelector("#search");
const filterType = document.querySelector("#filterType");

// Store transactions
let transactions = [];

// Add transaction
form.addEventListener("submit", function(e) {
    e.preventDefault();

    // Validate title
    if (transactionTitle.value.trim() === "") {
        alert("Please enter transaction title");
        return;
    }

    // Validate amount
    if (amount.value === "" || Number(amount.value) <= 0) {
        alert("Please enter a valid amount");
        return;
    }

    // Create transaction object
    const transaction = {
        id: Date.now(),
        title: transactionTitle.value.trim(),
        amount: Number(amount.value),
        type: type.value,
        category: category.value
    };

    // Add to array
    transactions.push(transaction);

    // Display transactions
    showTransactions();
    updatesummary();
    // Clear form
    form.reset();
});

// Display transactions
function showTransactions() {
    transactionList.innerHTML = "";

    transactions.forEach(item => {
        transactionList.innerHTML += `
            <div>
                <h3>${item.title}</h3>
                <p>₹${item.amount}</p>
                <p>${item.type}</p>
                <p>${item.category}</p>

                <button onclick="deleteTransaction(${item.id})">
                    Delete
                </button>
            </div>
            
        `;
    });
    transactionList.style.display = "flex";
transactionList.style.flexDirection = "column";
}

// Delete transaction
function deleteTransaction(id) {
    transactions = transactions.filter(item => item.id !== id);

    showTransactions();
    updatesummary();
}
function updatesummary(){
    totalIncome=0;
    totalExpenses=0;
    transactions.forEach(item=>{
        if(item.type=="income"){
            totalIncome+=item.amount;
        }
        else{
            totalExpenses+=item.amount;
        }
    })
    income.innerText = totalIncome;
    expenses.innerText = totalExpenses;
    balance.innerText = totalIncome - totalExpenses;   
    

}

