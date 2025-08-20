
let expenses = [];

const categoryIcons = {
    food: '🍕',
    transport: '🚗', 
    shopping: '🛍️',
    entertainment: '🎬',
    other: '📝'
};

const expenseForm = document.getElementById('expenseForm');
const descriptionInput = document.getElementById('description');
const amountInput = document.getElementById('amount');
const categorySelect = document.getElementById('category');
const expenseContainer = document.getElementById('expenseContainer');
const totalAmount = document.getElementById('totalAmount');
const totalCount = document.getElementById('totalCount');

expenseForm.addEventListener('submit', addExpense);

window.addEventListener('load', loadExpenses);

function addExpense(e) {
    e.preventDefault();
    
    const description = descriptionInput.value.trim();
    const amount = parseFloat(amountInput.value);
    const category = categorySelect.value;
    
    if (!description || !amount || !category) {
        alert('Please fill all fields!');
        return;
    }
    
    if (amount <= 0) {
        alert('Amount must be greater than 0!');
        return;
    }
    
    const expense = {
        id: Date.now(),
        description: description,
        amount: amount,
        category: category,
        date: new Date().toLocaleDateString()
    };
    
    expenses.push(expense);
    
    saveExpenses();
    
    displayExpenses();
    updateSummary();
    
    expenseForm.reset();
    
    alert('Expense added successfully!');
}

function displayExpenses() {
    if (expenses.length === 0) {
        expenseContainer.innerHTML = `
            <div class="no-expenses">
                <p>No expenses added yet. Add your first expense above!</p>
            </div>
        `;
        return;
    }
    
    const expenseHTML = expenses.map(expense => `
        <div class="expense-item">
            <div class="expense-info">
                <div class="expense-category">${categoryIcons[expense.category]}</div>
                <div class="expense-details">
                    <h4>${expense.description}</h4>
                    <p>${expense.category} • ${expense.date}</p>
                </div>
            </div>
            <div>
                <span class="expense-amount">₹${expense.amount}</span>
                <button class="delete-btn" onclick="deleteExpense(${expense.id})">
                    Delete
                </button>
            </div>
        </div>
    `).join('');
    
    expenseContainer.innerHTML = expenseHTML;
}

function deleteExpense(id) {
    if (confirm('Are you sure you want to delete this expense?')) {
        expenses = expenses.filter(expense => expense.id !== id);
        saveExpenses();
        displayExpenses();
        updateSummary();
    }
}

function updateSummary() {
    const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);
    const count = expenses.length;
    
    totalAmount.textContent = `₹${total.toFixed(2)}`;
    totalCount.textContent = count;
}

function saveExpenses() {
    try {
        localStorage.setItem('myExpenses', JSON.stringify(expenses));
    } catch (error) {
        console.log('Could not save expenses');
    }
}

function loadExpenses() {
    try {
        const savedExpenses = localStorage.getItem('myExpenses');
        if (savedExpenses) {
            expenses = JSON.parse(savedExpenses);
            displayExpenses();
            updateSummary();
        }
    } catch (error) {
        console.log('Could not load expenses');
        expenses = [];
    }
}

function getExpensesByCategory() {
    const categoryTotals = {};
    
    expenses.forEach(expense => {
        if (categoryTotals[expense.category]) {
            categoryTotals[expense.category] += expense.amount;
        } else {
            categoryTotals[expense.category] = expense.amount;
        }
    });
    
    return categoryTotals;
}


function clearAllExpenses() {
    if (confirm('Are you sure you want to delete ALL expenses?')) {
        expenses = [];
        saveExpenses();
        displayExpenses();
        updateSummary();
        alert('All expenses cleared!');
    }
}