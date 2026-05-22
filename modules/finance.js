// FULL FINAL WORKING modules/finance.js
// COMPLETE STABLE VERSION
// FIXED:
// ✅ Finance health
// ✅ Savings categories
// ✅ Working add/edit/delete
// ✅ Working totals
// ✅ Working balance
// ✅ Latest first
// ✅ Monthly filtering
// ✅ Notes + timestamps
// ✅ AWS compatible
// ✅ Broken rows ignored

import {
  addModuleEntry,
  getModuleData,
  deleteModuleEntry,
  updateModuleEntry
}
from './storage.js';

import {
  createFinanceChart
}
from '../charts/charts.js';

export async function renderFinance(container){

  /* =========================
     GET DATA
  ========================= */

  let allData =
  await getModuleData(
    'expense'
  );

  /* =========================
     CLEAN BROKEN DATA
  ========================= */

  allData = allData.filter(item=>{

    return (

      item &&

      typeof item === 'object' &&

      typeof item.field1 === 'string'
    );
  });

  /* =========================
     DATE
  ========================= */

  const selectedDate =

    localStorage.getItem(
      'selectedDate'
    )

    ||

    new Date()
    .toISOString()
    .split('T')[0];

  const selectedMonth =
    selectedDate.slice(0,7);

  /* =========================
   FILTER MONTH
========================= */

const data =

  allData.filter(item=>{

    if(!item.date){

      return false;
    }

    return (

      item.date.startsWith(
        selectedMonth
      )
    );
  });
  /* =========================
     HTML
  ========================= */

  container.innerHTML = `

    <!-- FORM -->

    <div class="card">

      <h2>

        Financial Intelligence

      </h2>

      <div class="form-grid">

        <select id="financeType">

          <option value="Income">
            Income
          </option>

          <option
            value="Expense"
            selected
          >
            Expense
          </option>

          <option value="Savings">
            Savings
          </option>

        </select>

        <select id="financeCategory">

        </select>

        <input
          type="number"
          id="financeAmount"
          placeholder="Amount (€)"
        >

        <input
          type="text"
          id="financeNote"
          placeholder="Where / Note"
        >

        <button id="saveFinance">

          Save Entry

        </button>

      </div>

    </div>

    <!-- STATS -->

    <div class="dashboard-grid">

      <div class="card">

        <h3>Total Income</h3>

        <h1 id="incomeTotal">
          €0
        </h1>

      </div>

      <div class="card">

        <h3>Total Expenses</h3>

        <h1 id="expenseTotal">
          €0
        </h1>

      </div>

      <div class="card">

        <h3>Total Savings</h3>

        <h1 id="savingsTotal">
          €0
        </h1>

      </div>

      <div class="card">

        <h3>Available Balance</h3>

        <h1 id="balanceTotal">
          €0
        </h1>

      </div>

      <div class="card">

        <h3>Finance Health</h3>

        <h1 id="financeHealth">
          0%
        </h1>

      </div>

    </div>

    <!-- CHART -->

    <div class="card big-chart analytics-hero">

        <!-- PREMIUM CHARTS -->

        <div class="card premium-chart-wrapper">

            <div id="financeChart"></div>

        </div>

    </div>

    <!-- TABLE -->

    <div class="card">

      <table>

        <thead>

          <tr>

            <th>Date</th>
            <th>Type</th>
            <th>Category</th>
            <th>Amount</th>
            <th>Note</th>
            <th>Action</th>

          </tr>

        </thead>

        <tbody id="financeTable"></tbody>

      </table>

    </div>
  `;

  /* =========================
     CATEGORY MAP
  ========================= */

  const categoryMap = {

    Income:[

      'Salary',
      'Freelance',
      'Investment',
      'Bonus',
      'Gift'
    ],

    Expense:[

      'Food',
      'Travel',
      'Shopping',
      'Bills',
      'Entertainment',
      'Rent',
      'Health',
      'Transport'
    ],

    Savings:[

      'Emergency Fund',
      'Vacation',
      'Retirement',
      'House',
      'Investment',
      'Stocks',
      'Crypto',
      'Mutual Funds',
      'Gold',
      'Fixed Deposit',
      'Education',
      'Business'
    ]
  };

  /* =========================
     ELEMENTS
  ========================= */

  const typeSelect =
  document.getElementById(
    'financeType'
  );

  const categorySelect =
  document.getElementById(
    'financeCategory'
  );

  const table =
  document.getElementById(
    'financeTable'
  );

  /* =========================
     UPDATE CATEGORY
  ========================= */

  function updateCategories(){

    categorySelect.innerHTML = '';

    categoryMap[
      typeSelect.value
    ].forEach(cat=>{

      categorySelect.innerHTML += `

        <option value="${cat}">
          ${cat}
        </option>
      `;
    });
  }

  updateCategories();

  typeSelect.addEventListener(
    'change',
    updateCategories
  );

  /* =========================
     TOTALS
  ========================= */

  let income = 0;
  let expense = 0;
  let savings = 0;

  /* =========================
     TABLE
  ========================= */

  [...data]

  .sort((a,b)=>b.id-a.id)

  .forEach(item=>{

    const type =
      item.type || 'Expense';

    const category =
      item.field1 || '-';

    const amount =
      Number(item.field2) || 0;

    /* TOTALS */

    if(type === 'Income'){

      income += amount;
    }

    else if(type === 'Savings'){

      savings += amount;
    }

    else{

      expense += amount;
    }

    /* TABLE */

    table.innerHTML += `

      <tr>

        <td>

          ${item.date || '-'}

          <br>

          <small>

            ${item.timestamp || ''}

          </small>

        </td>

        <td>

          ${type}

        </td>

        <td>

          ${category}

        </td>

        <td>

          €${amount}

        </td>

        <td>

          ${item.note || '-'}

        </td>

        <td>

          <button
            class="edit-btn"
            onclick="editFinance(${item.id})"
          >
            Edit
          </button>

          <button
            class="delete-btn"
            onclick="deleteFinance(${item.id})"
          >
            Delete
          </button>

        </td>

      </tr>
    `;
  });

  /* =========================
     BALANCE
  ========================= */

  const balance =

    income -
    expense -
    savings;

  /* =========================
     FINANCE HEALTH
  ========================= */

  const financeHealth =

    income > 0

    ?

    Math.min(

      Math.round(

        (
          (income - expense) /
          income
        ) * 100
      ),

      100
    )

    :

    0;

  /* =========================
     UPDATE UI
  ========================= */

  document.getElementById(
    'incomeTotal'
  ).innerText =
    `€${income}`;

  document.getElementById(
    'expenseTotal'
  ).innerText =
    `€${expense}`;

  document.getElementById(
    'savingsTotal'
  ).innerText =
    `€${savings}`;

  document.getElementById(
    'balanceTotal'
  ).innerText =
    `€${balance}`;

  document.getElementById(
    'financeHealth'
  ).innerText =
    `${financeHealth}%`;

  /* =========================
     SAVE
  ========================= */

  document.getElementById(
    'saveFinance'
  ).onclick = async ()=>{

    const amount =
      Number(

        document.getElementById(
          'financeAmount'
        ).value
      );

    if(!amount || amount <= 0){

      alert(
        'Enter valid amount'
      );

      return;
    }

    const newEntry = {

      id:Date.now(),

      type:
      typeSelect.value,

      field1:
      categorySelect.value,

      field2:amount,

      note:
      document.getElementById(
        'financeNote'
      ).value,

      month:selectedMonth,

      date:selectedDate,

      timestamp:
      new Date()
      .toLocaleTimeString()
    };

    await addModuleEntry(
      'expense',
      newEntry
    );

    renderFinance(container);
  };

  /* =========================
   PREMIUM DELETE MODAL
========================= */

window.deleteFinance =
async(id)=>{

  const modal =
  document.createElement('div');

  modal.className =
    'delete-modal-overlay';

  modal.innerHTML = `

    <div class="delete-modal">

      <div class="delete-icon">

        🗑️

      </div>

      <h2>

        Delete Entry?

      </h2>

      <p>

        This action cannot be undone.

      </p>

      <div class="delete-actions">

        <button
          class="cancel-delete-btn"
          id="cancelDelete"
        >

          Cancel

        </button>

        <button
          class="confirm-delete-btn"
          id="confirmDelete"
        >

          Delete

        </button>

      </div>

    </div>
  `;

  document.body.appendChild(
    modal
  );

  /* CANCEL */

  document.getElementById(
    'cancelDelete'
  ).onclick = ()=>{

    modal.remove();
  };

  /* DELETE */

  document.getElementById(
    'confirmDelete'
  ).onclick = async()=>{

    await deleteModuleEntry(
      'expense',
      id
    );

    modal.remove();

    renderFinance(container);
  };

  /* OUTSIDE CLICK */

  modal.onclick = (e)=>{

    if(e.target === modal){

      modal.remove();
    }
  };
};

  /* =========================
     EDIT
  ========================= */

  window.editFinance =
  async(id)=>{

    const entry =
      allData.find(
        d=>d.id === id
      );

    if(!entry) return;

    const modal =
    document.createElement(
      'div'
    );

    modal.className =
      'edit-modal-overlay';

    modal.innerHTML = `

      <div class="edit-modal">

        <h2>

          Edit Entry

        </h2>

        <select id="editType">

          <option
            value="Income"
            ${
              entry.type === 'Income'
              ? 'selected'
              : ''
            }
          >
            Income
          </option>

          <option
            value="Expense"
            ${
              entry.type === 'Expense'
              ? 'selected'
              : ''
            }
          >
            Expense
          </option>

          <option
            value="Savings"
            ${
              entry.type === 'Savings'
              ? 'selected'
              : ''
            }
          >
            Savings
          </option>

        </select>

        <select id="editCategory">

        </select>

        <input
          type="number"
          id="editAmount"
          value="${entry.field2}"
        >

        <input
          type="text"
          id="editNote"
          value="${entry.note || ''}"
        >

        <div class="edit-actions">

          <button id="saveEdit">
            Save Changes
          </button>

          <button id="cancelEdit">
            Cancel
          </button>

        </div>

      </div>
    `;

    document.body.appendChild(
      modal
    );

    const editType =
    document.getElementById(
      'editType'
    );

    const editCategory =
    document.getElementById(
      'editCategory'
    );

    function updateEditCategories(){

      editCategory.innerHTML = '';

      categoryMap[
        editType.value
      ].forEach(cat=>{

        editCategory.innerHTML += `

          <option
            value="${cat}"
            ${
              cat === entry.field1
              ? 'selected'
              : ''
            }
          >

            ${cat}

          </option>
        `;
      });
    }

    updateEditCategories();

    editType.addEventListener(
      'change',
      updateEditCategories
    );

    /* SAVE EDIT */

    document.getElementById(
      'saveEdit'
    ).onclick = async ()=>{

      entry.type =
        editType.value;

      entry.field1 =
        editCategory.value;

      entry.field2 =
        Number(

          document.getElementById(
            'editAmount'
          ).value
        );

      entry.note =
        document.getElementById(
          'editNote'
        ).value;

      await updateModuleEntry(
        'expense',
        entry
      );

      modal.remove();

      renderFinance(container);
    };

    /* CANCEL */

    document.getElementById(
      'cancelEdit'
    ).onclick = ()=>{

      modal.remove();
    };
  };

  /* =========================
     CHART
  ========================= */

  createFinanceChart(data);
}