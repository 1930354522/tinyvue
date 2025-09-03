<template>
    <!-- 输入框表单 -->
    <div>
        <label style="display: flex; margin: 0 0 5px 0;"><span>*修改课程学生</span></label>
        <tiny-transfer v-model="selectStudent" :data="studentList" :to-left-disable="false" filterable
            :to-right-disable="false" :titles="['所有学生', '课程学生']"></tiny-transfer>
    </div>
    <div>
        <tiny-button type="primary" @click="submitClick"> 提交修改 </tiny-button>
    </div>
</template>
<script lang="jsx">
import axios from 'axios'
import { IconEdit, IconSearch, IconDel, IconPlus } from '@opentiny/vue-icon'
import { Form, FormItem, Numeric, Radio, DatePicker, Select, Option, DropTimes, Input, Button, Modal, Transfer, Grid, GridColumn, Tooltip } from '@opentiny/vue'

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
        TinyButton: Button,
        Transfer: Transfer,
        TinyGrid: Grid,
        TinyGridColumn: GridColumn,
        IconPlus: IconPlus(),
        IconEdit: IconEdit(),
        IconSearch: IconSearch(),
        IconDel: IconDel(),
        TinySelect: Select,
        TinyOption: Option,
    },
    data() {
        return {
            id: 0,
            studentList: [],
            selectStudent: [],
        }
    },
    methods: {
        // 提交
        submitClick() {
            axios.post('https://www.gavinbook.cn:8899/Course/upDateCourseStudent', {id:this.id,student:this.selectStudent}).then(res => {
                Modal.alert({ message: res.data.message })
            })
        },
        // 获取公司的所有学生
        async getCompanyStudent() {
            var that = this;
            await axios.get('https://www.gavinbook.cn:8899/Course/getCompanyStudent').then(res => {
                var array = []
                if (res.data.data) {
                    res.data.data.forEach(element => {
                        array.push({ key: element.id, label: element.sName })
                    });
                }
                that.studentList = array
                this.getCourse();
            })
        },
        async getCourse() {
            await axios.post('https://www.gavinbook.cn:8899/Course/getCourse', { id: this.id }).then(res => {
                if(res.data.data.student.length > 0){
                    res.data.data.student.forEach(element => {
                        this.selectStudent.push(element.id)
                    });
                }
            })
        },
    },
    mounted() {
        this.id = window.localStorage.getItem('id')
        window.localStorage.removeItem('id')
        if (this.id) {
            this.getCompanyStudent()
        } else {
            Modal.alert({ message: '没有获取到课程信息，请重新进入' })
        }
    }
}
</script>
  
<style scoped>
.demo-form {
    width: 380px;
}

.demo-custom-column {
    font-size: 0;
}

.demo-custom-column svg {
    font-size: 16px;
    fill: var(--ti-common-color-line-active);
}

.demo-custom-column svg:hover {
    fill: #40a9ff;
    cursor: pointer;
}

.demo-custom-column svg:not(:last-child) {
    margin-right: 8px;
}
</style>
  