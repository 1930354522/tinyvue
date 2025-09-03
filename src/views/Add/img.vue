
<template>
    <div class="flex">
        <label class="label-text">请输入图片标题</label>
        <div>
            <input type="text" name="title" multiple v-model="title" placeholder="用于展示标题" />
        </div>
    </div>
    <div class="flex">
        <label class="label-text">请选择上传类型</label>
        <tiny-radio-group v-model="type" size="medium">
            <tiny-radio-button label="1" size="mini">小程序banner</tiny-radio-button>
            <tiny-radio-button label="2" size="mini">我的介绍banner</tiny-radio-button>
            <tiny-radio-button label="3" size="mini">头像</tiny-radio-button>
            <tiny-radio-button label="4" size="mini">所有logo</tiny-radio-button>
            <tiny-radio-button label="5" size="mini">公众号或网页二维码</tiny-radio-button>
        </tiny-radio-group>
    </div>
    <div class="flex">
        <label class="label-text">点击按钮可上传图片</label>
        <div>
            <input type="file" name="postImg" @change="postImg" />
        </div>
    </div>
    <div style="min-height: 200px;">
        <h3 style="text-align: left;">图片列表</h3>
        <tiny-image style="width: 100px; height: 100px;" v-for="(imgList, index) in imgList" :key="'img' + index"
            :src="imgList.imgSrc"></tiny-image>
    </div>
    <div class="flex">
        <label class="label-text">备注</label>
        <div>
            <input type="text" name="remark" v-model="remark"  placeholder="备注"/>
        </div>
    </div>
    <div class="flex">
        <label class="label-text">确认后请点提交</label>
        <div>
            <tiny-button @click="submit" type="primary" size="medium">确认提交</tiny-button>
        </div>
    </div>
</template>
  
<script lang="jsx">
import axios from 'axios'

import { FileUpload, Button, Modal, Radio, RadioGroup } from '@opentiny/vue'
export default {
    components: {
        TinyFileUpload: FileUpload,
        TinyButton: Button,
        TinyRadio: Radio,
        TinyRadioGroup: RadioGroup
    },
    data() {
        return {
            type: 1,
            imgList: [],
            title: '',
            remark: ''
        }

    },
    methods: {
        beforeUpload() {
            Modal.message('查看请求头示例请打开浏览器开发者工具 network 的 upload 请求')

            return true
        },
        postImg(e) {
            var that = this;
            console.log(e.target.files)//这个就是选中文件信息
            let formdata = new FormData()
            Array.from(e.target.files).map(item => {
                console.log(item)
                formdata.append("file", item)  //将每一个文件图片都加进formdata
            })
            axios.post("https://www.gavinbook.cn:8899/Img/postImg", formdata).then(res => {
                console.log(res)
                console.log('datqa', res.data.data)
                if (res.data.data) {
                    res.data.data.forEach(element => {
                        that.imgList.push({ id: element.id, imgSrc: element.imgSrc })
                    });
                }
                console.log('123123', that.imgList)
            })
        },
        submit() {
            if (this.imgList.length <= 0 || !this.title) {
                Modal.message({ message: '标题或图片不能为空', duration: 1000, status: 'warning' })
            } else {
                var imgList = '';
                this.imgList.forEach(element => {
                    imgList = element.id + ',' +imgList
                });
                axios.post("https://www.gavinbook.cn:8899/Img/upImgType", {
                    imgList: imgList,
                    title: this.title,
                    remark: this.remark,
                    type:this.type
                }).then(res => {
                    if (res.data.code == 0) {
                        Modal.message({ message: res.data.message, duration: 1000, status: 'success' })
                        this.imgList = []
                        this.title = ''
                        this.remark = ''
                        this.type = 1
                    } else {
                        Modal.message({ message: res.data.message, status: 'warning' })
                    }
                })
            }
        }
    },
    mounted() {
    },
}
</script>
  
<style scoped>
input {
    display: block !important;
    font-size: 16px;
    height: 32px;
    line-height: 32px;
}

.flex {
    display: flex;
    justify-content: flex-start;
    margin-bottom: 20px;
}

.flex .label-text {
    width: 200px;
    height: 32px;
    line-height: 32px;
    text-align: left;
}
</style>
  