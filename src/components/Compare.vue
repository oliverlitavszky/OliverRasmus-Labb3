<template>
  <div>
    <!-- simple search box -->
    <input
      v-model="searchQuery"
      placeholder="Sök Maträtt..."
      @input="handleSearch"
    />

    <div v-if="searchResults.length">
      <p>Click a result to add for comparison:</p>
      <ul>
        <li
          v-for="food in searchResults"
          :key="food.restaurantId + '-' + food.id"
          @click="add(food)"
          style="cursor: pointer;"
        >
          {{ food.name }} ({{ food.restaurantName }})
        </li>
      </ul>
    </div>

    <div>
      <h3>Valda Maträtter ({{ selectedFoods.length }})</h3>
      <ul>
        <li
          v-for="(food, index) in selectedFoods"
          :key="food.restaurantId + '-' + food.id"
        >
          {{ food.name }}
          <button @click="remove(index)">remove</button>
        </li>
      </ul>
    </div>

    <!-- jämnförelse för olika maträtter -->
    <table v-if="selectedFoods.length > 1" border="1" cellpadding="4">
      <thead>
        <tr>
          <th>nutrient</th>
          <th v-for="food in selectedFoods" :key="food.restaurantId + '-' + food.id">
            {{ food.name }}
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="field in nutritionFields" :key="field">
          <td>{{ field }}</td>
          <td v-for="food in selectedFoods" :key="food.restaurantId + '-' + food.id">
            {{ food[field] }}
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
import { searchFoods } from '../services/functions';

export default {
  name: 'CompareComponent',
  data() {
    return {
      searchQuery: '',
      searchResults: [],
      selectedFoods: [],
      // lista över näringsmetrik som vi vill jämföra
      nutritionFields: [
        'calories',
        'protein',
        'carbs',
        'fat',
        'sugar',
        'fiber',
        'saturatedFat',
        'sodium',
        'price'
      ]
    };
  },
  methods: {
    handleSearch() {
      const q = this.searchQuery.trim();
      if (q) {
        this.searchResults = searchFoods(q);
      } else {
        this.searchResults = [];
      }
    },
    add(food) {
      // se till att inte lägga till samma maträtt flera gånger
      for (let i = 0; i < this.selectedFoods.length; i++) {
        const f = this.selectedFoods[i];
        if (f.id === food.id && f.restaurantId === food.restaurantId) {
          return;
        }
      }
      if (this.selectedFoods.length < 5) {
        this.selectedFoods.push(food);
      }
      // rensa sökresultat
      this.searchQuery = '';
      this.searchResults = [];
    },
    remove(index) {
      this.selectedFoods.splice(index, 1);
    }
  }
};
</script>

<style scoped>
/* Basic styling */
input {
  padding: 4px;
  margin: 8px 0;
}
button {
  margin-left: 8px;
}
</style>
