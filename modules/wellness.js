// FULL PREMIUM FINAL modules/wellness.js
// ULTRA STABLE AWS + LOCAL VERSION
// AUTO MACROS + BETTER BMI + CLEAN UX
// FINAL POLISHED VERSION

import {
  addModuleEntry,
  getModuleData,
  deleteModuleEntry,
  updateModuleEntry
}
from './storage.js';

import {
  createWellnessChart
}
from '../charts/charts.js';

/* =========================
   FOOD DATA
========================= */

let foods = [];

async function loadFoods(){

  try{

    const res =
      await fetch(
        'data/foods.json'
      );

    foods =
      await res.json();
  }

  catch(error){

    console.log(
      'Food loading error',
      error
    );

    foods = [];
  }
}

/* =========================
   WELLNESS PAGE
========================= */

export async function renderWellness(container){

  await loadFoods();

  let allData =
  await getModuleData(
    'wellness'
  );

  /* =========================
     CLEAN DATA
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

  /* =========================
     FILTER
  ========================= */

  const data =

    allData.filter(item=>{

      return (
        item.date ===
        selectedDate
      );
    });

  /* =========================
     BMI STORAGE
  ========================= */

  const bmiData =

    JSON.parse(

      localStorage.getItem(
        'bmiData'
      )

      ||

      '{}'
    );

  const savedWeight =
    bmiData.weight || '';

  const savedHeight =
    bmiData.height || '';

  /* =========================
     TOTALS
  ========================= */

  let burnedCalories = 0;
  let consumedCalories = 0;
  let water = 0;

  let protein = 0;
  let carbs = 0;
  let fat = 0;

  /* =========================
     CALCULATE TOTALS
  ========================= */

  [...data]

  .sort((a,b)=>b.id-a.id)

  .forEach(item=>{

    const type =
      item.field1;

    const value =
      Number(item.field2) || 0;

    if(type === 'Food'){

      consumedCalories += value;

      protein +=
        Number(item.protein) || 0;

      carbs +=
        Number(item.carbs) || 0;

      fat +=
        Number(item.fat) || 0;
    }

    else if(type === 'Water'){

      water += value;
    }

    else{

      burnedCalories += value;
    }
  });

  /* =========================
     BMI
  ========================= */

  let bmi = null;

  let bmiStatus =
    'Not Calculated';

  let bmiClass =
    'bmi-neutral';

  if(savedWeight && savedHeight){

    bmi = (

      savedWeight /

      (
        (savedHeight / 100) *

        (savedHeight / 100)
      )

    ).toFixed(1);

    if(bmi < 18.5){

      bmiStatus =
        'Underweight';

      bmiClass =
        'bmi-warning';
    }

    else if(bmi < 25){

      bmiStatus =
        'Healthy';

      bmiClass =
        'bmi-success';
    }

    else if(bmi < 30){

      bmiStatus =
        'Overweight';

      bmiClass =
        'bmi-warning';
    }

    else{

      bmiStatus =
        'Obese';

      bmiClass =
        'bmi-danger';
    }
  }

  /* =========================
     HTML
  ========================= */

  container.innerHTML = `

    <div class="card">

      <h2>

        Wellness Tracker

      </h2>

      <div class="form-grid">

        <select id="wellnessType">

          <option value="Running">
            Running
          </option>

          <option value="Gym">
            Gym
          </option>

          <option value="Walking">
            Walking
          </option>

          <option value="Yoga">
            Yoga
          </option>

          <option value="Water">
            Water Intake
          </option>

          <option value="Food">
            Food Intake
          </option>

        </select>

        <input
          type="number"
          id="wellnessMinutes"
          placeholder="Minutes"
        >

        <input
          type="number"
          id="waterInput"
          placeholder="Liters"
          style="display:none"
        >

        <select
          id="foodSelect"
          style="display:none"
        ></select>

        <button id="saveWellness">

          Save Entry

        </button>

      </div>

    </div>

    <div class="dashboard-grid">

      <div class="card premium-health-card">

        <div class="health-header">

          <div>

            <h3>

              BMI Score

            </h3>

            <h1 id="bmiValue">

              ${bmi ? bmi : '--'}

            </h1>

            <p
              id="bmiStatus"
              class="${bmiClass}"
            >

              ${bmiStatus}

            </p>

          </div>

          <button id="refreshBMI">

            ↻

          </button>

        </div>

        <div class="bmi-inputs">

          <input
            type="number"
            id="weightInput"
            placeholder="Weight (kg)"
            value="${savedWeight}"
          >

          <input
            type="number"
            id="heightInput"
            placeholder="Height (cm)"
            value="${savedHeight}"
          >

          <button id="calculateBMI">

            Save BMI

          </button>

        </div>

      </div>

      <div class="card stats-card">

        <h3>

          Calories Burned

        </h3>

        <h1>

          ${Math.round(
            burnedCalories
          )} kcal

        </h1>

      </div>

      <div class="card stats-card">

        <h3>

          Calories Intake

        </h3>

        <h1>

          ${Math.round(
            consumedCalories
          )} kcal

        </h1>

      </div>

      <div class="card stats-card">

        <h3>

          Water Intake

        </h3>

        <h1>

          ${water.toFixed(1)} L

        </h1>

      </div>

    </div>

    <div class="card">

      <h2>

        Daily Macronutrients

      </h2>

      <div class="macro-grid">

        <div class="macro-card">

          <span>

            Protein

          </span>

          <h3>

            ${Math.round(protein)}g

          </h3>

        </div>

        <div class="macro-card">

          <span>

            Carbs

          </span>

          <h3>

            ${Math.round(carbs)}g

          </h3>

        </div>

        <div class="macro-card">

          <span>

            Fat

          </span>

          <h3>

            ${Math.round(fat)}g

          </h3>

        </div>

      </div>

    </div>

    <div class="card big-chart">

      <div id="wellnessChart"></div>

    </div>

    <div class="card">

      <h2>

        Food Entries

      </h2>

      <table>

        <thead>

          <tr>

            <th>Food</th>
            <th>Calories</th>
            <th>Macros</th>
            <th>Time</th>
            <th>Action</th>

          </tr>

        </thead>

        <tbody id="foodTable"></tbody>

      </table>

    </div>

    <div class="card">

      <h2>

        Workout Entries

        </h2>

      <table>

        <thead>

          <tr>

            <th>Workout</th>
            <th>Calories</th>
            <th>Minutes</th>
            <th>Time</th>
            <th>Action</th>

          </tr>

        </thead>

        <tbody id="workoutTable"></tbody>

      </table>

    </div>

    <div class="card">

      <h2>

        Water Entries

      </h2>

      <table>

        <thead>

          <tr>

            <th>Liters</th>
            <th>Time</th>
            <th>Action</th>

          </tr>

        </thead>

        <tbody id="waterTable"></tbody>

      </table>

    </div>
  `;

  const typeSelect =
  document.getElementById(
    'wellnessType'
  );

  const minutesInput =
  document.getElementById(
    'wellnessMinutes'
  );

  const waterInput =
  document.getElementById(
    'waterInput'
  );

  const foodSelect =
  document.getElementById(
    'foodSelect'
  );

  foodSelect.innerHTML = '';

  foods.forEach(food=>{

    foodSelect.innerHTML += `

      <option value="${food.name}">

        ${food.name}
        (${food.calories} kcal)

      </option>
    `;
  });

  typeSelect.addEventListener(

    'change',

    ()=>{

      const type =
        typeSelect.value;

      minutesInput.style.display =
        'block';

      waterInput.style.display =
        'none';

      foodSelect.style.display =
        'none';

      if(type === 'Water'){

        minutesInput.style.display =
          'none';

        waterInput.style.display =
          'block';
      }

      if(type === 'Food'){

        minutesInput.style.display =
          'none';

        foodSelect.style.display =
          'block';
      }
    }
  );

  typeSelect.dispatchEvent(
    new Event('change')
  );

  const foodTable =
  document.getElementById(
    'foodTable'
  );

  const workoutTable =
  document.getElementById(
    'workoutTable'
  );

  const waterTable =
  document.getElementById(
    'waterTable'
  );

  [...data]

  .sort((a,b)=>b.id-a.id)

  .forEach(item=>{

    const type =
      item.field1;

    const value =
      Number(item.field2) || 0;

    if(type === 'Food'){

      foodTable.innerHTML += `

        <tr>

          <td>

            ${item.foodName || '-'}

          </td>

          <td>

            ${value} kcal

          </td>

          <td>

            P:${Math.round(item.protein || 0)}g
            |
            C:${Math.round(item.carbs || 0)}g
            |
            F:${Math.round(item.fat || 0)}g

          </td>

          <td>

            ${item.timestamp || ''}

          </td>

          <td>

            <button
              class="edit-btn"
              onclick="editWellness(${item.id})"
            >

              Edit

            </button>

            <button
              class="delete-btn"
              onclick="deleteWellness(${item.id})"
            >

              Delete

            </button>

          </td>

        </tr>
      `;
    }

    else if(type === 'Water'){

      waterTable.innerHTML += `

        <tr>

          <td>

            ${value} L

          </td>

          <td>

            ${item.timestamp || ''}

          </td>

          <td>

            <button
              class="edit-btn"
              onclick="editWellness(${item.id})"
            >

              Edit

            </button>

            <button
              class="delete-btn"
              onclick="deleteWellness(${item.id})"
            >

              Delete

            </button>

          </td>

        </tr>
      `;
    }

    else{

      workoutTable.innerHTML += `

        <tr>

          <td>

            ${type}

          </td>

          <td>

            ${value} kcal

          </td>

          <td>

            ${item.minutes || 0}

          </td>

          <td>

            ${item.timestamp || ''}

          </td>

          <td>

            <button
              class="edit-btn"
              onclick="editWellness(${item.id})"
            >

              Edit

            </button>

            <button
              class="delete-btn"
              onclick="deleteWellness(${item.id})"
            >

              Delete

            </button>

          </td>

        </tr>
      `;
    }
  });

  document.getElementById(
    'calculateBMI'
  ).onclick = ()=>{

    const weight =
      Number(

        document.getElementById(
          'weightInput'
        ).value

      );

    const height =
      Number(

        document.getElementById(
          'heightInput'
        ).value

      );

    if(!weight || !height){

      return;
    }

    localStorage.setItem(

      'bmiData',

      JSON.stringify({

        weight,
        height
      })
    );

    renderWellness(container);
  };

  document.getElementById(
    'refreshBMI'
  ).onclick = ()=>{

    localStorage.removeItem(
      'bmiData'
    );

    renderWellness(container);
  };

  document.getElementById(
    'saveWellness'
  ).onclick = async ()=>{

    const type =
      typeSelect.value;

    let value = 0;

    let protein = 0;
    let carbs = 0;
    let fat = 0;

    let foodName = '';

    if(type === 'Water'){

      value =
        Number(
          waterInput.value
        ) || 0;
    }

    else if(type === 'Food'){

      const food =
        foods.find(
          f=>f.name === foodSelect.value
        );

      if(!food){

        return;
      }

      value =
        Number(food.calories) || 0;

      protein =
        Number(food.protein) || 0;

      carbs =
        Number(food.carbs) || 0;

      fat =
        Number(food.fat) || 0;

      foodName =
        food.name || '';
    }

    else{

      const mins =
        Number(
          minutesInput.value
        ) || 0;

      const calorieMap = {

        Running:10,
        Gym:8,
        Walking:5,
        Yoga:4
      };

      value =
        mins *
        calorieMap[type];
    }

    if(value <= 0){

      return;
    }

    const entry = {

      id:Date.now(),

      field1:type,

      field2:value,

      foodName,

      minutes:
      Number(
        minutesInput.value
      ) || 0,

      protein,

      carbs,

      fat,

      date:selectedDate,

      timestamp:
      new Date()
      .toLocaleTimeString()
    };

    await addModuleEntry(
      'wellness',
      entry
    );

    renderWellness(container);
  };

  window.deleteWellness =
async(id)=>{

  const modal =
  document.createElement('div');

  modal.className =
    'delete-modal-overlay';

  modal.innerHTML = `

    <div class="delete-modal">

      <div class="delete-icon">

        🏃

      </div>

      <h2>

        Delete Wellness Entry?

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
      'wellness',
      id
    );

    modal.remove();

    renderWellness(container);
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

  window.editWellness = (id)=>{

    const entry =
      allData.find(
        d=>d.id === id
      );

    if(!entry){

      return;
    }

    const modal =
    document.createElement('div');

    modal.className =
      'edit-modal-overlay';

    if(entry.field1 === 'Food'){

      modal.innerHTML = `

        <div class="edit-modal">

          <h2>

            Edit Food Entry

          </h2>

          <input
            type="text"
            id="editFoodName"
            value="${entry.foodName || ''}"
            placeholder="Food Name"
            style="
              background:#ffffff;
              color:#111827;
              border:1px solid rgba(15,23,42,0.08);
            "
          >

          <input
            type="number"
            id="editCalories"
            value="${entry.field2}"
            placeholder="Calories"
            style="
              background:#ffffff;
              color:#111827;
              border:1px solid rgba(15,23,42,0.08);
            "
          >

          <input
            type="number"
            id="editProtein"
            value="${entry.protein || 0}"
            placeholder="Protein"
            style="
              background:#ffffff;
              color:#111827;
              border:1px solid rgba(15,23,42,0.08);
            "
          >

          <input
            type="number"
            id="editCarbs"
            value="${entry.carbs || 0}"
            placeholder="Carbs"
            style="
              background:#ffffff;
              color:#111827;
              border:1px solid rgba(15,23,42,0.08);
            "
          >

          <input
            type="number"
            id="editFat"
            value="${entry.fat || 0}"
            placeholder="Fat"
            style="
              background:#ffffff;
              color:#111827;
              border:1px solid rgba(15,23,42,0.08);
            "
          >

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
    }

    else if(entry.field1 === 'Water'){

      modal.innerHTML = `

        <div class="edit-modal">

          <h2>

            Edit Water Intake

          </h2>

          <input
            type="number"
            step="0.1"
            id="editWater"
            value="${entry.field2}"
            placeholder="Liters"
            style="
              background:#ffffff;
              color:#111827;
              border:1px solid rgba(15,23,42,0.08);
            "
          >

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
    }

    else{

      modal.innerHTML = `

        <div class="edit-modal">

          <h2>

            Edit Workout

          </h2>

          <select
            id="editWorkoutType"
            style="
              background:#ffffff;
              color:#111827;
              border:1px solid rgba(15,23,42,0.08);
            "
          >

            <option
              ${entry.field1 === 'Running' ? 'selected' : ''}
            >
              Running
            </option>

            <option
              ${entry.field1 === 'Gym' ? 'selected' : ''}
            >
              Gym
            </option>

            <option
              ${entry.field1 === 'Walking' ? 'selected' : ''}
            >
              Walking
            </option>

            <option
              ${entry.field1 === 'Yoga' ? 'selected' : ''}
            >
              Yoga
            </option>

          </select>

          <input
            type="number"
            id="editMinutes"
            value="${entry.minutes || 0}"
            placeholder="Minutes"
            style="
              background:#ffffff;
              color:#111827;
              border:1px solid rgba(15,23,42,0.08);
            "
          >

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
    }

    document.body.appendChild(
      modal
    );

    document.getElementById(
      'saveEdit'
    ).onclick = async ()=>{

      if(entry.field1 === 'Food'){

        entry.foodName =
          document.getElementById(
            'editFoodName'
          ).value;

        entry.field2 =
          Number(
            document.getElementById(
              'editCalories'
            ).value
          ) || 0;

        entry.protein =
          Number(
            document.getElementById(
              'editProtein'
            ).value
          ) || 0;

        entry.carbs =
          Number(
            document.getElementById(
              'editCarbs'
            ).value
          ) || 0;

        entry.fat =
          Number(
            document.getElementById(
              'editFat'
            ).value
          ) || 0;
      }

      else if(entry.field1 === 'Water'){

        entry.field2 =
          Number(
            document.getElementById(
              'editWater'
            ).value
          ) || 0;
      }

      else{

        const workoutType =
          document.getElementById(
            'editWorkoutType'
          ).value;

        const mins =
          Number(
            document.getElementById(
              'editMinutes'
            ).value
          ) || 0;

        const calorieMap = {

          Running:10,
          Gym:8,
          Walking:5,
          Yoga:4
        };

        entry.field1 =
          workoutType;

        entry.minutes =
          mins;

        entry.field2 =
          mins *
          calorieMap[
            workoutType
          ];
      }

      await updateModuleEntry(
        'wellness',
        entry
      );

      modal.remove();

      renderWellness(container);
    };

    document.getElementById(
      'cancelEdit'
    ).onclick = ()=>{

      modal.remove();
    };

    modal.onclick = (e)=>{

      if(
        e.target === modal
      ){

        modal.remove();
      }
    };
  };

  createWellnessChart(data);
}
