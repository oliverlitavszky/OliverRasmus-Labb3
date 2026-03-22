import foodData from './foodData.json';

// sök mat efter namn och få tillbaka alla matchande maträtter
export const searchFoods = (query) => {
  if (!query.trim()) return [];
  
  const searchTerm = query.toLowerCase();
  const results = [];

  foodData.forEach(restaurant => {
    restaurant.items.forEach(item => {
      if (item.name.toLowerCase().includes(searchTerm)) {
        results.push({
          ...item,
          restaurantId: restaurant.id,
          restaurantName: restaurant.name,
          restaurantLogo: restaurant.logo,
          restaurantColor: restaurant.color
        });
      }
    });
  });

  return results;
};

// sök mat efter restaurang ID och få alla maträtter från den restaurangen
export const searchByRestaurant = (restaurantId) => {
  const restaurant = foodData.find(r => r.id === restaurantId);
  return restaurant ? restaurant.items.map(item => ({
    ...item,
    restaurantId: restaurant.id,
    restaurantName: restaurant.name,
    restaurantLogo: restaurant.logo,
    restaurantColor: restaurant.color
  })) : [];
};

// hitta mat efter ID och restaurang
export const getFoodItem = (restaurantId, foodId) => {
  const restaurant = foodData.find(r => r.id === restaurantId);
  if (!restaurant) return null;
  
  const item = restaurant.items.find(i => i.id === foodId);
  return item ? {
    ...item,
    restaurantId: restaurant.id,
    restaurantName: restaurant.name,
    restaurantLogo: restaurant.logo,
    restaurantColor: restaurant.color
  } : null;
};

// Jämnföra maträtter baserat på näringsvärden och pris
export const compareFoods = (foodsToCompare) => {
  if (!foodsToCompare || foodsToCompare.length === 0) return null;

  // få fram alla näringsmetrik som vi vill jämföra
  const nutritionFields = [
    'calories',
    'protein',
    'carbs',
    'fat',
    'sugar',
    'fiber',
    'saturatedFat',
    'sodium',
    'price'
  ];

  const comparison = {
    items: foodsToCompare,
    fields: nutritionFields,
    stats: {}
  };

  // räknar ut min, max och genomsnitt för varje näringsmetrik
  nutritionFields.forEach(field => {
    const values = foodsToCompare.map(food => food[field] || 0);
    comparison.stats[field] = {
      values: values,
      min: Math.min(...values),
      max: Math.max(...values),
      avg: (values.reduce((a, b) => a + b, 0) / values.length).toFixed(1),
      unit: getUnit(field)
    };
  });

  return comparison;
};

// hjälpfunktion för att få rätt enhet för varje näringsmetrik
const getUnit = (field) => {
  const units = {
    calories: 'kcal',
    protein: 'g',
    carbs: 'g',
    fat: 'g',
    sugar: 'g',
    fiber: 'g',
    saturatedFat: 'g',
    sodium: 'mg',
    price: 'SEK'
  };
  return units[field] || '';
};

// Få fram alla restauranger med grundläggande info
export const getAllRestaurants = () => {
  return foodData.map(restaurant => ({
    id: restaurant.id,
    name: restaurant.name,
    logo: restaurant.logo,
    color: restaurant.color,
    itemCount: restaurant.items.length
  }));
};

// Hitta de bästa maträtterna baserat på en specifik näringsmetrik (t.ex. lägsta kalorier, högsta protein)
export const findBestByMetric = (metric = 'calories', limit = 5) => {
  const validMetrics = [
    'calories', 'protein', 'carbs', 'fat', 'sugar', 
    'fiber', 'saturatedFat', 'sodium', 'price'
  ];
  
  if (!validMetrics.includes(metric)) return [];

  const allItems = [];
  foodData.forEach(restaurant => {
    restaurant.items.forEach(item => {
      allItems.push({
        ...item,
        restaurantId: restaurant.id,
        restaurantName: restaurant.name,
        restaurantLogo: restaurant.logo,
        restaurantColor: restaurant.color
      });
    });
  });

  // sortera efter näringsinnehåll baserat på om högre eller lägre värde är bättre
  const isHigherBetter = ['protein', 'fiber'].includes(metric);
  const sorted = allItems.sort((a, b) => {
    return isHigherBetter 
      ? b[metric] - a[metric] 
      : a[metric] - b[metric];
  });

  return sorted.slice(0, limit);
};

// --- Enkel lokal "auth"-hantering (lagring i localStorage) ---
const STORAGE_USERS_KEY = 'nutriChoiceUsers';
const STORAGE_CURRENT_USER_KEY = 'nutriChoiceCurrentUser';

const getStoredUsers = () => {
  try {
    const raw = localStorage.getItem(STORAGE_USERS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
};

const setStoredUsers = (users) => {
  localStorage.setItem(STORAGE_USERS_KEY, JSON.stringify(users));
};

export const registerUser = (email, password) => {
  const users = getStoredUsers();
  const existing = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
  if (existing) {
    return { success: false, message: 'E‑post används redan. Logga in istället.' };
  }

  users.push({ email, password });
  setStoredUsers(users);
  localStorage.setItem(STORAGE_CURRENT_USER_KEY, email);
  return { success: true };
};

export const loginUser = (email, password) => {
  const users = getStoredUsers();
  const user = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
  if (!user) {
    return { success: false, message: 'Inget konto hittades med den här e‑posten.' };
  }
  if (user.password !== password) {
    return { success: false, message: 'Fel lösenord. Försök igen.' };
  }

  localStorage.setItem(STORAGE_CURRENT_USER_KEY, email);
  return { success: true };
};

export const getCurrentUser = () => {
  const email = localStorage.getItem(STORAGE_CURRENT_USER_KEY);
  return email ? { email } : null;
};

export const logoutUser = () => {
  localStorage.removeItem(STORAGE_CURRENT_USER_KEY);
};
