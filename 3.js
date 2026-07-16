function createCheckUserPromise(userId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (userId === 100) {
        resolve({ id: 100, level: 5 });
      } else {
        reject(new Error('Пользователь не найден'));
      }
    }, 1000);
  });
}

function createGetAchievementsPromise() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const hasAchievements = Math.random() < 0.8;
      if (hasAchievements) {
        resolve(['Медаль за старание', 'Сертификат']);
      } else {
        reject(new Error('Достижения недоступны'));
      }
    }, 1000);
  });
}

async function loadUserProgress(userId) {
  try {

    const userData = await createCheckUserPromise(userId);
    console.log(`Пользователь ${userData.id}, уровень: ${userData.level}`);

    const achievements = await createGetAchievementsPromise();
    console.log(`Достижения: ${achievements.join(', ')}`);

    console.log(
      `Итог: Пользователь ${userData.id}, уровень: ${userData.level}, достижения: ${achievements.join(', ')}`
    );

    return {
      id: userData.id,
      level: userData.level,
      achievements,
    };
  } catch (error) {
    console.log(`Ошибка: ${error.message}`);
    throw error;
  }
}
