// FULL UPDATED modules/dashboard.js
// ULTRA PREMIUM SMART DASHBOARD
// APPLE + STRIPE + REVOLUT STYLE
// ADVANCED ANALYTICS
// FIXED BALANCE
// FIXED STREAKS
// ADVANCED FINANCE OVERVIEW CHART

import {
  getModuleData
}
from './storage.js';

import {
  calculateStreak
}
from './streaks.js';

import {
  getAchievements
}
from './achievements.js';

export async function renderDashboard(container){

  /* =========================
     SELECTED DATE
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
     SELECTED MONTH
  ========================= */

  const selectedMonth =
    selectedDate.slice(0,7);

  /* =========================
     RAW DATA
  ========================= */

  const allFinance =
    await getModuleData(
      'expense'
    );

  const allWellness =
    await getModuleData(
      'wellness'
    );

  const allMood =
    await getModuleData(
      'mood'
    );

  const allProductivity =
    await getModuleData(
      'productivity'
    );

  /* =========================
     DAILY FILTERS
  ========================= */

  const wellness =

    allWellness.filter(item=>

      item.date === selectedDate
    );

  const productivity =

    allProductivity.filter(item=>

      item.date === selectedDate
    );

  /* =========================
     MONTHLY MOOD
  ========================= */

  const mood =

    allMood.filter(item=>{

      return (

        item.date &&

        item.date.slice(0,7) ===
        selectedMonth
      );
    });

  /* =========================
     MONTHLY FINANCE
  ========================= */

  const finance =

    allFinance.filter(item=>{

      if(item.month){

        return (
          item.month ===
          selectedMonth
        );
      }

      if(item.date){

        return (
          item.date.slice(0,7) ===
          selectedMonth
        );
      }

      return false;
    });

  /* =========================
   FINANCE CALCULATIONS
========================= */

let income = 0;
let expenses = 0;
let savings = 0;

finance.forEach(item=>{

  const type =
    (item.type || '').trim();

  const amount =
    parseFloat(
      item.field2
    ) || 0;

  /* =========================
     INCOME
  ========================= */

  if(type === 'Income'){

    income += amount;
  }

  /* =========================
     SAVINGS
  ========================= */

  else if(type === 'Savings'){

    savings += amount;
  }

  /* =========================
     EXPENSES
  ========================= */

  else{

    expenses += amount;
  }
});

/* =========================
   REAL BALANCE
========================= */

const balance =

  income -
  expenses -
  savings;



  /* =========================
     WELLNESS
  ========================= */

  let burned = 0;
  let intake = 0;
  let water = 0;

  wellness.forEach(item=>{

    const type =
      item.field1;

    const value =
      parseFloat(
        item.field2
      ) || 0;

    if(type === 'Food'){

      intake += value;
    }

    else if(type === 'Water'){

      water += value;
    }

    else{

      burned += value;
    }
  });

  /* =========================
     PRODUCTIVITY
  ========================= */

  let focusHours = 0;

  productivity.forEach(item=>{

    if(item.hours){

      focusHours +=

        parseFloat(
          item.hours
        ) || 0;
    }

    else{

      focusHours +=

        parseFloat(
          item.field2
        ) || 0;
    }
  });

  focusHours =
    Number(
      focusHours.toFixed(1)
    );

  /* =========================
     STRESS LEVEL
  ========================= */

  let stress = 0;

  mood.forEach(item=>{

    const moodValue =
      item.mood || '';

    /* HIGH STRESS */

    if(

      moodValue.includes('😰') ||
      moodValue.includes('😵') ||
      moodValue.includes('😡') ||
      moodValue.includes('😔')

    ){

      stress += 8;
    }

    /* MEDIUM */

    else if(

      moodValue.includes('😴')

    ){

      stress += 5;
    }

    /* LOW */

    else{

      stress += 2;
    }
  });

  const avgStress =

    mood.length

    ?

    (
      stress /
      mood.length
    ).toFixed(1)

    :

    '0.0';

  /* =========================
     GOALS
  ========================= */

  const waterGoal =
    Math.min(
      (water / 3) * 100,
      100
    );

  const fitnessGoal =

    intake

    ?

    Math.min(
      (burned / intake) * 100,
      100
    )

    :

    0;

  const focusGoal =
    Math.min(
      (focusHours / 8) * 100,
      100
    );

  /* =========================
     STREAKS
  ========================= */

  const financeStreak =
    calculateStreak(
      finance
    );

  const workoutStreak =
    calculateStreak(

      allWellness.filter(item=>{

        return (

          item.date &&

          item.field1 !== 'Water' &&

          item.field1 !== 'Food'
        );
      })
    );

  /* =========================
     ACHIEVEMENTS
  ========================= */

  const achievements =
    getAchievements({

      finance:savings,

      burned,

      water,

      focus:focusHours
    });

  /* =========================
     HTML
  ========================= */

  container.innerHTML = `

    <div class="premium-top-grid">

      <!-- BALANCE -->

      <div class="premium-metric-card large-card">

        <div class="metric-top">

          <span>

            Total Balance

          </span>

          <div class="live-badge">

            LIVE

          </div>

        </div>

        <h1 class="count-up">

          €${Math.round(balance)}

        </h1>

        <div class="mini-balance-text">

          Monthly Financial Snapshot

        </div>

      </div>

      <!-- CALORIES -->

      <div class="premium-metric-card">

        <span>

          Calories Burned

        </span>

        <h2 class="count-up">

          ${Math.round(burned)}

        </h2>

        <div class="metric-progress">

          <div
            style="
              width:${fitnessGoal}%
            "
          ></div>

        </div>

      </div>

      <!-- WATER -->

      <div class="premium-metric-card">

        <span>

          Water Intake

        </span>

        <h2 class="count-up">

          ${water}L

        </h2>

        <div class="metric-progress">

          <div
            style="
              width:${waterGoal}%
            "
          ></div>

        </div>

      </div>

      <!-- FOCUS -->

      <div class="premium-metric-card">

        <span>

          Focus Hours

        </span>

        <h2 class="count-up">

          ${focusHours}h

        </h2>

        <div class="metric-progress">

          <div
            style="
              width:${focusGoal}%
            "
          ></div>

        </div>

      </div>

      <!-- STRESS -->

      <div class="premium-metric-card">

        <span>

          Stress Level

        </span>

        <h2>

          ${avgStress}/10

        </h2>

        <div class="stress-indicator">

          <div
            class="stress-fill"
            style="
              width:${avgStress * 10}%
            "
          ></div>

        </div>

      </div>

    </div>

    <!-- MAIN GRID -->

    <div class="dashboard-main-grid">

      <!-- LEFT -->

      <div class="dashboard-left">

        <!-- FINANCE OVERVIEW -->

        <div class="dashboard-widget">

          <div class="widget-header">

            <div>

              <span>

                Finance Overview

              </span>

              <h2>

                €${Math.round(balance)}

              </h2>

            </div>

          </div>

          <div id="dashboardFinanceChart"></div>

        </div>

        <!-- STREAKS -->

        <div class="dashboard-widget">

          <div class="widget-header">

            <div>

              <span>

                Current Streaks

              </span>

              <h2>

                Consistency

              </h2>

            </div>

          </div>

          <div class="modern-streak-grid">

            <!-- FINANCE -->

            <div class="modern-streak-card">

              <div class="streak-icon">

                🔥

              </div>

              <div class="streak-content">

                <h3>

                  ${financeStreak}
                  Day Streak

                </h3>

                <p>

                  Finance Tracking

                </p>

                <div class="mini-streak-bar">

                  <div
                    style="
                      width:${Math.min(
                        financeStreak * 10,
                        100
                      )}%
                    "
                  ></div>

                </div>

              </div>

            </div>

            <!-- WORKOUT -->

            <div class="modern-streak-card">

              <div class="streak-icon">

                🏃

              </div>

              <div class="streak-content">

                <h3>

                  ${workoutStreak}
                  Day Streak

                </h3>

                <p>

                  Workout Tracking

                </p>

                <div class="mini-streak-bar">

                  <div
                    style="
                      width:${Math.min(
                        workoutStreak * 10,
                        100
                      )}%
                    "
                  ></div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

      <!-- RIGHT -->

      <div class="dashboard-right">

        <!-- ACHIEVEMENTS -->

        <div class="dashboard-widget">

          <div class="widget-header">

            <div>

              <span>

                Achievements

              </span>

              <h2>

                Rewards

              </h2>

            </div>

          </div>

          <div class="modern-achievement-grid">

            ${achievements.map(a=>`

              <div class="modern-achievement-card">

                <div class="achievement-glow"></div>

                <div class="achievement-emoji">

                  ${a.split(' ')[0]}

                </div>

                <div class="achievement-text">

                  ${a.replace(
                    a.split(' ')[0],
                    ''
                  )}

                </div>

              </div>

            `).join('')}

          </div>

        </div>

      </div>

    </div>
  `;

  /* =========================
     FINANCE OVERVIEW CHART
  ========================= */

  new ApexCharts(

    document.getElementById(
      'dashboardFinanceChart'
    ),

    {

      chart:{

        type:'area',

        height:280,

        toolbar:{
          show:false
        },

        animations:{
          enabled:true,
          easing:'easeinout',
          speed:1200
        },

        dropShadow:{

          enabled:true,

          top:10,

          blur:18,

          opacity:0.16
        }
      },

      series:[

        {

          name:'Finance',

          data:[

            income,
            expenses,
            savings,
            balance
          ]
        }
      ],

      xaxis:{

        categories:[

          'Income',
          'Expenses',
          'Savings',
          'Balance'
        ],

        labels:{

          style:{

            colors:'#94a3b8',

            fontSize:'13px'
          }
        }
      },

      yaxis:{

        labels:{

          formatter:(val)=>

            `€${Math.round(val)}`
        }
      },

      colors:[
        '#8b5cf6'
      ],

      stroke:{

        curve:'smooth',

        width:5
      },

      fill:{

        type:'gradient',

        gradient:{

          shade:'dark',

          opacityFrom:0.55,

          opacityTo:0.04,

          stops:[0,100]
        }
      },

      markers:{

        size:6
      },

      grid:{

        borderColor:
        'rgba(148,163,184,0.08)',

        strokeDashArray:6
      },

      tooltip:{

        theme:'dark',

        y:{

          formatter:(val)=>

            `€${Math.round(val)}`
        }
      }
    }

  ).render();

  /* =========================
     COUNT UP
  ========================= */

  const counters =
    document.querySelectorAll(
      '.count-up'
    );

  counters.forEach(counter=>{

    const text =
      counter.innerText;

    const number =
      parseFloat(

        text.replace(
          /[^0-9.]/g,
          ''
        )

      ) || 0;

    const prefix =
      text.includes('€')
      ? '€'
      : '';

    const suffix =
      text.includes('L')
      ? 'L'
      :
      text.includes('h')
      ? 'h'
      : '';

    let current = 0;

    const increment =
      number / 40;

    const interval =
      setInterval(()=>{

        current += increment;

        if(current >= number){

          current = number;

          clearInterval(
            interval
          );
        }

        counter.innerText =

          `${prefix}${current.toFixed(1)}${suffix}`;

      },20);
  });
}