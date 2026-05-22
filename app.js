// FULL UPDATED app.js
// FIXED GLOBAL CALENDAR + PREMIUM VERSION

import {
  renderDashboard
}
from './modules/dashboard.js';

import {
  renderFinance
}
from './modules/finance.js';

import {
  renderWellness
}
from './modules/wellness.js';

import {
  renderMood
}
from './modules/mood.js';

import {
  renderProductivity
}
from './modules/productivity.js';

import {
  renderSleep
}
from './modules/sleep.js';

import {
  initBackgroundEffects
}
from './effects/background.js';

/* =========================
   APP
========================= */

const app =
document.getElementById(
  'app'
);

const pageTitle =
document.getElementById(
  'pageTitle'
);

/* =========================
   RENDER PAGE
========================= */

async function renderPage(page){

  /* PAGE TRANSITION */

  app.style.opacity = 0;

  app.style.transform =
    'translateY(10px)';

  setTimeout(async()=>{

    app.innerHTML = '';

    /* ACTIVE BUTTON */

    document
    .querySelectorAll(
      '.nav-btn'
    )

    .forEach(btn=>{

      btn.classList.remove(
        'active'
      );
    });

    document
    .querySelector(

      `.nav-btn[data-page="${page}"]`
    )

    ?.classList.add(
      'active'
    );

    /* TITLE */

    pageTitle.innerText =

      page.charAt(0)
      .toUpperCase()

      +

      page.slice(1);

    /* ROUTES */

    switch(page){

      case 'dashboard':

        await renderDashboard(app);

        break;

      case 'expense':

        await renderFinance(app);

        break;

      case 'wellness':

        await renderWellness(app);

        break;

      case 'mood':

        await renderMood(app);

        break;

      case 'productivity':

        await renderProductivity(app);

        break;

      case 'sleep':

        await renderSleep(app);

        break;
    }

    /* ANIMATION */

    app.style.opacity = 1;

    app.style.transform =
      'translateY(0px)';

  },150);
}

/* =========================
   NAVIGATION
========================= */

document
.querySelectorAll(
  '.nav-btn'
)

.forEach(btn=>{

  btn.addEventListener(

    'click',

    ()=>{

      renderPage(
        btn.dataset.page
      );
    }
  );
});

/* =========================
   THEME
========================= */

const themeToggle =
document.getElementById(
  'themeToggle'
);

const savedTheme =
localStorage.getItem(
  'theme'
);

/* LOAD THEME */

if(savedTheme === 'light'){

  document.body.classList.add(
    'light-mode'
  );

  themeToggle.innerHTML =
    '☀️';
}

else{

  themeToggle.innerHTML =
    '🌙';
}

/* TOGGLE */

themeToggle.addEventListener(

  'click',

  ()=>{

    document.body.classList.toggle(
      'light-mode'
    );

    const isLight =

      document.body.classList.contains(
        'light-mode'
      );

    localStorage.setItem(

      'theme',

      isLight
      ?
      'light'
      :
      'dark'
    );

    themeToggle.innerHTML =

      isLight
      ?
      '☀️'
      :
      '🌙';
  }
);

/* =========================
   DATE
========================= */

const globalDatePicker =
document.getElementById(
  'globalDatePicker'
);

const currentDateText =
document.getElementById(
  'currentDateText'
);

const calendarToggle =
document.getElementById(
  'calendarToggle'
);

/* DEFAULT DATE */

if(

  !localStorage.getItem(
    'selectedDate'
  )

){

  localStorage.setItem(

    'selectedDate',

    new Date()
    .toISOString()
    .split('T')[0]
  );
}

/* SET PICKER */

globalDatePicker.value =

  localStorage.getItem(
    'selectedDate'
  );

/* UPDATE TEXT */

updateDateText();

function updateDateText(){

  const savedDate =

    localStorage.getItem(
      'selectedDate'
    );

  const formatted =

    new Date(savedDate)

    .toLocaleDateString(

      'en-US',

      {

        weekday:'long',

        month:'long',

        day:'numeric',

        year:'numeric'
      }
    );

  currentDateText.innerText =
    formatted;
}

/* FIX CALENDAR BUTTON */

calendarToggle.addEventListener(

  'click',

  ()=>{

    if(globalDatePicker.showPicker){

      globalDatePicker.showPicker();
    }

    else{

      globalDatePicker.focus();
      globalDatePicker.click();
    }
  }
);

/* DATE CHANGE */

globalDatePicker
.addEventListener(

  'change',

  ()=>{

    localStorage.setItem(

      'selectedDate',

      globalDatePicker.value
    );

    updateDateText();

    renderPage(

      document
      .querySelector(
        '.nav-btn.active'
      )

      ?.dataset.page

      ||

      'dashboard'
    );
  }
);

/* =========================
   BACKGROUND EFFECTS
========================= */

initBackgroundEffects();

/* =========================
   FAB
========================= */

const fab =
document.getElementById(
  'mainFab'
);

const fabMenu =
document.querySelector(
  '.fab-menu'
);

/* TOGGLE */

fab.addEventListener(

  'click',

  ()=>{

    fabMenu.classList.toggle(
      'show-fab-menu'
    );

    fab.classList.toggle(
      'fab-active'
    );
  }
);

/* BUTTONS */

document
.querySelectorAll(
  '.fab-menu button'
)

.forEach(btn=>{

  btn.addEventListener(

    'click',

    ()=>{

      const module =
        btn.dataset.module;

      document
      .querySelector(

        `.nav-btn[data-page="${module}"]`
      )

      ?.click();

      fabMenu.classList.remove(
        'show-fab-menu'
      );

      fab.classList.remove(
        'fab-active'
      );
    }
  );
});

/* =========================
   GLOBAL APP ANIMATION
========================= */

app.style.transition =
  'all 0.35s ease';

/* =========================
   INITIAL PAGE
========================= */

renderPage(
  'dashboard'
);