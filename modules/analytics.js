// modules/analytics.js

export function calculateAverage(arr){

  if(!arr.length){

    return 0;
  }

  return (

    arr.reduce(

      (a,b)=>a+b,

      0

    ) / arr.length

  ).toFixed(1);
}

export function calculateTotal(arr){

  return arr.reduce(

    (a,b)=>a+b,

    0
  );
}

export function calculateTrend(

  current,

  previous

){

  if(previous===0){

    return 100;
  }

  return (

    (
      (
        current-previous
      ) / previous
    ) * 100

  ).toFixed(1);
}