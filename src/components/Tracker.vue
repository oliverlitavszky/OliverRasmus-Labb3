<template>
  <transition name="fade">
    <div v-show="showTracker" class="cal-window">
      <div class="calories">
        <p>Calories <br> 2000</p>
      </div>
      <div class="fibre">
        <p>Fibres <br> 110</p>
      </div>
      <div class="protein">
        <p>Protein <br>60</p>
      </div>
      <div class="fats">
        <p>Fats <br> 25</p>
      </div>
    </div>
  </transition>
</template>

<script>
export default {
  name:"Tracker",

  props:{
    showTracker:Boolean
  }
}
</script>

<style scoped lang="scss">
@use "../sass/global.scss" as *;

html {
  @include hero;

}

.cal-window {
  position: absolute;
  height: 45vh;
  width: 120vh;
  background-color: $default-color;
  border-radius: 10px;
  display: flex;
  justify-content: space-around;
  box-shadow: 0px 0px 5px 0px black;
}

.cal-window div {
  margin-top: 8%;
  border-radius: 100%;

}

.cal-window p {
  text-align: center;
  margin-top: 6em;
  color: black;
}

.calories {
  height: 8vh;
  width: 8vh;
  background-color:rgb(255, 0, 0, 0.10);
  box-shadow: 0px 0px 40px 0px #f42d2d55;
}

.fibre {
  height: 8vh;
  width: 8vh;
  background-color: rgb(0, 255, 0, 0.10);
  box-shadow: 0px 0px 40px 0px #4bf42d55;
}

.fats {
  height: 8vh;
  width: 8vh;
  background-color:rgb(255, 155, 0, 0.10);
  box-shadow: 0px 0px 40px 0px #f4b52d55;
}

.protein {
  height: 8vh;
  width: 8vh;
  background-color: rgb(0, 0, 255, 0.10);
  box-shadow: 0px 0px 40px 0px #2d37f455;
}

.calories .fibre .fats .protein {
  height: 8vh;
  width: 8vh;
}

</style>
