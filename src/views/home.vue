<script setup lang="ts">
import { Menu } from '@element-plus/icons-vue';
</script>

<template>
  <div class="common-layout">
    <el-container>
      <el-header>Header</el-header>
      <el-container>
        <el-aside width="200px">
          <el-menu
            default-active="2"
            class="el-menu-vertical-demo"
          >
            <el-sub-menu index="1">
              <template #title>
                <el-icon><Menu /></el-icon>
                <span>CSS库</span>
              </template>
              <el-menu-item-group>
                <el-menu-item index="1-1" @click="$router.push('/home/fontBox')">字体库</el-menu-item>
                <el-menu-item index="1-4" @click="$router.push('/home/fontStyle')">字体样式</el-menu-item>
                <el-menu-item index="1-2" @click="$router.push('/home/Button')">Button</el-menu-item>
                <el-menu-item index="1-3" @click="$router.push('/home/checkBox')">CheckBox</el-menu-item>
                <el-menu-item index="1-5" @click="$router.push('/home/loading')">loading</el-menu-item>
              </el-menu-item-group>
              <el-sub-menu index="1-7">
                <template #title><span>item four</span></template>
                <el-menu-item index="1-7-1">item one</el-menu-item>
              </el-sub-menu>
            </el-sub-menu>
          </el-menu>
        </el-aside>
        <el-main>
          <router-view />
        </el-main>
      </el-container>
    </el-container>
  </div>
</template>

<style>
.el-container{
  height: 100%
}
.common-layout {
  height: 100vh;
}

.el-header {
  background-color: #409EFF;
  color: white;
  text-align: center;
  line-height: 60px;
  font-size: 18px;
}

.el-aside {
  background-color: #F5F7FA;
  color: #606266;
  text-align: center;
  font-size: 16px;
  border-right: 1px solid #EBEEF5;
}

.el-main {
  background-color: #FFFFFF;
  color: #606266;
  text-align: center;
  line-height: normal;
  font-size: 16px;
  overflow-y: auto;
  padding: 40px 40px 120px  40px !important;
  overflow: auto;
}
</style>