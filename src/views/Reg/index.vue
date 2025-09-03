<template>
    <h1 style="display: none;">超会课堂官方网站</h1>
    <title style="display: none;">超会课堂官方网站</title>
    <div class="box">
        <div class="left" v-if="screenType">
            <tiny-carousel :height="bannerHeight + 'px'" show-title>
                <tiny-carousel-item class="carousel-item-demo" v-for="(item, id) in imgList" :key="id + 'img'"
                    :title="item.title">
                    <img :src="item.imgSrc" style="width: 100%; height: 100%;">
                </tiny-carousel-item>
            </tiny-carousel>
            <tiny-calendar :style="'height:' + calendarHeight + 'px;'"></tiny-calendar>
        </div>
        <div class="right" :style="screenType ? 'width:30%;padding:10px' : 'width:100%;'">
            <div v-if="!screenType">
                <tiny-carousel :height="bannerHeight + 'px'" show-title>
                    <tiny-carousel-item class="carousel-item-demo" v-for="(item, id) in imgList" :key="id + 'img'"
                        :title="item.title">
                        <img :src="item.imgSrc" style="width: 100%; height: 100%;">
                    </tiny-carousel-item>
                </tiny-carousel>
            </div>
            <div :style="screenType ? '' : 'padding:20px'">
                <div v-show="login">
                    <tiny-form ref="ruleFormRef" :model="loginData" :rules="rules" :validate-on-rule-change="isvalidate"
                        label-width="140px" validate-type="text" :inline-message="true" @validate="validate">
                        <tiny-form-item label="小程序号码" prop="phoneNum">
                            <tiny-input v-model="loginData.phoneNum" placeholder="请先在小程序绑定手机号"></tiny-input>
                        </tiny-form-item>
                        <tiny-form-item label="小程序密码" prop="passWord">
                            <tiny-input v-model="loginData.passWord" type="password" placeholder="请先在小程序绑定密码"
                                @keyup.enter="handleSubmit()"></tiny-input>
                        </tiny-form-item>
                        <tiny-form-item>
                            <tiny-button type="primary" @click="handleSubmit()"> 登录 </tiny-button>
                            <tiny-button @click="reg()"> 注册 </tiny-button>
                        </tiny-form-item>
                    </tiny-form>
                </div>
                <div v-show="!login">
                    <div class="reg">
                        <div class="e1">
                            <h3>1.微信扫二维码登录小程序</h3>
                            <img />
                        </div>
                        <div class="e2">
                            <h3>2.点击获取用户头像和用户名</h3>
                            <img />
                        </div>
                        <div class="e3">
                            <h3>3.完成。code为你的专属码,请联系机构添加教师信息即可登录</h3>
                            <img />
                        </div>
                        <tiny-guide :show-step="showStep" :dom-data="domData" width="350"
                            :modal-overlay-opening-paddin="size"></tiny-guide>
                        <tiny-guide :show-step="showStep2" :dom-data="domData2" width="350"
                            :modal-overlay-opening-paddin="size"></tiny-guide>
                        <tiny-guide :show-step="showStep3" :dom-data="domData3" width="350"
                            :modal-overlay-opening-paddin="size"></tiny-guide>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <div class="ipcbox" @click="icp()">
        <div class="content">
            粤ICP备2023135368号 | Made is Gavin
        </div>
    </div>
</template>
  
<script lang="jsx">
import CryptoJS from 'crypto-js';
import axios from 'axios'
import { Form, FormItem, Input, Modal, Carousel, CarouselItem, Calendar, Guide } from '@opentiny/vue'
export default {
    components: {
        TinyForm: Form,
        TinyFormItem: FormItem,
        TinyInput: Input,
        TinyCarousel: Carousel,
        TinyCarouselItem: CarouselItem,
        TinyCalendar: Calendar,
        TinyGuide: Guide
    },
    data() {
        return {
            screenType: 1,
            bannerHeight: 0,
            calendarHeight: 0,
            imgList: [],
            login: true,
            loginData: {
                phoneNum: '',
                passWord: ''
            },
            isvalidate: true,
            rules: {
                phoneNum: [
                    { required: true, message: '手机号需11位数', trigger: 'blur' },
                    { min: 11, max: 11, message: '手机号需11位数', trigger: ['change', 'blur'] }
                ],
                passWord: [
                    { required: true, message: '密码长度必须不小于6', trigger: 'blur' },
                    { min: 6, message: '长度必须不小于6', trigger: ['change', 'blur'] }
                ]
            },
            showStep: false,
            showStep2: false,
            showStep3: false,
            domData: [
                {
                    title: '1.微信扫二维码登录小程序',
                    text: `<img src="https://www.gavinbook.cn:8899/storage/img/20231010/982f1ac2ecc56df668b99be1e03a60c8.jpg" style='height:225px;max-width:100%;padding-bottom:16px' />`,
                    domElement: '.e1',
                    button: [
                        {
                            text: '下一步',
                            action: 'next'
                        }
                    ], destroy: () => {
                        this.showStep2 = !this.showStep2
                    }
                },
            ],
            domData2: [
                {
                    title: '2.点击获取用户头像和用户名',
                    text: `<img src="https://www.gavinbook.cn:8899/storage/img/20231124/25909a03dec0e2f8396f4b3025c12afc.jpeg" style='height:225px;max-width:100%;padding-bottom:16px' />`,
                    domElement: '.e2',
                    button: [
                        {
                            text: '下一步',
                            action: 'next'
                        }
                    ], destroy: () => {
                        this.showStep3 = !this.showStep3
                    }
                }
            ],
            domData3: [
                {
                    title: '3.请联系机构添加教师信息即可登录',
                    text: `<img src="https://www.gavinbook.cn:8899/storage/img/20231124/c69969387a2d7cb88d0d797d9e44698f.jpeg" style='height:225px;width:100%;padding-bottom:16px' />`,
                    domElement: '.e3',
                    button: [
                        {
                            text: '上一步',
                            secondary: true,
                            action: 'back'
                        },
                        {
                            text: '注册完成',
                            action: 'complete'
                        }
                    ],
                    destroy: () => {
                        this.login = !this.login
                    }
                }
            ]
        }

    },
    methods: {
        handleSubmit() {
            const key = 'abcdefghijklmnop'; // 密钥
            CryptoJS.AES.encrypt(this.loginData.passWord, key).toString();
            // this.loginData.passWord = CryptoJS.AES.encrypt(this.loginData.passWord, key).toString();
            this.$refs.ruleFormRef.validate((valid) => {
                if (valid) {
                    axios.post('https://www.gavinbook.cn:8899/User/login',
                        this.loginData).then(res => {
                            // 处理响应数据
                            if (res.data.code == 0) {
                                sessionStorage.setItem('user', JSON.stringify(res.data.data))
                                localStorage.setItem('token', res.data.data.token)
                                Modal.message({ message: '登录成功！', duration: 1000, status: 'success' })
                                setTimeout(() => {
                                    this.$router.push({
                                        name: 'home',
                                    })
                                }, 1000);
                            } else {
                                Modal.message({ message: res.data.message, status: 'warning' })
                            }
                        });
                } else {
                    Modal.message({ message: '请正确输入手机号和密码！！', status: 'warning' })
                    return false
                }
            })
        },
        reg() {
            this.login = !this.login
            if (!this.login) {
                this.stepStart()
            }
        },
        stepStart() {
            this.showStep = !this.showStep
        },
        getBanner() {
            var that = this;
            axios.get('https://www.gavinbook.cn:8899/Img/getBanner').then(res => {
                that.imgList = res.data.data;
            });
        },
        icp(){
            window.open("http://beian.miit.gov.cn")
        }
    },
    mounted() {
        var screenWidth = window.innerHeight;
        this.bannerHeight = screenWidth * 0.4;
        this.calendarHeight = screenWidth * 0.55;
        if (screenWidth >= 670) {
            this.screenType = 1
        } else {
            this.screenType = 0
        }

        // 获取是否是超时或者是未登录
        var returnKey = localStorage.getItem('returnKey')
        localStorage.removeItem('returnKey')
        if (returnKey) {
            setTimeout(() => {
                Modal.message({ message: returnKey, status: 'warning' })
            }, 500);
        }

        // 登录这个页面就删除所有session
        sessionStorage.removeItem('user');
        localStorage.removeItem('tabs');
        localStorage.removeItem('token');

        this.getBanner();
    }
}
</script>
  
<style scoped>
.box {
    display: flex;
    max-width: 1920px;
    margin: 0 auto;
}

.box .left {
    width: 70%;
    max-height: 100%;
}

.box .right {
    text-align: center;
}

.tiny-calendar .tiny-calendar__input>input {
    height: 28px !important;
}

.tiny-calendar__tabs {
    height: 28px;
}

.shepherd-content {
}

.box .left {
    width: 70%;
    max-height: 100%;
}

.box .right {
    text-align: center;
}

.tiny-calendar .tiny-calendar__input>input {
    height: 28px !important;
}

.tiny-calendar__tabs {
    height: 28px;
}

.shepherd-content {
    width: 350px;
}

.carousel-item-demo:nth-child(2n) {
    background-color: #99a9bf;
}

.carousel-item-demo:nth-child(2n + 1) {
    background-color: #d3dce6;
}

.tiny-calendar {
    margin: 10px 0 0 0;
}

.reg {
    margin-top: 20px;
}

.ipcbox {
    margin-top:50px;
    width:100%;
    height: 50px;
    line-height: 50px;
    text-align: center;
    background-color: #282b33;
    color: #fff;
}
</style>
  