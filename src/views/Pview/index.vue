<template>
    <div class="demo-container" v-if="screenType">
        <tiny-container pattern="legend">
            <template #header>
                <tiny-layout class="demo-center">
                    <div class="preview">
                        <h1>
                            {{ company.companyName ? company.companyName : 'Gavin开发者工具' }}
                        </h1>
                        <div class="useImg">
                            <tiny-user-contact :data="userInfo" style="color:var(--tv-base-color-common-1)">
                            </tiny-user-contact>
                        </div>
                    </div>
                </tiny-layout>
            </template>
            <template #aside>
                <tiny-layout class="demo-center" style="width: 200px;">
                    <div class="leftMau" style="width: 200px;">
                        <tiny-tree-menu style="width: 200px;" :data="treeData" @node-click="handleNodeClick"></tiny-tree-menu>
                    </div>
                </tiny-layout>
            </template>
            <tiny-layout class="demo-center">
                <tiny-tabs v-model="activeName" :with-add="true" @add="add" @close="close" @click="click"
                    :with-close="true" tab-style="card">
                    <tiny-tab-item :key="item.id" v-for="item in Tabs" :title="item.title" :name="item.name">
                        <div class="contentHeight">
                            <router-view />
                        </div>
                    </tiny-tab-item>
                </tiny-tabs>
            </tiny-layout>
            <template #footer>
                <tiny-layout class="demo-footer"><div @click="icp()">粤ICP备2023135368号 | Made
                    is Gavin</div></tiny-layout>
            </template>
        </tiny-container>
    </div>
    <div v-else>
        <tiny-container :pattern="pattern">
            <template #header>
                <tiny-layout>
                    <div class="preview">
                        <tiny-nav-menu :data="menuData" overflow="fixed">
                            <template #logo>
                                <icon-total class="icon-logo">{{ company.companyName ? company.companyName :
                                    'Gavin开发者工具'
                                    }}</icon-total>
                            </template>
                        </tiny-nav-menu>
                    </div>
                </tiny-layout>
            </template>
            <div>
                <router-view />
            </div>

            <div class="footer" style="margin-top: 100px;" @click="icp()">粤ICP备2022064009号-1 | Made is Gavin</div>
            <template #footer>
                <tiny-layout class="footer">
                    <ul class="footerNav">
                        <li @click="openView('home')">首页</li>
                        <li @click="openView('home')">课程</li>
                        <li @click="openView('home')">操作</li>
                        <li @click="openView('myintro')">我的</li>
                    </ul>
                </tiny-layout>
            </template>
        </tiny-container>
    </div>
    <tiny-col></tiny-col>
    <tiny-row></tiny-row>
</template>



<script>
import axios from 'axios'
import { TreeMenu, Layout, Row, Modal, Col, Tabs, TabItem, TinyContainer, TinyLayout } from '@opentiny/vue'
export default {
    components: {
        TinyTreeMenu: TreeMenu,
        TinyLayout: Layout,
        TinyRow: Row,
        TinyCol: Col,
        TinyTabs: Tabs,
        TinyTabItem: TabItem,
        tinyContainer: TinyContainer,
        tinyLayout: TinyLayout,
    },
    data() {
        return {
            company: [],
            pattern:'legend',
            screenType: 1, //1:电脑 0:手机
            userInfo: {
                imgUrl: '',
                userName: '',
                values: []
            },
            menuData: [   // 手机端的导航栏
                {
                    title: '首页',
                    url: '/home'
                },
                {
                    title: '关于我们',
                    url: '/about'
                },
                {
                    title: '举报平台',
                    url: '/report'
                },
                {
                    title: '个人简介',
                    url: '/myintro'
                },
                {
                    title: '添加图片',
                    url: '/addImg'
                },
                {
                    title: '添加学生',
                    url: '/addStudent'
                },
                {
                    title: '添加教师',
                    url: '/addTeacher'
                },
                {
                    title: '学生列表',
                    url: '/studentList'
                },
                {
                    title: '学生列表',
                    url: '/teacherList'
                },
                {
                    title: '推送消息',
                    url: '/sentMsg'
                },
                {
                    title: '退出登录',
                    url: '/reg'
                },
            ],
            treeData: [ //若需要跳转，id请设置1000以内，否则反之 电脑端导航栏
                {
                    id: 100,
                    label: '我的首页',
                    name: 'home'
                },
                {
                    id: 1001,
                    label: '图片面板',
                    children: [
                        {
                            id: 10001,
                            label: '二级组件',
                            children: [
                                { id: 201, label: '关于我们', name: 'about' },
                                { id: 202, label: '完整引入' }
                            ]
                        },
                        { id: 203, label: '添加图片', name: 'addImg' },
                    ]
                },
                {
                    id: 1002,
                    label: '学生管理',
                    children: [
                        { id: 204, label: '学生列表', name: 'studentList' },
                        { id: 205, label: '添加学生', name: 'addStudent' },
                    ]
                },
                {
                    id: 1003,
                    label: '教师管理',
                    children: [
                        { id: 206, label: '教师列表', name: 'teacherList' },
                        { id: 207, label: '添加教师', name: 'addTeacher' },
                    ]
                },
                {
                    id: 1004,
                    label: '课程管理',
                    children: [
                        { id: 208, label: '课程列表', name: 'courseList' },
                        { id: 209, label: '添加课程', name: 'addCourse' },
                    ]
                },
                {
                    id: 1005,
                    label: '消息模板',
                    children: [
                        { id: 210, label: '添加模板', name: 'addTemplateList' },
                        { id: 211, label: '模板列表', name: 'templateList' },
                        { id: 212, label: '推送消息', name: 'sentMsg' },
                        { id: 213, label: '消息列表', name: 'msgList' },
                    ]
                },
                // {
                //     id: 102,
                //     label: '个人简介',
                //     name: 'myintro'
                // },
                {
                    id: 103,
                    label: '修改信息',
                    name: 'editInfo'
                },
                {
                    id: 101,
                    label: '退出登录',
                    name: 'reg'
                },
            ],
            Tabs: [],
            activeName: 'home',
        }
    },
    methods: {
        handleNodeClick(data) {
            if (data.id < 1000) {
                var inArr = false;
                this.Tabs.forEach(element => {
                    if (element.id == data.id) {
                        inArr = true
                    }
                });
                if (inArr) {
                    Modal.message({ message: `页面-${data.label}已被打开了`, status: 'warning' })
                    this.openView(data.name)
                } else {
                    this.add(data.label, data.id, data.name)
                }
            }
        },

        // 添加窗口
        add(title, id, name) {
            this.Tabs.push({
                title: title,
                id: id,
                name: name,
            })
            this.openView(name)
            localStorage.setItem('tabs', JSON.stringify(this.Tabs))
        },

        // 关闭窗口
        close(name) {
            try {
                this.Tabs = this.Tabs.filter((tab) => {
                    return tab.name !== name
                })
                this.openView(this.Tabs[(this.Tabs.length - 1)].name)
                localStorage.setItem('tabs', JSON.stringify(this.Tabs))
            } catch (e) {
                console.log(e)
            }
        },
        click(tabs) {
            var name = tabs.name
            this.openView(name)
        },
        handleSkip({ url }) {
            Modal.message({
                message: 'prevent 事件，当前URL：' + url,
                status: 'info'
            })
            return false
        },
        openView(name) {
            this.$router.push({
                name: name,
            })
            this.activeName = name
        },
        // 验证登录
        checkToken() {
            axios.get('https://www.gavinbook.cn:8899/User/checkLogin')
        },

        // 跳转备案窗口
        icp() {
            window.open("http://beian.miit.gov.cn")
        }
    },
    async mounted() {
        await axios.get('https://www.gavinbook.cn:8899/Company/getUserCompany').then(res => {
            this.company = res.data.data ? res.data.data : [];
        });


        var user = JSON.parse(sessionStorage.getItem('user'));
        // 返回登录页
        if (!user) {
            this.$router.push({
                name: 'reg',
            })
        } else {
            this.userInfo.imgUrl = user.img ? user.img : ''
            this.userInfo.userName = user.realName ? user.realName : ''
            this.userInfo.values = [
                {
                    text: '公司名称', value: (this.company.companyName ? this.company.companyName : ''),
                }, {
                    text: '手机号码', value: (user.phoneNum ? user.phoneNum : ''),
                }, {
                    text: '我的地址', value: (this.company.companyAddress ? this.company.companyAddress : ''),
                }
            ]
        }
        // console.log('user=>',JSON.parse(sessionStorage.getItem('user')))

        var screenWidth = window.screen.width;
        if (screenWidth >= 670) {
            this.screenType = 1
            if (localStorage.getItem('tabs')) {
                var tab = JSON.parse(localStorage.getItem('tabs'))
                tab.forEach(element => {
                    this.Tabs.push({ id: element.id, title: element.title, name: element.name })
                    this.openView(element.name)
                });
            } else {
                this.Tabs.push(
                    {
                        id: 100,
                        title: '首页',
                        name: 'home',
                    })
            }
        } else {
            this.screenType = 0
        }
        this.checkToken();
        setInterval(() => {
            this.checkToken();
        }, 100000);
    },
    created() {
        // if (this.$router.path !== '/home') {
        //     this.$router.replace("home")
        // }else{}
    }
}
</script>

<style>

.preview {
    height: 100%;
    width: 100%;
    background-color: var(--tv-base-color-brand);
    display: flex;
    justify-content: space-between;
}

.preview .useImg{
    margin-top: 15px;
    margin-right: 10px;
    color: var(--tv-base-color-common-1);
}


.preview h1 {
    font-size: 24px;
    margin: 0 20px;
    color: var(--tv-base-color-common-1);
    line-height: 60px;
    height: 60px;
}

.demo-center{
    color: var(--tv-base-color-common-1);
    height: 100%;
    width: 100%;
}
.contentHeight{
    padding: 10px;
    padding-top: 0;
    padding-bottom: 0;
}
.demo-footer{
    text-align: center;
    height: 60px;
    line-height: 60px;
    color: var(--tv-base-color-brand);
    border-top: 1px solid var(--tv-color-border-divider, #f0f0f0);
}
.tiny-tree-menu{
  height: calc(100vh - 60px);
}
</style>