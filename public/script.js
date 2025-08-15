document.addEventListener('DOMContentLoaded', () => {
    const transactionForm = document.getElementById('transaction-form');
    const transactionsBody = document.getElementById('transactions-body');
    const totalIncomeEl = document.getElementById('total-income');
    const totalExpensesEl = document.getElementById('total-expenses');
    const netSavingsEl = document.getElementById('net-savings');

    // Fetch and render transactions on page load
    fetchTransactions();

    transactionForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const type = document.getElementById('type').value;
        const amount = parseFloat(document.getElementById('amount').value);
        const category = document.getElementById('category').value;
        const description = document.getElementById('description').value;
        const date = document.getElementById('date').value;

        const newTransaction = { type, amount, category, description, date };

        await fetch('/api/transactions', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newTransaction)
        });

        transactionForm.reset();
        fetchTransactions();
    });

    async function fetchTransactions() {
        const res = await fetch('/api/transactions');
        const transactions = await res.json();
        renderTransactions(transactions);
        updateSummary(transactions);
    }

    function renderTransactions(transactions) {
        transactionsBody.innerHTML = '';
        transactions.forEach(transaction => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${transaction.type}</td>
                <td>${transaction.amount}</td>
                <td>${transaction.category}</td>
                <td>${transaction.description || '-'}</td>
                <td>${transaction.date}</td>
            `;
            transactionsBody.appendChild(row);
        });
    }

    function updateSummary(transactions) {
        let totalIncome = 0;
        let totalExpenses = 0;

        transactions.forEach(t => {
            if (t.type === 'income') {
                totalIncome += t.amount;
            } else {
                totalExpenses += t.amount;
            }
        });

        const netSavings = totalIncome - totalExpenses;

        totalIncomeEl.textContent = totalIncome;
        totalExpensesEl.textContent = totalExpenses;
        netSavingsEl.textContent = netSavings;

        // Apply a style based on savings
        if (netSavings >= 0) {
            netSavingsEl.style.color = 'green';
        } else {
            netSavingsEl.style.color = 'red';
        }
    }
});