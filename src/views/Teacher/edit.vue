<template>
    <div class="demo-form">
        <tiny-form :disabled="false" label-position="right" ref="createDataRef" label-width="100px">
            <tiny-form-item label="小程序账号">
                <tiny-input v-model="postData.code" type="text" maxlength="15" placeholder="账号" disabled> </tiny-input>
            </tiny-form-item>
            <tiny-form-item label="真实姓名">
                <tiny-input v-model="postData.realName" type="text" maxlength="15" placeholder="请输入真实姓名" :disabled="look"> </tiny-input>
            </tiny-form-item>
            <tiny-form-item label="学生性别">
                <tiny-radio v-model="postData.sex" label="1" :disabled="look"> 男 </tiny-radio>
                <tiny-radio v-model="postData.sex" label="2" text="女" :disabled="look"></tiny-radio>
            </tiny-form-item>
            <tiny-form-item label="出生日期">
                <tiny-date-picker v-model="postData.birthday" :disabled="look" format="yyyy 年 MM 月 dd 日" value-format="yyyy-MM-dd"></tiny-date-picker>
            </tiny-form-item>
            <tiny-form-item label="身份证号">
                <tiny-input v-model="postData.idCard" type="text" maxlength="19" placeholder="请输入身份证号" :disabled="look"> </tiny-input>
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
            postData:{
                id:0,
                code: '',
                realName:'',
                sex: '1',
                birthday: '',
                pName: '',
                pPhone: '',
                address: '',
                idCard: ''
            }
        }
    },
    methods: {
        submitClick() {
            axios.post('https://www.gavinbook.cn:8899/User/addTeacher', this.postData).then(res => {
                Modal.alert({ message: res.data.message })
            })
        },
        getTeacherInfo() {
            if(this.postData.id){
                var that = this;
                axios.get('https://www.gavinbook.cn:8899/User/getTeacher?id='+this.postData.id,).then(res => {
                    if (res.data.code == 0) {
                        that.postData = res.data.data
                    } else {
                        Modal.alert({ message: res.data.message })
                        this.getTeacherInfo()
                    }
                })
            }else{
                Modal.alert({ message: '无法获取教师信息，请刷新页面' })
            }
        }
    },
    mounted() {
        this.postData.id = window.localStorage.getItem('id');
        this.look = window.localStorage.getItem('type') == 'edit' ? false : true;
        window.localStorage.removeItem('id');
        window.localStorage.removeItem('type');
        this.getTeacherInfo()
    }
}
</script>
  
<style scoped>
.demo-form {
    width: 380px;
}
</style>
  