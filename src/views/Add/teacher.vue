<template>
    <div class="demo-form">
        <tiny-form :disabled="false" label-position="right" ref="createDataRef" label-width="100px">
            <tiny-form-item label="小程序账号">
                <tiny-input v-model="postData.code" type="text" maxlength="15" placeholder="账号" @blur="findCode"> </tiny-input>
                <p style="color: red;">{{ titps }}</p>
            </tiny-form-item>
            <tiny-form-item label="真实姓名">
                <tiny-input v-model="postData.realName" type="text" maxlength="15" placeholder="请输入真实姓名"> </tiny-input>
            </tiny-form-item>
            <tiny-form-item label="联系手机">
                <tiny-input v-model="postData.phoneNum" type="number" maxlength="11" placeholder="请输入联系手机"> </tiny-input>
            </tiny-form-item>
            <tiny-form-item label="教师性别">
                <tiny-radio v-model="postData.sex" label="1" > 男 </tiny-radio>
                <tiny-radio v-model="postData.sex" label="2" text="女" ></tiny-radio>
            </tiny-form-item>
            <tiny-form-item label="出生日期">
                <tiny-date-picker v-model="postData.birthday" format="yyyy 年 MM 月 dd 日" value-format="yyyy-MM-dd"></tiny-date-picker>
            </tiny-form-item>
            <tiny-form-item label="身份证号">
                <tiny-input v-model="postData.idCard" type="text" maxlength="19" placeholder="请输入身份证号" > </tiny-input>
            </tiny-form-item>
            <tiny-form-item label="家庭住址">
                <tiny-input v-model="postData.address" type="textarea" maxlength="150" placeholder="请输入家庭住址"> </tiny-input>
            </tiny-form-item>
            <tiny-form-item>
                <tiny-button type="primary" @click="submitClick"> 提交 </tiny-button>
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
            titps:'*此项必填，查询方式:小程序的个人信息。',
            look:true,
            postData:{
                code: '',
                realName:'',
                sex: '1',
                birthday: '',
                phoneNum: '',
                address: '',
                idCard: ''
            }
        }
    },
    methods: {
        findCode(){
            if(this.postData.code){
                axios.post('https://www.gavinbook.cn:8899/User/fundCode', {code:this.postData.code}).then(res => {
                    this.titps = res.data.message
                })
                console.log(this.postData.code)
            }
        },
        submitClick() {
            axios.post('https://www.gavinbook.cn:8899/User/addTeacher', this.postData).then(res => {
                Modal.alert({ message: res.data.message })
            })
        },
    },
    mounted() {
        
    }
}
</script>
  
<style scoped>
.demo-form {
    width: 380px;
}
</style>
  