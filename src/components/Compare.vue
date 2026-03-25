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
   <div v-if="selectedFoods.length > 0" class="compare-grid">
  <div v-for="food in selectedFoods" :key="food.restaurantId + '-' + food.id" class="food-card">
    <h3>{{ food.name }}</h3>

    <div class="nutrition-row">
      <span>{{ food.calories }} kcal</span><br>
      <span><strong>protein: </strong> {{ food.protein }}g</span>
      <span><strong> carbs:</strong> {{ food.carbs }}g</span>
      <span><strong> fat:</strong>{{ food.fat }}g</span>
    </div>

    <div class="nutrition-row secondary">
      <span> Sugar: {{ food.sugar }}g</span>
      <span> Fiber: {{ food.fiber }}g</span>
      <span> Salt: {{ food.sodium }}mg</span>
    </div>

    <div class="price">
      {{ food.price }} kr
    </div>

    <button @click="remove(selectedFoods.indexOf(food))">
      Remove
    </button>

  </div>
</div>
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
    // toggleCompare() {
    //   this.showCompareWindow = !this.showCompareWindow
    // }
  },
   props:{
    showCompareWindow:Boolean
}
};
</script>


<style scoped lang="scss" >

@use "../sass/global.scss" as *;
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
</style>
