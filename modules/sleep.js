// FULL PREMIUM UPDATED modules/sleep.js
// OBJECT STORAGE VERSION
// AWS SAFE
// MODERN SLEEP TRACKER
// PREMIUM EDIT MODAL
// TIMESTAMP + RECENT FIRST

import {
  addModuleEntry,
  getModuleData,
  deleteModuleEntry,
  updateModuleEntry
}
from './storage.js';

export async function renderSleep(container){

  let data =
  await getModuleData(
    'sleep'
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

        Sleep Tracker

      </h2>

      <div class="form-grid">

        <input
          type="time"
          id="sleepTime"
        >

        <input
          type="time"
          id="wakeTime"
        >

        <select id="sleepQuality">

          <option>Excellent</option>
          <option>Good</option>
          <option>Average</option>
          <option>Poor</option>

        </select>

        <button id="saveSleep">

          Save Sleep

        </button>

      </div>

    </div>

    <!-- DASHBOARD -->

    <div class="dashboard-grid">

      <div class="card stats-card">

        <h3>

          Sleep Logs

        </h3>

        <h1>

          ${filteredData.length}

        </h1>

      </div>

      <div class="card stats-card">

        <h3>

          Average Sleep

        </h3>

        <h1 id="avgSleep">

          0 hrs

        </h1>

      </div>

      <div class="card stats-card">

        <h3>

          Best Quality

        </h3>

        <h1 id="bestSleep">

          -

        </h1>

      </div>

    </div>

    <!-- TABLE -->

    <div class="card">

      <h2>

        Sleep Entries

      </h2>

      <table>

        <thead>

          <tr>

            <th>Sleep</th>
            <th>Wake</th>
            <th>Hours</th>
            <th>Quality</th>
            <th>Time</th>
            <th>Action</th>

          </tr>

        </thead>

        <tbody id="sleepTable">

        </tbody>

      </table>

    </div>
  `;

  /* =========================
     TABLE
  ========================= */

  const table =
  document.getElementById(
    'sleepTable'
  );

  let totalHours = 0;

  let bestSleep = '-';

  [...filteredData]

  .sort((a,b)=>b.id-a.id)

  .forEach(item=>{

    const sleep =
      item.sleepTime || '';

    const wake =
      item.wakeTime || '';

    const quality =
      item.quality || '-';

    const hours =
      Number(item.hours) || 0;

    totalHours += hours;

    if(
      quality === 'Excellent'
    ){

      bestSleep = 'Excellent';
    }

    table.innerHTML += `

      <tr>

        <td>

          ${sleep}

        </td>

        <td>

          ${wake}

        </td>

        <td>

          ${hours} hrs

        </td>

        <td>

          ${quality}

        </td>

        <td>

          ${item.timestamp || ''}

        </td>

        <td>

          <button
            class="edit-btn"
            onclick="editSleep(${item.id})"
          >

            Edit

          </button>

          <button
            class="delete-btn"
            onclick="deleteSleep(${item.id})"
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

  const avgSleep =

    filteredData.length

    ?

    (
      totalHours /
      filteredData.length
    ).toFixed(1)

    :

    0;

  document.getElementById(
    'avgSleep'
  ).innerText =
    `${avgSleep} hrs`;

  document.getElementById(
    'bestSleep'
  ).innerText =
    bestSleep;

  /* =========================
     SAVE
  ========================= */

  document.getElementById(
    'saveSleep'
  ).onclick = async ()=>{

    const sleepTime =
      document.getElementById(
        'sleepTime'
      ).value;

    const wakeTime =
      document.getElementById(
        'wakeTime'
      ).value;

    const quality =
      document.getElementById(
        'sleepQuality'
      ).value;

    if(
      !sleepTime ||
      !wakeTime
    ){

      return;
    }

    /* HOURS */

    const sleepDate =
      new Date(
        `2000-01-01T${sleepTime}`
      );

    let wakeDate =
      new Date(
        `2000-01-01T${wakeTime}`
      );

    if(wakeDate < sleepDate){

      wakeDate.setDate(
        wakeDate.getDate() + 1
      );
    }

    const diffMs =
      wakeDate - sleepDate;

    const hours =
      (
        diffMs /
        (1000 * 60 * 60)
      ).toFixed(1);

    /* ENTRY */

    const entry = {

      id:Date.now(),

      sleepTime,

      wakeTime,

      quality,

      hours,

      date:selectedDate,

      timestamp:
      new Date()
      .toLocaleTimeString([],{

        hour:'2-digit',

        minute:'2-digit'
      })
    };

    await addModuleEntry(
      'sleep',
      entry
    );

    renderSleep(container);
  };

  /* =========================
     DELETE
  ========================= */

  window.deleteSleep =
async(id)=>{

  const modal =
  document.createElement('div');

  modal.className =
    'delete-modal-overlay';

  modal.innerHTML = `

    <div class="delete-modal">

      <div class="delete-icon">

        🌙

      </div>

      <h2>

        Delete Sleep Record?

      </h2>

      <p>

        This sleep entry will be removed permanently.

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
      'sleep',
      id
    );

    modal.remove();

    renderSleep(container);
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

  window.editSleep = (id)=>{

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

          Edit Sleep Entry

        </h2>

        <input
          type="time"
          id="editSleepTime"
          value="${entry.sleepTime}"
        >

        <input
          type="time"
          id="editWakeTime"
          value="${entry.wakeTime}"
        >

        <select id="editQuality">

          <option
            ${entry.quality === 'Excellent' ? 'selected' : ''}
          >
            Excellent
          </option>

          <option
            ${entry.quality === 'Good' ? 'selected' : ''}
          >
            Good
          </option>

          <option
            ${entry.quality === 'Average' ? 'selected' : ''}
          >
            Average
          </option>

          <option
            ${entry.quality === 'Poor' ? 'selected' : ''}
          >
            Poor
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

      entry.sleepTime =
        document.getElementById(
          'editSleepTime'
        ).value;

      entry.wakeTime =
        document.getElementById(
          'editWakeTime'
        ).value;

      entry.quality =
        document.getElementById(
          'editQuality'
        ).value;

      /* RECALCULATE HOURS */

      const sleepDate =
        new Date(
          `2000-01-01T${entry.sleepTime}`
        );

      let wakeDate =
        new Date(
          `2000-01-01T${entry.wakeTime}`
        );

      if(wakeDate < sleepDate){

        wakeDate.setDate(
          wakeDate.getDate() + 1
        );
      }

      const diffMs =
        wakeDate - sleepDate;

      entry.hours =
        (
          diffMs /
          (1000 * 60 * 60)
        ).toFixed(1);

      await updateModuleEntry(
        'sleep',
        entry
      );

      modal.remove();

      renderSleep(container);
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