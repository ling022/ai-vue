<template>
  <div class="backend-layout">
    <el-container class="main-container">
        <sideleft />
      <el-container>
        <el-header>
          <Dingbu />
        </el-header>
        <el-main class="main-content">
            <router-view class="content-container"></router-view>
        </el-main>
      </el-container>
    </el-container>
  </div>
</template>
<script setup>
import sideleft from './sideleft.vue'
import Dingbu from './Dingbu.vue'
</script>
<style  lang="scss" scoped> 
.backend-layout {
  height: 100vh;
  .el-header{
    height: 74px!important;
  }
  .main-container{
    height: 100%;
    .content-container{
      padding:20px;
      background-color: #fff;
      min-height:calc(100% - 74px);
    }
  }
} 
</style>