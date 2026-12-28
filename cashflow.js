// Select the transaction table body
const output = document.getElementById('output');

// Select form input elements
const type = document.getElementById('type');
const name = document.getElementById('name');
const amount = document.getElementById('amount');

// Select income and expense category containers
const exp = document.getElementById('exp');
const inc = document.getElementById('inc');

// Select income and expense category dropdowns
const incCat = document.getElementById('incCat');
const expCat = document.getElementById('expCat');

// Select form and form buttons
const form = document.getElementById('form');
const toggleBtn = document.getElementById('toggleBtn');
const cancelBtn = document.getElementById('cancelBtn');

// Select financial summary elements
const totalIncome = document.getElementById('totalIncome');
const totalExpense = document.getElementById('totalExpense');
const netBalance = document.getElementById('netBalance');

// Select transaction count element
const transactionCount = document.getElementById('transactionCount');

// 2. CREATE AN ARRAY TO STORE TRANSACTIONS
//This array will temporarily store all transactions.
// Each transaction will be stored as an object.

let transactions = [];


// ============================================
// 3. FORMAT CURRENCY
// ============================================

// This function converts numbers into Nigerian Naira format.
// Example: 50000 becomes ₦50,000.00

function formatCurrency(value) {

    return new Intl.NumberFormat('en-NG', {
        style: 'currency',
        currency: 'NGN'
    }).format(value);

}

// 4. TOGGLE FORM VISIBILITY: Display or hide the transaction form when the button is clicked.

toggleBtn.addEventListener('click', function(event){

    if(form.classList.contains('hide')){

        form.classList.remove('hide');
        form.classList.add('show');

        toggleBtn.textContent = 'Hide form';

    }else{

        form.classList.remove('show');
        form.classList.add('hide');

        toggleBtn.textContent = '+ Add Transaction';

    }

});


// 5. DISPLAY INCOME OR EXPENSE CATEGORY: Listen for changes in the cashflow type dropdown.

type.addEventListener('change', ()=>{

    const typeValue = type.value;

    if (typeValue == 'income') {

        // Show income category
        inc.classList.remove('hide');
        inc.classList.add('show');

        // Hide expense category
        exp.classList.add('hide');
        exp.classList.remove('show');

    }else if(typeValue == 'expense'){

        // Show expense category
        exp.classList.remove('hide');
        exp.classList.add('show');

        // Hide income category
        inc.classList.add('hide');
        inc.classList.remove('show');

    }

});


// ============================================
// 6. HANDLE FORM SUBMISSION: Listen for the form submission event.
// ============================================

form.addEventListener('submit', function(event){

    // Prevent the browser from refreshing the page.
    event.preventDefault();

    // Get the values entered by the user.
    const transactionName = name.value.trim();

    const transactionType = type.value;

    const transactionAmount = Number(amount.value);

    // Validate transaction name.
    if(transactionName === ''){

        alert('Please enter a transaction name.');

        return;

    }

    // Validate transaction amount.
    if(!Number.isFinite(transactionAmount) || transactionAmount <= 0){

        alert('Please enter a valid amount greater than zero.');

        return;

    }


    // 7. GET THE SELECTED CATEGORY: If the user selects income, get the income category. Otherwise, get the expense category.
 
    const cat = transactionType == 'income'
        ? incCat.value
        : expCat.value;

    // 8. CREATE A TRANSACTION OBJECT: An object allows us to store related transaction information.
 
    const transaction = {

        id: Date.now(),

        name: transactionName,

        type: transactionType,

        category: cat,

        amount: transactionAmount

    };

    // 9. ADD TRANSACTION TO THE ARRAY: The push() method adds a new transaction to the array.

    transactions.push(transaction);

    // ========================================
    // 10. DISPLAY TRANSACTIONS: Call the function responsible for displaying all transactions in the HTML table.

    displayTransactions();


    // ========================================
    // 11. UPDATE FINANCIAL SUMMARY
    // ========================================

    // Recalculate income, expenses and balance
    // whenever a new transaction is added.

    calculateSummary();


    // ========================================
    // 12. RESET FORM
    // ========================================

    // Clear the input fields after submission.

    form.reset();

    // Display the correct category after resetting.
    showCategory();

});


// ============================================
// 13. DISPLAY TRANSACTIONS IN THE TABLE
// ============================================

function displayTransactions(){

    // Clear the table before displaying transactions.
    // This prevents duplicate rows when the function runs again.

    output.innerHTML = '';

    // Check whether the transaction array is empty.

    if(transactions.length === 0){

        const tr = document.createElement('tr');

        tr.innerHTML = `
            <td colspan="5" class="empty-state">
                No transactions recorded yet.
            </td>
        `;

        output.append(tr);

        return;

    }


    // Loop through the transactions array.
    // Each transaction will be displayed as a table row.

    transactions.forEach(function(transaction){

        const tr = document.createElement('tr');

        // Create table cells for transaction details.

        const nameCell = document.createElement('td');

        nameCell.textContent = transaction.name;


        const typeCell = document.createElement('td');

        typeCell.textContent = transaction.type;


        const categoryCell = document.createElement('td');

        categoryCell.textContent = transaction.category;


        const amountCell = document.createElement('td');

        amountCell.textContent = formatCurrency(transaction.amount);


        // Apply different colours to income and expenses.

        if(transaction.type === 'income'){

            amountCell.classList.add('income-amount');

        }else{

            amountCell.classList.add('expense-amount');

        }


        // ====================================
        // CREATE DELETE BUTTON
        // ====================================

        const actionCell = document.createElement('td');

        const deleteBtn = document.createElement('button');

        deleteBtn.textContent = 'Delete';

        deleteBtn.classList.add('delete-btn');


        // Listen for delete button click.

        deleteBtn.addEventListener('click', function(){

            deleteTransaction(transaction.id);

        });


        actionCell.append(deleteBtn);


        // Add all table cells to the table row.

        tr.append(
            nameCell,
            typeCell,
            categoryCell,
            amountCell,
            actionCell
        );


        // Add the completed row to the table body.

        output.append(tr);

    });

}


// ============================================
// 14. CALCULATE TOTAL INCOME AND EXPENSES
// ============================================

function calculateSummary(){

    // Create variables to store financial totals.

    let income = 0;

    let expense = 0;


    // Loop through all transactions.

    transactions.forEach(function(transaction){

        // Check whether the transaction is income or expense.

        if(transaction.type === 'income'){

            // Add the transaction amount to total income.

            income += transaction.amount;

        }else if(transaction.type === 'expense'){

            // Add the transaction amount to total expenses.

            expense += transaction.amount;

        }

    });


    // ========================================
    // CALCULATE NET BALANCE
    // ========================================

    // Net balance = Total Income - Total Expenses

    const balance = income - expense;


    // ========================================
    // DISPLAY FINANCIAL SUMMARY
    // ========================================

    totalIncome.textContent = formatCurrency(income);

    totalExpense.textContent = formatCurrency(expense);

    netBalance.textContent = formatCurrency(balance);


    // Change balance colour depending on its value.

    if(balance < 0){

        netBalance.style.color = 'red';

    }else{

        netBalance.style.color = 'blue';

    }


    // ========================================
    // UPDATE TRANSACTION COUNT
    // ========================================

    // The length property returns the number of items in an array.

    transactionCount.textContent =
        transactions.length + ' Transactions';

}


// ============================================
// 15. DELETE A TRANSACTION
// ============================================

function deleteTransaction(id){

    // The filter() method creates a new array
    // containing transactions that do not match the selected ID.

    transactions = transactions.filter(function(transaction){

        return transaction.id !== id;

    });


    // Refresh the transaction table.

    displayTransactions();


    // Recalculate the financial summary.

    calculateSummary();

}


// ============================================
// 16. SHOW THE CORRECT CATEGORY
// AFTER FORM RESET
// ============================================

function showCategory(){

    if(type.value === 'income'){

        inc.classList.remove('hide');
        inc.classList.add('show');

        exp.classList.add('hide');
        exp.classList.remove('show');

    }else{

        exp.classList.remove('hide');
        exp.classList.add('show');

        inc.classList.add('hide');
        inc.classList.remove('show');

    }

}


// ============================================
// 17. CANCEL FORM
// ============================================

cancelBtn.addEventListener('click', function(){

    // Clear all form fields.

    form.reset();

    // Display the appropriate category.

    showCategory();

    // Hide the form.

    form.classList.remove('show');
    form.classList.add('hide');

    toggleBtn.textContent = '+ Add Transaction';

});


// ============================================
// 18. INITIAL DASHBOARD DISPLAY
// ============================================

// Display an empty transaction message when the page loads.

displayTransactions();

// Display zero financial totals when the page loads.

calculateSummary();

// Display the correct category when the page loads.

showCategory();
