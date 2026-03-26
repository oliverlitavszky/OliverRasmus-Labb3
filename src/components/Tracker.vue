<template>
  <transition name="fade">
    <div v-show="showTracker" class="cal-window">
      <div class="calorie-progress">
        <div class="calorie-text">
          <span class="cal-done">{{ totalCalories }} kcal</span>
          <span class="cal-goal">{{ calorieGoal }} goal</span>
        </div>

        <div class="progress-bar">
          <div class="progress-fill" :style="{ width: calorieWidth }"></div>
        </div>
      </div>

      <div class="macro-circle fiber">
        <p class="label">Fibres</p>
        <p class="value">{{ totalFiber }}</p>
      </div>

      <div class="macro-circle protein">
        <p class="label">Protein</p>
        <p class="value">{{ totalProtein }}</p>
      </div>

      <div class="macro-circle fats">
        <p class="label">Fats</p>
        <p class="value">{{ totalFat }}</p>
      </div>
    </div>
  </transition>
</template>

<script>
export default {
  name: "Tracker",

  props: {
    showTracker: Boolean,
    foods: {
      type: Array,
      default: () => []
    }
  },

  data() {
    return {
      calorieGoal: 2000,
      proteinGoal: 60,
      fiberGoal: 110,
      fatGoal: 25
    }
  },

  computed: {
    totalCalories() {
      let total = 0

      for (let i = 0; i < this.foods.length; i++) {
        total += Number(this.foods[i].calories) || 0
      }

      return total
    },

    totalProtein() {
      let total = 0

      for (let i = 0; i < this.foods.length; i++) {
        total += Number(this.foods[i].protein) || 0
      }

      return total
    },

    totalFiber() {
      let total = 0

      for (let i = 0; i < this.foods.length; i++) {
        total += Number(this.foods[i].fiber) || 0
      }

      return total
    },

    totalFat() {
      let total = 0

      for (let i = 0; i < this.foods.length; i++) {
        total += Number(this.foods[i].fat) || 0
      }

      return total
    },

    calorieWidth() {
      return Math.min((this.totalCalories / this.calorieGoal) * 100, 100) + "%"
    }
  }
}
</script>

<style scoped lang="scss">
@use "../sass/global.scss" as *;

.cal-window {
  @include border;
  position: relative;
  background: rgba(255, 240, 223, 0.307);
  margin: 40px auto;
  padding: 90px 40px 40px 40px;
  width: 950px;
  max-width: 90%;
  border-radius: 24px;
  display: flex;
  justify-content: space-evenly;
  align-items: center;
  gap: 20px;
  flex-wrap: wrap;
}

.calorie-progress {
  position: absolute;
  top: 28px;
  left: 0;
  width: 100%;
  padding: 0 40px;
}

.calorie-text {
  display: flex;
  justify-content: space-between;
  margin-bottom: 10px;
  font-size: 14px;
  font-weight: 600;
  color: #555;
}

.cal-done {
  color: #111;
}

.cal-goal {
  color: #888;
}

.progress-bar {
  height: 8px;
  background: white;
  border-radius: 999px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: #ff8a3d;
  border-radius: 999px;
  transition: width 0.5s ease;
}

.macro-circle {
  width: 140px;
  height: 140px;
  border-radius: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  transition: 0.3s;
}

.macro-circle:hover {
  transform: translateY(-2px);
}

.label {
  margin: 0;
  font-size: 14px;
  letter-spacing: 0.5px;
  color: #777;
  font-weight: 600;
}

.value {
  margin: 6px 0 0;
  font-size: 32px;
  font-weight: 700;
  color: #111;
}

.fiber {
  background: rgba(80, 200, 120, 0.08);
  box-shadow:
    0 10px 30px rgba(80, 200, 120, 0.15),
    inset 0 0 0 1px rgba(80, 200, 120, 0.15);
}

.protein {
  background: rgba(90, 140, 255, 0.08);
  box-shadow:
    0 10px 30px rgba(90, 140, 255, 0.15),
    inset 0 0 0 1px rgba(90, 140, 255, 0.15);
}

.fats {
  background: rgba(255, 170, 70, 0.08);
  box-shadow:
    0 10px 30px rgba(255, 170, 70, 0.15),
    inset 0 0 0 1px rgba(255, 170, 70, 0.15);
}

/* Mobile 375px */
@media (max-width: 600px) {

.cal-window {
  width: 95%;
  padding: 70px 15px 25px 15px;
  gap: 15px;
}

.calorie-progress {
  padding: 0 15px;
  top: 15px;
}

.calorie-text {
  font-size: 12px;
}

.progress-bar {
  height: 6px;
}

/* make macro circles smaller */
.macro-circle {
  width: 95px;
  height: 95px;
}

.value {
  font-size: 22px;
}

.label {
  font-size: 12px;
}

/* stack nicer */
.cal-window {
  justify-content: center;
}

}
</style>
