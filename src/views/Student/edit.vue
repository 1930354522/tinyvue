<template>
    <div class="demo-form">
        <tiny-form :disabled="false" label-position="right" ref="createDataRef" label-width="100px">
            <tiny-form-item label="学生账号">
                <tiny-input v-model="postData.code" type="text" maxlength="15" placeholder="学生账号" disabled> </tiny-input>
            </tiny-form-item>
            <tiny-form-item label="学生姓名">
                <tiny-input v-model="postData.sName" type="text" maxlength="15" placeholder="请输入学生姓名" :disabled="look"> </tiny-input>
            </tiny-form-item>
            <tiny-form-item label="家长姓名">
                <tiny-input v-model="postData.pName" type="text" maxlength="15" placeholder="请输入家长姓名" :disabled="look"> </tiny-input>
            </tiny-form-item>
            <tiny-form-item label="学生性别">
                <tiny-radio v-model="postData.sSex" label="1" :disabled="look"> 男 </tiny-radio>
                <tiny-radio v-model="postData.sSex" label="2" text="女" :disabled="look"></tiny-radio>
            </tiny-form-item>
            <tiny-form-item label="出生日期">
                <tiny-date-picker v-model="sBirthday" :disabled="look" format="yyyy 年 MM 月 dd 日" value-format="yyyy-MM-dd"></tiny-date-picker>
            </tiny-form-item>
            <tiny-form-item label="家庭住址">
                <tiny-input v-model="postData.address" type="textarea" maxlength="150" placeholder="请输入家庭住址" :disabled="look"> </tiny-input>
            </tiny-form-item>
            <tiny-form-item>
                <tiny-button type="primary" @click="submitClick" v-show="!look"> 提交 </tiny-button>
            </tiny-form-item>
        </tiny-form>
    </div>
</template>
<script lang="jsx">
import axios from 'axios'
import { Form, FormItem, Numeric, Radio, DatePicker, DropTimes, Tooltip, Input, Button, Modal } from '@opentiny/vue'

export default {
    components: {
        TinyForm: Form,
        TinyFormItem: FormItem,
        TinyNumeric: Numeric,
        TinyRadio: Radio,
        TinyDatePicker: DatePicker,
        TinyDropTimes: DropTimes,
        TinyTooltip: Tooltip,
        TinyInput: Input,
        TinyButton: Button
    },
    data() {
        return {
            look:true,
            sBirthday:'2010-10-01',
            postData:{
                id:0,
                code: '',
                sName: '',
                sSex: '1',
                sBirthday: '',
                pName: '',
                pPhone: '',
                address: ''
            }
        }
    },
    methods: {
        submitClick() {
            this.postData.sBirthday = this.sBirthday
            axios.post('https://www.gavinbook.cn:8899/User/addStudent', this.postData).then(res => {
                Modal.alert({ message: res.data.message })
            })
        },
        getStudentInfo() {
            if(this.postData.id){
                var that = this;
                axios.get('https://www.gavinbook.cn:8899/User/getStudentWEB?id='+this.postData.id).then(res => {
                    if (res.data.code == 0) {
                        that.postData = res.data.data
                        that.sBirthday = res.data.data.sBirthday
                    } else {
                        Modal.alert({ message: res.data.message })
                        this.getStudentInfo()
                    }
                })
            }else{
                Modal.alert({ message: '无法获取学生信息，请刷新页面' })
            }
        }
    },
    mounted() {
        this.postData.id = window.localStorage.getItem('id');
        this.look = window.localStorage.getItem('type') == 'edit' ? false : true;
        window.localStorage.removeItem('id');
        window.localStorage.removeItem('type');
        this.getStudentInfo()
    }
}
</script>
  
<style scoped>
.demo-form {
    width: 380px;
}
</style>
  