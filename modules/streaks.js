// FINAL STREAK SYSTEM
// CONTINUOUS DATE STREAK
// DAILY TRACKING

export function calculateStreak(data){

  if(!data || !data.length){

    return 0;
  }

  /* =========================
     UNIQUE DATES
  ========================= */

  const uniqueDates = [

    ...new Set(

      data.map(item=>item.date)

    )

  ]

  .filter(Boolean)

  .sort((a,b)=>

    new Date(b) -
    new Date(a)

  );

  if(!uniqueDates.length){

    return 0;
  }

  /* =========================
     STREAK LOGIC
  ========================= */

  let streak = 1;

  for(

    let i = 0;

    i < uniqueDates.length - 1;

    i++

  ){

    const current =
      new Date(uniqueDates[i]);

    const next =
      new Date(uniqueDates[i + 1]);

    const diff =

      (
        current - next
      )

      /

      (
        1000 *
        60 *
        60 *
        24
      );

    if(diff === 1){

      streak++;
    }

    else{

      break;
    }
  }

  return streak;
}