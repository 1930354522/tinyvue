<template>
  <div class="list">
    <div class="tiny-upload__text">将文件拖到此处，或<em>点击上传</em></div>
    <tiny-file-upload drag :action="action" multiple accept=".png,.jpeg,.jpg" @drop-error="dropErrorHandler" @change="change">
      <tiny-icon-picture class="tiny-svg-size icon-fileupload"></tiny-icon-picture>
    </tiny-file-upload>
    <div class="demo-image__preview">
      <tiny-image :src="url" :preview-src-list="srcList" :z-index="3000" show-index :appendToBody="false"></tiny-image>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { TinyImage, TinyFileUpload, TinyModal  } from '@opentiny/vue'
import { iconPicture } from '@opentiny/vue-icon'
const action = ref('https://www.gavinbook.cn:8899/Img/postImg')
const TinyIconPicture = iconPicture()
function change(file) {
  console.log(file)
}
function dropErrorHandler(files) {
  TinyModal.message(`有${files.length}个文件拖拽失败`)
}
const url = ref(`https://res.hc-cdn.com/tiny-vue-web-doc/3.23.0.20250521142915/static/images/mountain.png`)
const srcList = ref([
  `https://res.hc-cdn.com/tiny-vue-web-doc/3.23.0.20250521142915/static/images/mountain.png`,
  `https://res.hc-cdn.com/tiny-vue-web-doc/3.23.0.20250521142915/static/images/house.jpg`,
  `https://res.hc-cdn.com/tiny-vue-web-doc/3.23.0.20250521142915/static/images/bridge.jpg`
])


</script>

<style scoped>
.demo-image__preview {
  width: 200px;
  height: 200px;
}
.tiny-upload__text {
  color: #595959;
  margin-bottom: 8px;
  font-size: 14px;
}
.list{
}
</style>
