<template>
    
    <tiny-tabs v-model="activeName">
      <tiny-tab-item name="first">
        <template #title>
          <div>
            <icon-replies style="fill: var(--ti-radio-bordered-checked-border-color); vertical-align: middle; margin: 0px 5px 0px 5px;" class="tiny-svg-size"></icon-replies>
            <span>我要举报</span>
          </div>
        </template>
        <div>
            <div class="demo-form">
        <tiny-form :disabled="false" label-position="right" ref="createDataRef" label-width="80px">
            <tiny-form-item label="匿名举报">
                <tiny-radio v-model="createData.uid" label='1'> 是 </tiny-radio>
                <tiny-radio v-model="createData.uid" label='2' text="否"></tiny-radio>
            </tiny-form-item>
            <tiny-form-item label="举报类型" prop="region">
                <tiny-select v-model="createData.typeId" placeholder="请选择举报类型">
                    <tiny-option v-for="(item,index) in reportType" :key="index+'reportType'" :label="item.title" :value="item.id">{{ item.title }}</tiny-option>
                    <!-- <tiny-option label="校外培训机构" value="1"></tiny-option>
                    <tiny-option label="贪污人员" value="2"></tiny-option>
                    <tiny-option label="学校规章制度举报" value="3"></tiny-option> -->
                </tiny-select>
            </tiny-form-item>
            <tiny-form-item label="举报对象">
                <tiny-tooltip effect="light" content="举报地址或者举报对象姓名" placement="right">
                    <tiny-input v-model="createData.address" placeholder="举报地址或者举报对象姓名"></tiny-input>
                </tiny-tooltip>
            </tiny-form-item>
            <tiny-form-item label="举报内容">
                <tiny-input v-model="createData.content" type="textarea" maxlength="400"> </tiny-input>
            </tiny-form-item>
            <tiny-form-item>
                <tiny-button type="primary" @click="submitClick"> 提交 </tiny-button>
            </tiny-form-item>
        </tiny-form>
    </div>
        </div>
      </tiny-tab-item>
      <tiny-tab-item name="second">
        <template #title>
          <div>
            <icon-replies style="fill: red; vertical-align: middle; margin: 0px 5px 0px 5px;" class="tiny-svg-size"></icon-replies>
            <span>举报内容</span>
          </div>
        </template>
        <div class="reportBox">
            <div class="reportList" v-for="(item,index) in reportList" :key="index+'reportList'">
                <ul>
                    <li>举报人 : {{ item.name ? item.name : '匿名举报' }}</li>
                    <li>举报类型 : {{ item.title }}</li>
                </ul>
                <div class="reportConnent">
                    <p>举报对象 ： {{ item.address }}</p>
                    <p>举报内容 ： {{ item.content }}</p>
                </div>
            </div>
        </div>
      </tiny-tab-item>
    </tiny-tabs>
</template>

<script lang="jsx">
import { Form, FormItem, Radio, Tooltip, Input, Button, Modal,Tabs, TabItem } from '@opentiny/vue'
import { IconReplies } from '@opentiny/vue-icon'

export default {
    components: {
        TinyForm: Form,
        TinyFormItem: FormItem,
        TinyRadio: Radio,
        TinyTooltip: Tooltip,
        TinyInput: Input,
        TinyButton: Button,
        TinyTabs: Tabs,
        TinyTabItem: TabItem,
        IconReplies: IconReplies()
    },
    data() {
        return {
            createData: {
                uid: '1',
                content: '',
                address: '',
                typeId: ''
            },
            reportType:[],
            activeName: 'first',
            reportList:[]
        }
    },
    methods: {
        submitClick() {
            this.$axios.post('https://www.gavinbook.cn:8899/Report/addReportList', this.createData).then((res) => {
                Modal.alert(res.data.message)
                res.data.code == 0 ? console.log('成功') : console.log('失败')
            })
        },
        getReportType(){
            this.$axios.get('https://www.gavinbook.cn:8899/Report/getReportType').then((res) => {
              this.reportType = res.data.data
            })
        }
    },
    mounted(){
        console.log(1)
        this.getReportType()
    },
    computed: {
        //该计算属性返回要监视的对象属性值
        createDataa() {
            console.log(this.createData.uid)
            return this.createData.uid;
        }
    },
    watch: {
        //开始监听返回该对象属性值计算属性
        createDataa: function (newVal, oldVal) {
            // newVal
            // oldVal
            if (this.createData.uid == '2') {
                Modal.alert('登录功能尚未开通,目前只支持匿名提交')
                this.createData.uid = '1'
            }
            console.log(newVal, oldVal);
        },
        activeName(e){
            if(e == 'second'){
                this.$axios.get('https://www.gavinbook.cn:8899/Report/getReportList').then((res) => {
                  this.reportList = res.data.data
                  console.log(res.data.data)
                })
            }
        }
    }

}
</script>

<style scoped>
.reportList ul {
    display: flex;
    justify-content: space-between;
    font-size: var(--ti-form-item-label-font-size);
    color: var(--ti-form-item-label-text-color);
}
.reportList .reportConnent{
    text-align: left;
}
.reportList{
    margin-bottom: 30px;
    border:1px solid var(--ti-tabs-more-hover-text-color);
    border-radius: 15px;
    padding:15px 25px 0px 25px;
}
.tiny-tabs__nav{
    margin: 0 auto;
    float: unset !important;
}
</style>

  