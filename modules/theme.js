// FULL UPDATED modules/theme.js

export function applyTheme(){

  const btn =
  document.getElementById(
    'themeToggle'
  );

  const savedTheme =

    localStorage.getItem(
      'theme'
    )

    ||

    'dark';

  /* APPLY SAVED THEME */

  if(savedTheme === 'light'){

    document.body.classList.add(
      'light-mode'
    );

    btn.innerHTML = '☀️';
  }

  else{

    document.body.classList.remove(
      'light-mode'
    );

    btn.innerHTML = '🌙';
  }

  /* TOGGLE */

  btn.onclick = ()=>{

    document.body.classList.toggle(
      'light-mode'
    );

    const isLight =

      document.body.classList.contains(
        'light-mode'
      );

    if(isLight){

      localStorage.setItem(
        'theme',
        'light'
      );

      btn.innerHTML = '☀️';
    }

    else{

      localStorage.setItem(
        'theme',
        'dark'
      );

      btn.innerHTML = '🌙';
    }
  };
}