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
        this.selectedFoods.push(food);
      }
      // rensa sökresultat
      this.searchQuery = '';
      this.searchResults = [];
    },
    remove(index) {
      this.selectedFoods.splice(index, 1);
    },
    // toggleCompare() {
    //   this.showCompareWindow = !this.showCompareWindow
    // }
  },
   props:{
    showCompareWindow:Boolean
}
};
</script>

<style scoped>
/* Basic styling for inner content only */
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
  width: 300px;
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

  /* Sökruta visas över video och hamnar snyggt och centrerat*/
  .compare-overlay {
    position: absolute;
    top: 20%;                     /* Flyttat ner den lite så header syns tydligt */
    left: 50%;
    transform: translateX(-50%);
    z-index: 10;                  /* placerad över video (z-index -1) */
    background: rgba(255, 255, 255, 0.95);
    padding: 15px;
    border-radius: 8px;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
    max-width: 80%;
    width: 400px;
    max-height: 70vh;
    overflow-y: auto;
  }

</style>
