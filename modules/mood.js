// FULL PREMIUM JOURNAL SYSTEM
// FINAL MODERN VERSION
// FILE TABLE + LETTER MODAL
// PREMIUM EDIT MODAL
// EDIT + UPDATE + AWS SAFE
// PREMIUM MOOD JOURNAL

import {
  addModuleEntry,
  getModuleData,
  deleteModuleEntry,
  updateModuleEntry
}
from './storage.js';

export async function renderMood(container){

  let data =
  await getModuleData(
    'mood'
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
     FILTERED
  ========================= */

/* =========================
   WEEKLY FILTER
========================= */

const selected =
  new Date(selectedDate);

const weekAgo =
  new Date(selected);

weekAgo.setDate(
  selected.getDate() - 6
);

const filteredData =

  data.filter(item=>{

    const itemDate =
      new Date(item.date);

    return (

      itemDate >= weekAgo &&

      itemDate <= selected
    );
  });

  /* =========================
     HTML
  ========================= */

  container.innerHTML = `

    <!-- FORM -->

    <div class="card">

      <h2>

        Mood Journal

      </h2>

      <div class="mood-form-grid">

        <!-- MOOD -->

        <select id="moodType">

          <option>😁 Happy</option>
          <option>😌 Calm</option>
          <option>🔥 Motivated</option>
          <option>💪 Productive</option>
          <option>🥳 Excited</option>
          <option>😍 Loved</option>
          <option>😴 Tired</option>
          <option>😔 Sad</option>
          <option>😡 Angry</option>
          <option>😰 Anxious</option>
          <option>😵 Stressed</option>
          <option>🤩 Inspired</option>

        </select>

        <!-- HEADING -->

        <input
          type="text"
          id="journalTitle"
          placeholder="Journal Heading"
        >

        <!-- JOURNAL -->

        <textarea
          id="moodNote"
          placeholder="Write your journal..."
        ></textarea>

        <!-- SAVE -->

        <button id="saveMood">

          Save Journal

        </button>

      </div>

    </div>

    <!-- JOURNAL FILES -->

    <div class="card">

      <div class="journal-header">

        <h2>

          Journal Files

        </h2>

        <span class="journal-count">

          ${filteredData.length} Files

        </span>

      </div>

      <div class="journal-table-wrapper">

        <table class="journal-table">

          <thead>

            <tr>

              <th>Title</th>
              <th>Mood</th>
              <th>Date</th>
              <th>Time</th>
              <th>Actions</th>

            </tr>

          </thead>

          <tbody id="journalTableBody">

          </tbody>

        </table>

      </div>

    </div>
  `;

  /* =========================
     TABLE
  ========================= */

  const tableBody =
  document.getElementById(
    'journalTableBody'
  );

  [...filteredData]

  .sort((a,b)=>b.id-a.id)

  .forEach(item=>{

    tableBody.innerHTML += `

      <tr
        class="journal-row"
        onclick="openJournal(${item.id})"
      >

        <td class="journal-title-cell">

          <div class="journal-file-ui">

            <span class="file-icon">

              📄

            </span>

            <span>

              ${item.title || 'Untitled Journal'}

            </span>

          </div>

        </td>

        <td>

          ${item.mood}

        </td>

        <td>

          ${item.date}

        </td>

        <td>

          ${item.timestamp || ''}

        </td>

        <td>

          <div class="journal-actions">

            <button
              class="edit-btn"
              onclick="
                event.stopPropagation();
                editJournal(${item.id})
              "
            >

              Edit

            </button>

            <button
              class="delete-btn"
              onclick="
                event.stopPropagation();
                deleteMood(${item.id})
              "
            >

              Delete

            </button>

          </div>

        </td>

      </tr>
    `;
  });

  /* =========================
     SAVE
  ========================= */

  document.getElementById(
    'saveMood'
  ).onclick = async ()=>{

    const title =
    document.getElementById(
      'journalTitle'
    ).value.trim();

    const note =
    document.getElementById(
      'moodNote'
    ).value.trim();

    if(!title || !note){

      alert(
        'Please add heading and journal'
      );

      return;
    }

    const entry = {

      id:Date.now(),

      title,

      mood:
      document.getElementById(
        'moodType'
      ).value,

      note,

      date:selectedDate,

      timestamp:
      new Date()
      .toLocaleTimeString([],{

        hour:'2-digit',

        minute:'2-digit'
      })
    };

    await addModuleEntry(
      'mood',
      entry
    );

    renderMood(container);
  };

  /* =========================
     DELETE
  ========================= */

  window.deleteMood =
async(id)=>{

  const modal =
  document.createElement('div');

  modal.className =
    'delete-modal-overlay';

  modal.innerHTML = `

    <div class="delete-modal">

      <div class="delete-icon">

        💌

      </div>

      <h2>

        Delete Journal?

      </h2>

      <p>

        This journal entry will be permanently deleted.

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
      'mood',
      id
    );

    modal.remove();

    renderMood(container);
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

  window.editJournal = (id)=>{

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

          Edit Journal

        </h2>

        <select
          id="editMood"
          style="
            background:#ffffff;
            color:#111827;
            border:1px solid rgba(15,23,42,0.08);
          "
        >

          <option
            ${entry.mood === '😁 Happy' ? 'selected' : ''}
          >
            😁 Happy
          </option>

          <option
            ${entry.mood === '😌 Calm' ? 'selected' : ''}
          >
            😌 Calm
          </option>

          <option
            ${entry.mood === '🔥 Motivated' ? 'selected' : ''}
          >
            🔥 Motivated
          </option>

          <option
            ${entry.mood === '💪 Productive' ? 'selected' : ''}
          >
            💪 Productive
          </option>

          <option
            ${entry.mood === '🥳 Excited' ? 'selected' : ''}
          >
            🥳 Excited
          </option>

          <option
            ${entry.mood === '😍 Loved' ? 'selected' : ''}
          >
            😍 Loved
          </option>

          <option
            ${entry.mood === '😴 Tired' ? 'selected' : ''}
          >
            😴 Tired
          </option>

          <option
            ${entry.mood === '😔 Sad' ? 'selected' : ''}
          >
            😔 Sad
          </option>

          <option
            ${entry.mood === '😡 Angry' ? 'selected' : ''}
          >
            😡 Angry
          </option>

          <option
            ${entry.mood === '😰 Anxious' ? 'selected' : ''}
          >
            😰 Anxious
          </option>

          <option
            ${entry.mood === '😵 Stressed' ? 'selected' : ''}
          >
            😵 Stressed
          </option>

          <option
            ${entry.mood === '🤩 Inspired' ? 'selected' : ''}
          >
            🤩 Inspired
          </option>

        </select>

        <input
          type="text"
          id="editTitle"
          value="${entry.title}"
          placeholder="Journal Heading"
          style="
            background:#ffffff;
            color:#111827;
            border:1px solid rgba(15,23,42,0.08);
          "
        >

        <textarea
          id="editNote"
          placeholder="Edit your journal..."
          style="
            min-height:220px;
            resize:none;
            padding:18px;
            border:none;
            border-radius:18px;
            background:#ffffff;
            color:#111827;
            border:1px solid rgba(15,23,42,0.08);
            font-size:15px;
            line-height:1.7;
            outline:none;
          "
        >${entry.note}</textarea>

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

      entry.mood =
        document.getElementById(
          'editMood'
        ).value;

      entry.title =
        document.getElementById(
          'editTitle'
        ).value.trim();

      entry.note =
        document.getElementById(
          'editNote'
        ).value.trim();

      await updateModuleEntry(
        'mood',
        entry
      );

      modal.remove();

      renderMood(container);
    };

    /* CANCEL */

    document.getElementById(
      'cancelEdit'
    ).onclick = ()=>{

      modal.remove();
    };

    /* OUTSIDE CLICK */

    modal.onclick = (e)=>{

      if(
        e.target === modal
      ){

        modal.remove();
      }
    };
  };

  /* =========================
     OPEN LETTER
  ========================= */

  window.openJournal = (id)=>{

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
      'journal-modal-overlay';

    modal.innerHTML = `

      <div class="journal-letter">

        <!-- CLOSE -->

        <button
          class="close-letter"
          id="closeJournal"
        >

          ✕

        </button>

        <!-- TOP -->

        <div class="letter-header">

          <div class="letter-mood">

            ${entry.mood}

          </div>

          <h1>

            ${entry.title}

          </h1>

          <p>

            ${entry.date}
            •
            ${entry.timestamp}

          </p>

        </div>

        <!-- PAPER -->

        <div class="letter-paper">

          <div class="paper-stickers">

            🌸 ✨ 💌 ☁️ 🦋

          </div>

          <div class="letter-lines">

            <div class="letter-content">

              ${entry.note.replace(/\n/g,'<br>')}

            </div>

          </div>

        </div>

      </div>
    `;

    document.body.appendChild(
      modal
    );

    /* CLOSE BUTTON */

    document.getElementById(
      'closeJournal'
    ).onclick = ()=>{

      modal.remove();
    };

    /* OUTSIDE CLICK */

    modal.onclick = (e)=>{

      if(
        e.target === modal
      ){

        modal.remove();
      }
    };
  };
}