<template>
  <div class="content">
    <el-divider>
      elementUI
    </el-divider>
    <div class="ELButton">
        <el-button type="primary">主要按钮</el-button>
        <el-button type="success">成功按钮</el-button>
        <el-button type="info">信息按钮</el-button>
        <el-button type="warning">警告按钮</el-button>
        <el-button type="danger">危险按钮</el-button>
    </div>
    <el-divider>
      <el-icon><star-filled /></el-icon>
    </el-divider>
    <div class="fullBox">
        <div class="button btn-1">纯色按钮</div>
        <div class="button btn-2">纯色按钮</div>
        <div class="button btn-3">纯色按钮</div>
        <div class="button btn-4">纯色按钮</div>
        <div class="button btn-5">纯色按钮</div>
        <div class="button btn-6">纯色按钮</div>
        <div class="button btn-7">纯色按钮</div>
        <div class="button btn-8">纯色按钮</div>
        <div class="button btn-9">纯色按钮</div>
        <div class="button btn-10">纯色按钮</div>
        <div class="button btn-11">纯色按钮</div>
        <div class="button btn-12">纯色按钮</div>
        <div class="button btn-13">纯色按钮</div>
        <div class="button btn-14">纯色按钮</div>
        <div class="button btn-15">纯色按钮</div>
        <div class="button btn-16">纯色按钮</div>
        <div class="button btn-17">纯色按钮</div>
        <div class="button btn-18">纯色按钮</div>
    </div>
    <el-divider>
      <el-icon><star-filled /></el-icon>
    </el-divider>
    <div class="colorChange">
        <div class="button grad-1">渐变色按钮</div>
        <div class="button grad-2">渐变色按钮</div>
        <div class="button grad-3">渐变色按钮</div>
        <div class="button grad-4">渐变色按钮</div>
        <div class="button grad-5">渐变色按钮</div>
        <div class="button grad-6">渐变色按钮</div>
        <div class="button grad-7">渐变色按钮</div>
        <div class="button grad-8">渐变色按钮</div>
        <div class="button grad-9">渐变色按钮</div>
        <div class="button grad-10">渐变色按钮</div>
        <div class="button grad-11">渐变色按钮</div>
        <div class="button grad-12">渐变色按钮</div>
        <div class="button grad-13">渐变色按钮</div>
        <div class="button grad-14">渐变色按钮</div>
        <div class="button grad-15">渐变色按钮</div>
        <div class="button grad-16">渐变色按钮</div>
        <div class="button grad-17">渐变色按钮</div>
        <div class="button grad-18">渐变色按钮</div>
    </div>
    <el-divider>
      动画效果
    </el-divider>
    <div class="activeButton">
        <button class="activebutton1">
            <svg viewBox="0 0 16 16" class="bi bi-twitter" fill="currentColor" height="18" width="18" xmlns="http://www.w3.org/2000/svg">
                <path d="M5.026 15c6.038 0 9.341-5.003 9.341-9.334 0-.14 0-.282-.006-.422A6.685 6.685 0 0 0 16 3.542a6.658 6.658 0 0 1-1.889.518 3.301 3.301 0 0 0 1.447-1.817 6.533 6.533 0 0 1-2.087.793A3.286 3.286 0 0 0 7.875 6.03a9.325 9.325 0 0 1-6.767-3.429 3.289 3.289 0 0 0 1.018 4.382A3.323 3.323 0 0 1 .64 6.575v.045a3.288 3.288 0 0 0 2.632 3.218 3.203 3.203 0 0 1-.865.115 3.23 3.23 0 0 1-.614-.057 3.283 3.283 0 0 0 3.067 2.277A6.588 6.588 0 0 1 .78 13.58a6.32 6.32 0 0 1-.78-.045A9.344 9.344 0 0 0 5.026 15z"></path>
            </svg>
            <span>Twitter</span>
        </button>
    </div>
  </div>
</template>
<script setup lang="ts">
import { ElButton, ElDivider } from 'element-plus'
import { StarFilled } from '@element-plus/icons-vue'
</script>
<style scoped less>
.content {
  padding: 20px;
}
.fullBox, .colorChange {
  margin-top: 20px;
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
.button {
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
  text-align: center;
  min-width: 60px;
  transition: all 0.3s ease;
}
/* fullBox 纯色按钮 */
.fullBox .btn-1 { background-color: #ff6b6b; color: white; }
.fullBox .btn-2 { background-color: #4ecdc4; color: white; }
.fullBox .btn-3 { background-color: #45b7d1; color: white; }
.fullBox .btn-4 { background-color: #96ceb4; color: #2d3436; }
.fullBox .btn-5 { background-color: #ffeaa7; color: #2d3436; }
.fullBox .btn-6 { background-color: #dda0dd; color: white; }
.fullBox .btn-7 { background-color: #98d8c8; color: #2d3436; }
.fullBox .btn-8 { background-color: #f7dc6f; color: #2d3436; }
.fullBox .btn-9 { background-color: #bb8fce; color: white; }
.fullBox .btn-10 { background-color: #85c1e9; color: #2d3436; }
.fullBox .btn-11 { background-color: #f8b500; color: white; }
.fullBox .btn-12 { background-color: #6c5ce7; color: white; }
.fullBox .btn-13 { background-color: #00b894; color: white; }
.fullBox .btn-14 { background-color: #fdcb6e; color: #2d3436; }
.fullBox .btn-15 { background-color: #e17055; color: white; }
.fullBox .btn-16 { background-color: #00cec9; color: white; }
.fullBox .btn-17 { background-color: #ff7675; color: white; }
.fullBox .btn-18 { background-color: #a29bfe; color: white; }

/* colorChange 渐变色按钮 */
.colorChange .grad-1 {
  background: linear-gradient(45deg, #ff6b6b, #ee5a24);
  color: white;
}
.colorChange .grad-2 {
  background: linear-gradient(45deg, #4ecdc4, #26de81);
  color: white;
}
.colorChange .grad-3 {
  background: linear-gradient(45deg, #45b7d1, #0984e3);
  color: white;
}
.colorChange .grad-4 {
  background: linear-gradient(45deg, #96ceb4, #55efc4);
  color: #2d3436;
}
.colorChange .grad-5 {
  background: linear-gradient(45deg, #ffeaa7, #fdcb6e);
  color: #2d3436;
}
.colorChange .grad-6 {
  background: linear-gradient(45deg, #dda0dd, #e84393);
  color: white;
}
.colorChange .grad-7 {
  background: linear-gradient(45deg, #98d8c8, #00b894);
  color: #2d3436;
}
.colorChange .grad-8 {
  background: linear-gradient(45deg, #f7dc6f, #f39c12);
  color: #2d3436;
}
.colorChange .grad-9 {
  background: linear-gradient(45deg, #bb8fce, #8e44ad);
  color: white;
}
.colorChange .grad-10 {
  background: linear-gradient(45deg, #85c1e9, #3498db);
  color: #2d3436;
}
.colorChange .grad-11 {
  background: linear-gradient(45deg, #f8b500, #e67e22);
  color: white;
}
.colorChange .grad-12 {
  background: linear-gradient(45deg, #6c5ce7, #a29bfe);
  color: white;
}
.colorChange .grad-13 {
  background: linear-gradient(45deg, #00b894, #00cec9);
  color: white;
}
.colorChange .grad-14 {
  background: linear-gradient(45deg, #fdcb6e, #feca57);
  color: #2d3436;
}
.colorChange .grad-15 {
  background: linear-gradient(45deg, #e17055, #ff7675);
  color: white;
}
.colorChange .grad-16 {
  background: linear-gradient(45deg, #00cec9, #74b9ff);
  color: white;
}
.colorChange .grad-17 {
  background: linear-gradient(45deg, #ff7675, #d63031);
  color: white;
}
.colorChange .grad-18 {
  background: linear-gradient(45deg, #a29bfe, #6c5ce7);
  color: white;
}

/* 按钮悬停效果 */
.button:hover {
  opacity: 0.9;
  transform: translateY(-1px);
}


.activebutton1 {
    background: transparent;
  position: relative;
  padding: 5px 15px;
  display: flex;
  align-items: center;
  font-size: 17px;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
  border: 1px solid rgb(40, 144, 241);
  border-radius: 25px;
  outline: none;
  overflow: hidden;
  color: rgb(40, 144, 241);
  transition: color 0.3s 0.1s ease-out;
  text-align: center;
  span {
    margin: 10px;
    z-index: 99;
    }
    svg {
      z-index: 99;
    }
}


.activebutton1::before {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  margin: auto;
  content: '';
  border-radius: 50%;
  display: block;
  width: 20em;
  height: 20em;
  left: -5em;
  text-align: center;
  transition: box-shadow 0.5s ease-out;
  z-index: 1;
}

.activebutton1:hover {
  color: #fff;
  border: 1px solid rgb(40, 144, 241);
}

.activebutton1:hover::before {
  box-shadow: inset 0 0 0 10em rgb(40, 144, 241);
}
 
</style>