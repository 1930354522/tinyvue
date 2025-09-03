<template>
    <div class="demo-form" style="margin-top: 50px;">
        <tiny-form :disabled="false" label-position="right" ref="createDataRef" label-width="100px">
            <tiny-form-item label="APP账号">
                <tiny-input v-model="code" type="text" maxlength="15" placeholder="请输入家长小程序账号"> </tiny-input>
            </tiny-form-item>
            <tiny-form-item label="学生姓名">
                <tiny-input v-model="sName" type="text" maxlength="15" placeholder="请输入学生姓名"> </tiny-input>
            </tiny-form-item>
            <tiny-form-item label="家长姓名">
                <tiny-input v-model="pName" type="text" maxlength="15" placeholder="请输入家长姓名"> </tiny-input>
            </tiny-form-item>
            <tiny-form-item label="学生性别">
                <tiny-radio v-model="sSex" label="1"> 男 </tiny-radio>
                <tiny-radio v-model="sSex" label="2" text="女"></tiny-radio>
            </tiny-form-item>
            <tiny-form-item label="出生日期">
                <tiny-date-picker v-model="sBirthday"></tiny-date-picker>
            </tiny-form-item>
            <tiny-form-item label="家庭住址">
                <tiny-input v-model="address" type="textarea" maxlength="15" placeholder="请输入家庭住址"> </tiny-input>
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
            code: '',
            sName: '',
            sSex: '',
            sBirthday: '2010-10-01',
            pName: '',
            pPhone: '',
            address: ''
        }
    },
    methods: {
        submitClick() {
            var data = {
                code: this.code,
                sName: this.sName,
                sSex: this.sSex,
                sBirthday: this.sBirthday,
                pName: this.pName,
                pPhone: this.pPhone,
                address: this.address
            }
            console.log(data)
            axios.post('https://www.gavinbook.cn:8899/User/addStudent', data).then(res => {
                Modal.alert({ message: res.data.message})
            })
        },
    }
}
</script>
  
<style scoped>
.demo-form {
    width: 380px;
}
</style>
  