<template>
  <div class="font-container">
    <h3 class="font-shadow">字体样式 - 阴影效果</h3>
    <h3 class="font-bold">字体样式 - 加粗效果</h3>
    <h3 class="font-italic">字体样式 - 斜体效果</h3>
    <h3 class="font-underline">字体样式 - 下划线效果</h3>
    <h3 class="font-overline">字体样式 - 上划线效果</h3>
    <h3 class="font-line-through">字体样式 - 删除线效果</h3>
    <h3 class="font-gradient">字体样式 - 渐变色效果</h3>
    <h3 class="font-glow">字体样式 - 发光效果</h3>
    <h3 class="font-outline">字体样式 - 描边效果</h3>
    <h3 class="font-rotate">字体样式 - 旋转效果</h3>
    <h3 class="font-scale">字体样式 - 缩放效果</h3>
    <h3 class="font-blink">字体样式 - 闪烁效果</h3>
    <h3 class="font-capitalize">字体样式 - 首字母大写</h3>
    <h3 class="font-uppercase">字体样式 - 全部大写</h3>
    <h3 class="font-lowercase">字体样式 - 全部小写</h3>
    <h3 class="font-letter-spacing">字体样式 - 字间距调整</h3>
    <h3 class="font-word-spacing">字体样式 - 词间距调整</h3>
    <h3 class="font-text-shadow-multiple">字体样式 - 多层阴影</h3>
    <h3 class="font-backdrop">字体样式 - 背景高光</h3>
    <h3 class="font-stroke">字体样式 - 双线效果</h3>
    <h3 class="font-blur">字体样式 - 模糊效果</h3>
    <h3 class="font-comic">字体样式 - 卡通字体</h3>
    <h3 class="font-serif">字体样式 - 衬线字体</h3>
    <h3 class="font-sans-serif">字体样式 - 无衬线字体</h3>
    <h3 class="font-mono">字体样式 - 等宽字体</h3>
    <h3 class="font-mix">字体样式 - 混合效果</h3>
    <h3 class="font-3d">字体样式 - 3D效果</h3>
    <h3 class="font-neon">字体样式 - 霓虹效果</h3>
    <h3 class="font-typewriter">
      <span class="typed-text"></span>
      <span class="cursor"></span>
    </h3>
  </div>
</template>
<script setup lang="ts">
import { onMounted } from 'vue';

onMounted(() => {
  const typedTextElement = document.querySelector('.typed-text') as HTMLSpanElement;
  const textToType = '字体样式 - 打字机效果';
  let index = 0;
  let isCursorVisible = true;
  const cursorSpeed = 100; // 光标闪烁速度（毫秒）
  
  // 光标闪烁函数
  function toggleCursor() {
    const cursor = document.querySelector('.cursor') as HTMLSpanElement;
    if (cursor) {
      cursor.style.opacity = isCursorVisible ? '1' : '0';
      isCursorVisible = !isCursorVisible;
    }
    
    // 当光标闪烁时，检查是否需要显示下一个字符
    if (isCursorVisible && index < textToType.length) {
      typedTextElement.textContent += textToType[index];
      index++;
    }
    
    // 如果文本还没打完，继续闪烁
    if (index < textToType.length) {
      setTimeout(toggleCursor, cursorSpeed);
    }
  }
  
  // 开始打字机效果
  toggleCursor();
});
</script>
<style scoped>
.font-container {
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

/* 阴影效果 */
.font-shadow {
  color: #333;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
}

/* 加粗效果 */
.font-bold {
  font-weight: 900;
  color: #2c3e50;
}

/* 斜体效果 */
.font-italic {
  font-style: italic;
  color: #7f8c8d;
}

/* 下划线效果 */
.font-underline {
  text-decoration: underline;
  color: #3498db;
}

/* 上划线效果 */
.font-overline {
  text-decoration: overline;
  color: #9b59b6;
}

/* 删除线效果 */
.font-line-through {
  text-decoration: line-through;
  color: #e74c3c;
}

/* 渐变色效果 */
.font-gradient {
  background: linear-gradient(90deg, #ff6b6b, #4ecdc4);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  color: transparent;
}

/* 发光效果 */
.font-glow {
  color: #fff;
  text-shadow: 0 0 10px #00f, 0 0 20px #00f, 0 0 30px #00f;
}

/* 描边效果 */
.font-outline {
  color: #fff;
  text-shadow: 
    -1px -1px 0 #000,
    1px -1px 0 #000,
    -1px 1px 0 #000,
    1px 1px 0 #000;
}

/* 旋转效果 */
.font-rotate {
  transform: rotate(-2deg);
  color: #f39c12;
  display: inline-block;
}

/* 缩放效果 */
.font-scale {
  transform: scale(1.2);
  color: #16a085;
  display: inline-block;
}

/* 闪烁效果 */
@keyframes blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
}
.font-blink {
  animation: blink 1s infinite;
  color: #e74c3c;
}

/* 首字母大写 */
.font-capitalize {
  text-transform: capitalize;
  color: #9b59b6;
}

/* 全部大写 */
.font-uppercase {
  text-transform: uppercase;
  color: #34495e;
}

/* 全部小写 */
.font-lowercase {
  text-transform: lowercase;
  color: #7f8c8d;
}

/* 字间距调整 */
.font-letter-spacing {
  letter-spacing: 5px;
  color: #3498db;
}

/* 词间距调整 */
.font-word-spacing {
  word-spacing: 10px;
  color: #27ae60;
}

/* 多层阴影 */
.font-text-shadow-multiple {
  color: #fff;
  text-shadow: 
    1px 1px 0 #000,
    2px 2px 0 #000,
    3px 3px 0 #000,
    4px 4px 0 #000,
    5px 5px 0 #000;
}

/* 背景高光 */
.font-backdrop {
  background-color: #ffff00;
  color: #000;
  padding: 0 5px;
}

/* 双线效果 */
.font-stroke {
  color: #fff;
  text-shadow: 
    -1px 0 #000,
    0 1px #000,
    1px 0 #000,
    0 -1px #000;
}

/* 模糊效果 */
.font-blur {
  color: transparent;
  text-shadow: 0 0 5px rgba(0, 0, 0, 0.5);
}

/* 卡通字体 */
.font-comic {
  font-family: 'Comic Sans MS', cursive, sans-serif;
  color: #e67e22;
}

/* 衬线字体 */
.font-serif {
  font-family: Georgia, serif;
  color: #555;
}

/* 无衬线字体 */
.font-sans-serif {
  font-family: Arial, sans-serif;
  color: #333;
}

/* 等宽字体 */
.font-mono {
  font-family: 'Courier New', monospace;
  color: #2c3e50;
}

/* 混合效果 */
.font-mix {
  font-weight: bold;
  font-style: italic;
  text-decoration: underline;
  color: #8e44ad;
}

/* 3D效果 */
.font-3d {
  color: #fff;
  text-shadow: 
    0 1px 0 #ccc,
    0 2px 0 #c9c9c9,
    0 3px 0 #bbb,
    0 4px 0 #b9b9b9,
    0 5px 0 #aaa,
    0 6px 1px rgba(0,0,0,.1),
    0 0 5px rgba(0,0,0,.1),
    0 1px 3px rgba(0,0,0,.3),
    0 3px 5px rgba(0,0,0,.2),
    0 5px 10px rgba(0,0,0,.25),
    0 10px 10px rgba(0,0,0,.2),
    0 20px 20px rgba(0,0,0,.15);
}

/* 霓虹效果 */
.font-neon {
  color: #fff;
  text-shadow: 
    0 0 5px #fff,
    0 0 10px #fff,
    0 0 20px #ff00de,
    0 0 30px #ff00de,
    0 0 40px #ff00de,
    0 0 55px #ff00de,
    0 0 75px #ff00de;
}

/* 打字机效果 */
.font-typewriter {
  font-size: 1.5em;
  font-weight: bold;
  color: #2c3e50;
  position: relative;
  display: inline-block;
  padding: 10px 0;
}

.font-typewriter .typed-text {
  color: #3498db;
}

.font-typewriter .cursor {
  display: inline-block;
  width: 3px;
  height: 1.2em;
  background-color: #3498db;
  vertical-align: text-bottom;
  margin-left: 2px;
  animation: none; /* 我们使用JavaScript控制光标闪烁 */
}
</style>
