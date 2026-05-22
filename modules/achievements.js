// FULL PREMIUM ACHIEVEMENT SYSTEM
// CLEAN + NON-SPAMMY VERSION

export function getAchievements(stats){

  const achievements = [];

  /* =========================
     FINANCE
  ========================= */

  if(stats.finance >= 1000){

    achievements.push(
      '👑 Finance Master'
    );
  }

  else if(stats.finance >= 500){

    achievements.push(
      '🏦 Wealth Builder'
    );
  }

  else if(stats.finance >= 100){

    achievements.push(
      '💰 Smart Saver'
    );
  }

  /* =========================
     FITNESS
  ========================= */

  if(stats.burned >= 3000){

    achievements.push(
      '⚡ Beast Mode'
    );
  }

  else if(stats.burned >= 1000){

    achievements.push(
      '💪 Calorie Crusher'
    );
  }

  else if(stats.burned >= 200){

    achievements.push(
      '🔥 Active Starter'
    );
  }

  /* =========================
     WATER
  ========================= */

  if(stats.water >= 5){

    achievements.push(
      '🌊 Water Champion'
    );
  }

  else if(stats.water >= 2){

    achievements.push(
      '💧 Hydrated'
    );
  }

  /* =========================
     PRODUCTIVITY
  ========================= */

  if(stats.focus >= 8){

    achievements.push(
      '🧠 Productivity Master'
    );
  }

  else if(stats.focus >= 5){

    achievements.push(
      '⚡ Deep Worker'
    );
  }

  else if(stats.focus >= 2){

    achievements.push(
      '📚 Focus Starter'
    );
  }

  /* =========================
     EMPTY
  ========================= */

  if(achievements.length === 0){

    achievements.push(
      '🚀 Start Your Journey'
    );
  }

  return achievements;
}