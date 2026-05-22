// modules/insights.js

export function generateWellnessInsight(data){

  let insights = [];

  if(data.water < 2){

    insights.push(

      'Increase hydration levels'

    );
  }

  if(data.sleep < 6){

    insights.push(

      'Sleep recovery is low'

    );
  }

  if(data.caloriesBurned > 600){

    insights.push(

      'Excellent workout consistency'

    );
  }

  return insights;
}

export function generateMoodInsight(score){

  if(score >= 4){

    return 'Positive emotional trend';
  }

  return 'Consider relaxation activities';
}

export function generateSleepInsight(hours){

  if(hours >= 8){

    return 'Excellent recovery';
  }

  if(hours >= 6){

    return 'Average sleep quality';
  }

  return 'Sleep improvement needed';
}