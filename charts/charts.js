// FULL ULTRA PREMIUM 3D charts/charts.js
// APPLE + STRIPE + REVOLUT STYLE
// MODERN USER FRIENDLY CHARTS
// ADVANCED + CLEAN + UNDERSTANDABLE
// FINAL FIXED VERSION
// BALANCE + HEALTH FIXED
// CLEAN RADIALS
// MONTHLY COMPATIBLE

/* =========================
   DESTROY OLD CHARTS
========================= */

function destroyChart(id){

  const el =
  document.querySelector(id);

  if(el){

    el.innerHTML = '';
  }
}

/* =========================
   COMMON OPTIONS
========================= */

function commonChartTheme(){

  return {

    chart:{

      fontFamily:'Inter, sans-serif',

      foreColor:'#94a3b8',

      toolbar:{
        show:false
      },

      animations:{
        enabled:true,
        easing:'easeinout',
        speed:900
      },

      dropShadow:{

        enabled:true,

        top:6,

        left:0,

        blur:16,

        opacity:0.16
      }
    },

    grid:{

      borderColor:
      'rgba(148,163,184,0.08)',

      strokeDashArray:5
    },

    tooltip:{

      theme:'dark',

      shared:true,

      intersect:false,

      y:{
        formatter:(val)=>
          `€${Math.round(val)}`
      }
    },

    dataLabels:{
      enabled:false
    },

    legend:{

      labels:{
        colors:'#cbd5e1'
      }
    }
  };
}

/* =========================
   FINANCE CHARTS
========================= */

export function createFinanceChart(data){

  destroyChart('#financeChart');

  const chartEl =
  document.getElementById(
    'financeChart'
  );

  if(!chartEl) return;

  let income = 0;
  let expense = 0;
  let savings = 0;

  const expenseMap = {};
  const trendMap = {};

  /* =========================
   PROCESS DATA
========================= */

data.forEach(item=>{

  const type =
    item.type || '';

  const amount =
    Number(item.field2) || 0;

  const category =
    item.field1 || '';

  const date =

  item.date

  ?

  item.date.split('T')[0]

  :

  '-';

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
     EXPENSE
  ========================= */

  else{

    expense += amount;

    if(!expenseMap[category]){

      expenseMap[category] = 0;
    }

    expenseMap[category] += amount;
  }

  /* =========================
     TREND
  ========================= */

  if(!trendMap[date]){

    trendMap[date] = {

      income:0,
      expense:0
    };
  }

  if(type === 'Income'){

    trendMap[date].income += amount;
  }

  else if(type === 'Expense'){

    trendMap[date].expense += amount;
  }
});

  /* =========================
     FINAL BALANCE
     SAME AS DASHBOARD
  ========================= */

  const balance =

  income -
  expense -
  savings;

  /* =========================
     FINANCE HEALTH
  ========================= */

  let health = 0;

  if(income > 0){

    health = Math.round(

  (
    1 - (expense / income)
  ) * 100
);
  }

  health = Math.max(
    0,
    Math.min(100, health)
  );

  /* =========================
     HTML
  ========================= */

  chartEl.innerHTML = `

    <div class="premium-chart-grid">

      <div class="chart-card large-chart">

        <div class="chart-title">

          Financial Overview

        </div>

        <div id="financeFlowChart"></div>

      </div>

      <div class="chart-card">

        <div class="chart-title">

          Expense Split

        </div>

        <div id="financeDonutChart"></div>

      </div>

      <div class="chart-card">

        <div class="chart-title">

          Financial Health

        </div>

        <div id="financeHealthChart"></div>

      </div>

      <div class="chart-card large-chart">

        <div class="chart-title">

          Income vs Expenses

        </div>

        <div id="financeTrendChart"></div>

      </div>

    </div>
  `;

  /* =========================
   MODERN FINANCE OVERVIEW
========================= */

new ApexCharts(

  document.getElementById(
    'financeFlowChart'
  ),

  {

    ...commonChartTheme(),

    chart:{
      ...commonChartTheme().chart,
      type:'bar',
      height:420
    },

    series:[

      {

        name:'Amount',

        data:[

          income,
          expense,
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

          fontSize:'14px',

          fontWeight:600,

          colors:'#64748b'
        }
      }
    },

    yaxis:{

      labels:{

        formatter:(val)=>

          `€${Math.round(val)}`,

        style:{

          colors:'#64748b'
        }
      }
    },

    colors:[

      '#22c55e',
      '#ef4444',
      '#8b5cf6',
      '#06b6d4'
    ],

    plotOptions:{

      bar:{

        horizontal:false,

        distributed:true,

        borderRadius:18,

        columnWidth:'45%'
      }
    },

    dataLabels:{

      enabled:true,

      formatter:(val)=>

        `€${Math.round(val)}`,

      style:{

        fontSize:'13px',

        fontWeight:700,

        colors:['#ffffff']
      }
    },

    fill:{

      type:'gradient',

      gradient:{

        shade:'dark',

        opacityFrom:1,

        opacityTo:0.65,

        stops:[0,100]
      }
    },

    stroke:{

      width:0
    },

    grid:{

      borderColor:
      'rgba(148,163,184,0.08)',

      strokeDashArray:5
    },

    tooltip:{

      y:{

        formatter:(val)=>

          `€${Math.round(val)}`
      }
    }
  }

).render();

  /* =========================
     DONUT
  ========================= */

  new ApexCharts(

    document.getElementById(
      'financeDonutChart'
    ),

    {

      ...commonChartTheme(),

      chart:{
        type:'donut',
        height:380
      },

      series:

  Object.values(
    expenseMap
  ).length

  ?

  Object.values(
    expenseMap
  )

  :

  [1],

labels:

  Object.keys(
    expenseMap
  ).length

  ?

  Object.keys(
    expenseMap
  )

  :

  ['No Expenses'],
      colors:[

        '#8b5cf6',
        '#06b6d4',
        '#22c55e',
        '#f59e0b',
        '#ef4444',
        '#ec4899',
        '#14b8a6'
      ],

      plotOptions:{

        pie:{

          donut:{

            size:'72%'
          },

          expandOnClick:true
        }
      },

      stroke:{
        width:0
      },

      fill:{
        type:'gradient'
      },

      legend:{
        position:'bottom'
      }
    }

  ).render();

  /* =========================
     HEALTH RADIAL
  ========================= */

  new ApexCharts(

    document.getElementById(
      'financeHealthChart'
    ),

    {

      ...commonChartTheme(),

      chart:{
        type:'radialBar',
        height:380
      },

      series:[
        health
      ],

      labels:[
        'Health'
      ],

      colors:[

        health > 70
        ?
        '#22c55e'

        :

        health > 40
        ?
        '#f59e0b'

        :

        '#ef4444'
      ],

      plotOptions:{

        radialBar:{

          hollow:{
            size:'72%'
          },

          track:{

            background:'#1e293b',

            strokeWidth:'100%'
          },

          dataLabels:{

            name:{
              fontSize:'18px'
            },

            value:{
              fontSize:'42px',
              fontWeight:800
            }
          }
        }
      },

      stroke:{
        lineCap:'round'
      },

      fill:{

        type:'gradient',

        gradient:{

          shade:'dark',

          gradientToColors:[
            '#06b6d4'
          ],

          stops:[0,100]
        }
      }
    }

  ).render();

  /* =========================
     TREND AREA
  ========================= */

  new ApexCharts(

    document.getElementById(
      'financeTrendChart'
    ),

    {

      ...commonChartTheme(),

      chart:{
        ...commonChartTheme().chart,
        type:'area',
        height:380
      },

      series:[

        {

          name:'Income',

          data:

            Object.values(
              trendMap
            ).map(
              d=>d.income
            )
        },

        {

          name:'Expenses',

          data:

            Object.values(
              trendMap
            ).map(
              d=>d.expense
            )
        }
      ],

      xaxis:{

        categories:
          Object.keys(
            trendMap
          )
      },

      colors:[

        '#22c55e',
        '#ef4444'
      ],

      stroke:{

        curve:'smooth',
        width:5
      },

      fill:{

        type:'gradient',

        gradient:{

          opacityFrom:0.45,
          opacityTo:0.05
        }
      },

      markers:{
        size:5
      }
    }

  ).render();
}

/* =========================
   WELLNESS CHARTS
========================= */

export function createWellnessChart(data){

  destroyChart('#wellnessChart');

  const chartEl =
  document.getElementById(
    'wellnessChart'
  );

  if(!chartEl) return;

  let burned = 0;
  let intake = 0;
  let water = 0;

  const workoutMap = {};

  const macroMap = {

    protein:0,
    carbs:0,
    fat:0
  };

  data.forEach(item=>{

    const type =
      item.field1;

    const value =
      Number(item.field2) || 0;

    /* FOOD */

    if(type === 'Food'){

      intake += value;

      macroMap.protein +=
        Number(item.protein) || 0;

      macroMap.carbs +=
        Number(item.carbs) || 0;

      macroMap.fat +=
        Number(item.fat) || 0;
    }

    /* WATER */

    else if(type === 'Water'){

      water += value;
    }

    /* WORKOUT */

    else{

      burned += value;

      if(!workoutMap[type]){

        workoutMap[type] = 0;
      }

      workoutMap[type] += value;
    }
  });

  /* =========================
     FITNESS SCORE
  ========================= */

  const fitnessScore =

    intake > 0

    ?

    Math.min(
      Math.round(
        (
          burned / intake
        ) * 100
      ),
      100
    )

    :

    0;

  /* =========================
     SAFE FALLBACKS
  ========================= */

  const safeWorkoutLabels =

    Object.keys(workoutMap).length

    ?

    Object.keys(workoutMap)

    :

    ['No Workout'];

  const safeWorkoutValues =

    Object.values(workoutMap).length

    ?

    Object.values(workoutMap)

    :

    [1];

  const safeMacros = [

    macroMap.protein || 1,
    macroMap.carbs || 1,
    macroMap.fat || 1
  ];

  /* =========================
     HTML
  ========================= */

  chartEl.innerHTML = `

    <div class="premium-chart-grid">

      <div class="chart-card">

        <div class="chart-title">

          Wellness Overview

        </div>

        <div id="wellnessOverviewChart"></div>

      </div>

      <div class="chart-card">

        <div class="chart-title">

          Workout Split

        </div>

        <div id="wellnessWorkoutChart"></div>

      </div>

      <div class="chart-card">

        <div class="chart-title">

          Macronutrients

        </div>

        <div id="wellnessMacroChart"></div>

      </div>

      <div class="chart-card">

        <div class="chart-title">

          Fitness Score

        </div>

        <div id="wellnessFitnessChart"></div>

      </div>

    </div>
  `;

  /* =========================
     WELLNESS OVERVIEW
  ========================= */

  new ApexCharts(

    document.getElementById(
      'wellnessOverviewChart'
    ),

    {

      ...commonChartTheme(),

      chart:{
        type:'bar',
        height:360
      },

      series:[

        {

          data:[

            burned,
            intake,
            water
          ]
        }
      ],

      xaxis:{

        categories:[

          'Calories Burned',
          'Calories Intake',
          'Water Intake'
        ]
      },

      colors:[

        '#8b5cf6',
        '#06b6d4',
        '#22c55e'
      ],

      plotOptions:{

        bar:{

          borderRadius:22,

          distributed:true,

          columnWidth:'52%'
        }
      },

      fill:{
        type:'gradient'
      }
    }

  ).render();

  /* =========================
     WORKOUT DONUT
  ========================= */

  new ApexCharts(

    document.getElementById(
      'wellnessWorkoutChart'
    ),

    {

      ...commonChartTheme(),

      chart:{
        type:'donut',
        height:360
      },

      series:
        safeWorkoutValues,

      labels:
        safeWorkoutLabels,

      colors:[

        '#8b5cf6',
        '#06b6d4',
        '#22c55e',
        '#f59e0b'
      ],

      plotOptions:{

        pie:{

          donut:{
            size:'72%'
          }
        }
      },

      fill:{
        type:'gradient'
      },

      stroke:{
        width:0
      },

      legend:{
        position:'bottom'
      }
    }

  ).render();

  /* =========================
     MACRO RADAR
  ========================= */

  new ApexCharts(

    document.getElementById(
      'wellnessMacroChart'
    ),

    {

      ...commonChartTheme(),

      chart:{
        type:'radar',
        height:360
      },

      series:[

        {

          name:'Macros',

          data:safeMacros
        }
      ],

      labels:[

        'Protein',
        'Carbs',
        'Fat'
      ],

      colors:[
        '#8b5cf6'
      ],

      fill:{
        opacity:0.35
      },

      stroke:{
        width:4
      },

      markers:{
        size:6
      }
    }

  ).render();

  /* =========================
     FITNESS SCORE
  ========================= */

  new ApexCharts(

    document.getElementById(
      'wellnessFitnessChart'
    ),

    {

      ...commonChartTheme(),

      chart:{
        type:'radialBar',
        height:360
      },

      series:[
        fitnessScore
      ],

      labels:[
        'Fitness'
      ],

      colors:[

        fitnessScore > 70
        ?
        '#22c55e'

        :

        fitnessScore > 40
        ?
        '#f59e0b'

        :

        '#ef4444'
      ],

      plotOptions:{

        radialBar:{

          hollow:{
            size:'68%'
          },

          track:{
            background:'#1e293b'
          },

          dataLabels:{

            name:{
              fontSize:'18px'
            },

            value:{
              fontSize:'44px',
              fontWeight:800
            }
          }
        }
      },

      fill:{

        type:'gradient',

        gradient:{

          shade:'dark',

          gradientToColors:[
            '#06b6d4'
          ],

          stops:[0,100]
        }
      }
    }

  ).render();
}