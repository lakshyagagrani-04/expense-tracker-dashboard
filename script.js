const form = document.querySelector("#form");

const title = document.querySelector("#title");
const amount = document.querySelector("#amount");
const category = document.querySelector("#category");
const type = document.querySelector("#type");

const balanceEl = document.querySelector("#balance");
const incomeEl = document.querySelector("#income");
const expenseEl = document.querySelector("#expense");

const tbody = document.querySelector("#transactions");

const fill = document.querySelector(".fill");
const progressText = document.querySelector("#progressText");

let transactions =
JSON.parse(localStorage.getItem("transactions")) || [];

render();

form.addEventListener("submit", function(e){

    e.preventDefault();

    const transaction = {
        id: Date.now(),
        title: title.value,
        amount: Number(amount.value),
        category: category.value,
        type: type.value
    };

    transactions.push(transaction);

    save();
    render();

    form.reset();
});

function render(){

    tbody.innerHTML = "";

    let income = 0;
    let expense = 0;

    transactions.forEach(item => {

        if(item.type === "income"){
            income += item.amount;
        }else{
            expense += item.amount;
        }

        const tr = document.createElement("tr");

        tr.innerHTML = `
            <td>${item.title}</td>
            <td>${item.category}</td>
            <td class="${
                item.type === "income"
                ? "amount-income"
                : "amount-expense"
            }">
                ${item.type === "income" ? "+" : "-"}
                ₹${item.amount}
            </td>
            <td>
                <button
                class="delete"
                onclick="removeTransaction(${item.id})">
                X
                </button>
            </td>
        `;

        tbody.appendChild(tr);
    });

    balanceEl.textContent =
        `₹${income-expense}`;

    incomeEl.textContent =
        `₹${income}`;

    expenseEl.textContent =
        `₹${expense}`;

    let percent = income
        ? Math.min((expense/income)*100,100)
        : 0;

    fill.style.width = `${percent}%`;
    progressText.textContent =
        `${Math.round(percent)}% of income spent`;
}

function removeTransaction(id){

    transactions =
        transactions.filter(
            item => item.id !== id
        );

    save();
    render();
}

function save(){
    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );
}