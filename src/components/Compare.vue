<template>
  <div v-show="showCompareWindow" class="compare-overlay">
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
          <th v-for="(food, index) in selectedFoods" :key="food.restaurantId + '-' + food.id" :class="{ winner: index === winnerIndex }">
            {{ food.name }}
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="field in nutritionFields" :key="field">
          <td>{{ field }}</td>
          <td v-for="(food, index) in selectedFoods" :key="food.restaurantId + '-' + food.id" :class="{ winner: index === winnerIndex }">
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
        'price',
      ],
      // showCompareWindow: false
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
        this.selectedFoods.push(food)
        this.$emit('updateFoods', this.selectedFoods);
      }
      // rensa sökresultat
      this.searchQuery = '';
      this.searchResults = [];
    },
    remove(index) {
      this.selectedFoods.splice(index, 1);
      this.$emit('updateFoods', this.selectedFoods)
    },
  },
  computed: {
    winnerIndex() {
      if (this.selectedFoods.length < 2) return -1;

      let bestScore = -Infinity;
      let winner = -1;

      this.selectedFoods.forEach((food, index) => {
        // Calculate health score: protein - fat - carbs - calories
        // Higher score is better (more protein, less fat/carbs/calories)
        const score = (food.protein || 0) - (food.fat || 0) - (food.carbs || 0) - (food.calories || 0);

        if (score > bestScore) {
          bestScore = score;
          winner = index;
        }
      });

      return winner;
    }
  },
  props:{
    showCompareWindow:Boolean
}
};
</script>

<style scoped lang="scss" >

@use "../sass/global.scss" as *;
div {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 10px;
  font-family: Arial, Helvetica, sans-serif;
}
input {
  padding: 10px;
  margin: 10px 0;
  width: 350px;
  border: 2px solid #ccc;
  border-radius: 5px;
  font-size: 16px;
}
ul{
  list-style-type: none;
  padding: 0;
  margin: 10px 0;
}
li {
  padding: 10px;
  margin: 5px 0;
  background-color: #f9f9f9;
  border-radius: 3px;
  cursor: pointer;
}

button {
  margin-left: 8px;
  padding: 5px 10px;
  background-color:darkorange;
  color: white;
  border: none;
  border-radius: 3px;
  cursor: pointer;
}
button:hover {
  background-color: #0056b3;
}
table {
  border-collapse: collapse;
  margin-top: 20px;
  box-shadow: 0 2px 5px rgba(0,0,0,0.1);
  background-color: #ccc;
}
th, td {
  padding: 12px;
  text-align: center;
  border: 1px solid #ddd;
}
th {
  background-color: #f2f2f2;
  font-weight: bold;
}
.winner {
  background-color: #4CAF50 !important;
  color: white !important;
}
tr:nth-child(even) {
  background-color: #f9f9f9;
}
tr:hover {
  background-color: #f1f1f1;
}
h3 {
  color: #333;
  margin-top: 20px;
}


.compare-overlay {
  @include border;
  position: relative;
  left: 50%;
  transform: translateX(-50%);
  z-index: 10;
  width: 65%;
  padding: 18px;
  border-radius: 24px;
  background: $default-color;

}

.compare-overlay input {
  width: 100%;
  padding: 14px 16px;
  margin-bottom:16px;
  border-radius: 16px;
  font-size: 16px;
  outline: none;
  background: #fafafa;
  box-sizing: border-box;
}

.compare-overlay h3 {
  margin: 14px 0 10px;
  font-size: 18px;
  font-weight: 700;
  color: #1f1f1f;
}

.compare-overlay ul {
  list-style: none;
  padding: 0;
  margin: 10px 0 0;
}

.compare-overlay li {
  position: relative;
  padding: 14px 56px 14px 16px;
  margin: 10px 0;
  background: #fff;
  border: 1px solid #f0f0f0;
  border-radius: 18px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
  cursor: pointer;
  color: #222;
}

.compare-overlay li:hover {
  box-shadow: 0 0 4px rgba(0, 0, 0, .2);
}

.compare-overlay h3 + ul li {
  cursor: default;
}

.compare-overlay button {
  margin-left: 10px;
  padding: 7px 12px;
  background: #ff7a00;
  color: white;
  border: none;
  border-radius: 999px;
  cursor: pointer;
  font-weight: 700;
}

.compare-overlay button:hover {
  background: $secondary-color;
}


.compare-overlay p {
  margin: 8px 0 0;
  color: #666;
  font-size: 14px;
}

/* Mobile 375px */
@media (max-width: 600px){

.compare-overlay{
  width: 95%;
  padding: 12px;
  left: 0;
  transform: none;
}

/* fix global div flex problem on mobile */
.compare-overlay > div{
  width: 100%;
}

input{
  width: 100%;
  font-size: 14px;
  padding: 10px;
}

/* make list items tighter */
.compare-overlay li{
  padding: 10px;
  font-size: 14px;
}

/* button fits mobile */
button{
  padding: 5px 8px;
  font-size: 12px;
}

/* make table scroll horizontally instead of breaking layout */
table{
  display: block;
  width: 100%;
  overflow-x: auto;
  background: white;
}

/* smaller cells */
th,td{
  padding: 8px;
  font-size: 13px;
  min-width: 70px;
}

/* nutrient column stays readable */
td:first-child{
  font-weight: bold;
  min-width: 100px;
}

h3{
  font-size: 16px;
}

p{
  font-size: 13px;
}

}
</style>
