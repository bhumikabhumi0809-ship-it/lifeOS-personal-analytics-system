// FULL PREMIUM UPDATED modules/productivity.js
// OBJECT STORAGE VERSION
// AWS SAFE
// PREMIUM EDIT MODAL
// TIMESTAMP + RECENT FIRST
// MODERN PRODUCTIVITY TRACKER

import {
  addModuleEntry,
  getModuleData,
  deleteModuleEntry,
  updateModuleEntry
}
from './storage.js';

export async function renderProductivity(container){

  let data =
  await getModuleData(
    'productivity'
  );

  /* =========================
     CLEAN DATA
  ========================= */

  data = data.filter(item=>{

    return (
      item &&
      typeof item === 'object'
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

  /* =========================
     FILTER DATE
  ========================= */

  const filteredData =

    data.filter(item=>{

      return (
        item.date ===
        selectedDate
      );
    });

  /* =========================
     HTML
  ========================= */

  container.innerHTML = `

    <!-- FORM -->

    <div class="card">

      <h2>

        Productivity Tracker

      </h2>

      <div class="form-grid">

        <select id="taskType">

          <option>Work</option>
          <option>Study</option>
          <option>Coding</option>
          <option>Reading</option>
          <option>Meeting</option>
          <option>Research</option>
          <option>Learning</option>
          <option>Project Work</option>

        </select>

        <input
          type="number"
          id="taskHours"
          placeholder="Hours"
        >

        <select id="focusLevel">

          <option>Low Focus</option>
          <option>Medium Focus</option>
          <option>High Focus</option>

        </select>

        <button id="saveProductivity">

          Save Entry

        </button>

      </div>

    </div>

    <!-- DASHBOARD -->

    <div class="dashboard-grid">

      <div class="card stats-card">

        <h3>

          Total Hours

        </h3>

        <h1 id="totalHours">

          0h

        </h1>

      </div>

      <div class="card stats-card">

        <h3>

          Tasks Logged

        </h3>

        <h1 id="tasksLogged">

          0

        </h1>

      </div>

      <div class="card stats-card">

        <h3>

          Focus Score

        </h3>

        <h1 id="focusScore">

          0%

        </h1>

      </div>

    </div>

    <!-- TABLE -->

    <div class="card">

      <h2>

        Productivity Entries

      </h2>

      <table>

        <thead>

          <tr>

            <th>Task</th>
            <th>Hours</th>
            <th>Focus</th>
            <th>Time</th>
            <th>Action</th>

          </tr>

        </thead>

        <tbody id="productivityTable">

        </tbody>

      </table>

    </div>
  `;

  /* =========================
     TABLE
  ========================= */

  const table =
  document.getElementById(
    'productivityTable'
  );

  let totalHours = 0;

  [...filteredData]

  .sort((a,b)=>b.id-a.id)

  .forEach(item=>{

    const hours =
      Number(item.hours) || 0;

    totalHours += hours;

    table.innerHTML += `

      <tr>

        <td>

          ${item.task || '-'}

        </td>

        <td>

          ${hours}h

        </td>

        <td>

          ${item.focus || '-'}

        </td>

        <td>

          ${item.timestamp || ''}

        </td>

        <td>

          <button
            class="edit-btn"
            onclick="editProductivity(${item.id})"
          >

            Edit

          </button>

          <button
            class="delete-btn"
            onclick="deleteProductivity(${item.id})"
          >

            Delete

          </button>

        </td>

      </tr>
    `;
  });

  /* =========================
     STATS
  ========================= */

  document.getElementById(
    'totalHours'
  ).innerText =
    `${totalHours}h`;

  document.getElementById(
    'tasksLogged'
  ).innerText =
    filteredData.length;

  let focusScore = 0;

  filteredData.forEach(item=>{

    if(item.focus === 'High Focus'){

      focusScore += 10;
    }

    else if(
      item.focus ===
      'Medium Focus'
    ){

      focusScore += 6;
    }

    else{

      focusScore += 3;
    }
  });

  focusScore = Math.min(
    focusScore,
    100
  );

  document.getElementById(
    'focusScore'
  ).innerText =
    `${focusScore}%`;

  /* =========================
     SAVE
  ========================= */

  document.getElementById(
    'saveProductivity'
  ).onclick = async ()=>{

    const entry = {

      id:Date.now(),

      task:
      document.getElementById(
        'taskType'
      ).value,

      hours:
      Number(
        document.getElementById(
          'taskHours'
        ).value
      ) || 0,

      focus:
      document.getElementById(
        'focusLevel'
      ).value,

      date:selectedDate,

      timestamp:
      new Date()
      .toLocaleTimeString([],{

        hour:'2-digit',

        minute:'2-digit'
      })
    };

    await addModuleEntry(
      'productivity',
      entry
    );

    renderProductivity(container);
  };

  /* =========================
     DELETE
  ========================= */

  window.deleteProductivity =
async(id)=>{

  const modal =
  document.createElement('div');

  modal.className =
    'delete-modal-overlay';

  modal.innerHTML = `

    <div class="delete-modal">

      <div class="delete-icon">

        ⚡

      </div>

      <h2>

        Delete Productivity Entry?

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

  document.getElementById(
    'cancelDelete'
  ).onclick = ()=>{

    modal.remove();
  };

  document.getElementById(
    'confirmDelete'
  ).onclick = async()=>{

    await deleteModuleEntry(
      'productivity',
      id
    );

    modal.remove();

    renderProductivity(container);
  };

  modal.onclick = (e)=>{

    if(e.target === modal){

      modal.remove();
    }
  };
};

  /* =========================
     PREMIUM EDIT MODAL
  ========================= */

  window.editProductivity = (id)=>{

    const entry =
    filteredData.find(
      item=>item.id === id
    );

    if(!entry){

      return;
    }

    const modal =
    document.createElement('div');

    modal.className =
      'edit-modal-overlay';

    modal.innerHTML = `

      <div class="edit-modal">

        <h2>

          Edit Productivity Entry

        </h2>

        <select id="editTask">

          <option
            ${entry.task === 'Work' ? 'selected' : ''}
          >
            Work
          </option>

          <option
            ${entry.task === 'Study' ? 'selected' : ''}
          >
            Study
          </option>

          <option
            ${entry.task === 'Coding' ? 'selected' : ''}
          >
            Coding
          </option>

          <option
            ${entry.task === 'Reading' ? 'selected' : ''}
          >
            Reading
          </option>

          <option
            ${entry.task === 'Meeting' ? 'selected' : ''}
          >
            Meeting
          </option>

          <option
            ${entry.task === 'Research' ? 'selected' : ''}
          >
            Research
          </option>

          <option
            ${entry.task === 'Learning' ? 'selected' : ''}
          >
            Learning
          </option>

          <option
            ${entry.task === 'Project Work' ? 'selected' : ''}
          >
            Project Work
          </option>

        </select>

        <input
          type="number"
          id="editHours"
          value="${entry.hours}"
        >

        <select id="editFocus">

          <option
            ${entry.focus === 'Low Focus' ? 'selected' : ''}
          >
            Low Focus
          </option>

          <option
            ${entry.focus === 'Medium Focus' ? 'selected' : ''}
          >
            Medium Focus
          </option>

          <option
            ${entry.focus === 'High Focus' ? 'selected' : ''}
          >
            High Focus
          </option>

        </select>

        <div class="edit-actions">

          <button id="saveEdit">

            Update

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

    /* SAVE */

    document.getElementById(
      'saveEdit'
    ).onclick = async ()=>{

      entry.task =
        document.getElementById(
          'editTask'
        ).value;

      entry.hours =
        Number(
          document.getElementById(
            'editHours'
          ).value
        ) || 0;

      entry.focus =
        document.getElementById(
          'editFocus'
        ).value;

      await updateModuleEntry(
        'productivity',
        entry
      );

      modal.remove();

      renderProductivity(container);
    };

    /* CANCEL */

    document.getElementById(
      'cancelEdit'
    ).onclick = ()=>{

      modal.remove();
    };

    /* OUTSIDE CLICK */

    modal.onclick = (e)=>{

      if(e.target === modal){

        modal.remove();
      }
    };
  };
}