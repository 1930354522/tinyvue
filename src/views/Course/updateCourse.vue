<template>
    <!-- 输入框表单 -->
    <div style="display: flex;">
        <div class="demo-form" style="margin-right: 50px;">
            <tiny-form :disabled="false" label-position="right" ref="createDataRef" label-width="100px">
                <tiny-form-item label="课程名称">
                    <tiny-input v-model="postData.courseName" type="text" maxlength="15" placeholder="课程名称（必填）">
                    </tiny-input>
                </tiny-form-item>
                <tiny-form-item label="教师姓名">
                    <tiny-select v-model="postData.tid" placeholder="请选择课程教师（必填）" filterable no-match-text="找不到教师姓名">
                        <tiny-option v-for="item in teacherList" :key="item.id" :label="item.name" :value="item.id">
                        </tiny-option>
                    </tiny-select>
                </tiny-form-item>
                <tiny-form-item label="课程时间">
                    <div style="display: flex; justify-content: flex-start;">
                        <tiny-numeric v-model="postData.classMin" placeholder="一次课/分钟" disabled></tiny-numeric>
                        <tiny-numeric v-model="postData.num" placeholder="总课时数" disabled></tiny-numeric>
                    </div>
                </tiny-form-item>
                <tiny-form-item label="最多人数">
                    <tiny-numeric v-model="postData.classAllNum" placeholder="班级最大人数（必填）"></tiny-numeric>
                </tiny-form-item>
                <tiny-form-item label="开课日期">
                    <tiny-date-picker v-model="postData.startDate" format="yyyy 年 MM 月 dd 日" value-format="yyyy-MM-dd"
                        placeholder="开始上课的日期（必填）" disabled></tiny-date-picker>
                </tiny-form-item>
                <tiny-form-item label="课程价格">
                    <div style="display: flex; justify-content: flex-start;">
                        <tiny-input v-model="postData.nowPrice" placeholder="现价（必填）"></tiny-input>
                        <tiny-input v-model="postData.oldPrice" placeholder="原价（选填）"></tiny-input>
                    </div>
                </tiny-form-item>
                <tiny-form-item label="中途加入">
                    <tiny-radio v-model="postData.isOn" label="1"> 是 </tiny-radio>
                    <tiny-radio v-model="postData.isOn" label="0" text="否"></tiny-radio>
                </tiny-form-item>
                <tiny-form-item label="课程简介">
                    <tiny-input v-model="postData.intro" type="textarea" maxlength="150" placeholder="方便用户了解当前课程（选填）">
                    </tiny-input>
                </tiny-form-item>
            </tiny-form>
        </div>
        <!-- 图片列表 -->
        <div>
            
        </div>
    </div>


    <!-- 每周的课时表 -->
    <div>
        <tiny-button type="primary" @click="submitClick"> 提交 </tiny-button>
        <tiny-grid :data="tableData" ref="tree">
            <tiny-grid-column field="week" title="上课日期" width="100"></tiny-grid-column>
            <tiny-grid-column field="time" title="上课时间">
                <template #default="data">
                    <p>上课时间：{{ data.row.startTime }} </p>
                    <p>下课时间：{{ data.row.endTime }} </p>
                </template>
            </tiny-grid-column>
            <tiny-grid-column field="area" title="上课地点">
                <template #default="data">
                    {{ data.row.address }}
                </template>
            </tiny-grid-column>
            <tiny-grid-column title="操作" width="100">
                <template #default="data">
                    <div class="demo-custom-column">
                        <icon-edit class="tiny-svg-size" @click="clickHandler(data.row, 'edit')"></icon-edit>
                        <icon-del class="tiny-svg-size" @click="clickHandler(data.row, 'del')"></icon-del>
                    </div>
                </template>
            </tiny-grid-column>
        </tiny-grid>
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
            selectTime: false,
            time:false, // 用于控制是否有课程提交
            selectWeek: '',
            tableData: [],
            teacherList: [],
            postData: {
                courseName: '',
                tid: '',
                classMin: '',
                num: '',
                classAllNum: '',
                startDate: '',
                nowPrice: '',
                oldPrice: '',
                isOn:'1',
                intro: '',
                classTime: null,
                img:'',
            },
            selectRow: null,
            time1: null,
            address1: '',
        }
    },
    methods: {
        // 提交
        submitClick() {
            // 将对象转json
            var res = true,title = '';
            if(this.tableData.length <= 0)
            {
                res = false;
                title = '课程时间不能为空'
            }else if(this.postData.courseName == ''){
                res = false;
                title = '课程名称不能为空'
            }else if(this.postData.tid == ''){
                res = false;
                title = '请选择教师'
            }else if(this.postData.classMin == ''){
                res = false;
                title = '请填写每节课的上课时间'
            }else if(this.postData.num == ''){
                res = false;
                title = '请填写总课时数'
            }else if(this.postData.startDate == ''){
                res = false;
                title = '请填写开课时间'
            }else if(this.postData.nowPrice == ''){
                res = false;
                title = '请填写目前价格'
            }

            if(!res){
                Modal.alert({ message: title, title: '错误提示', status: 'error' })
            }else{
                axios.post('https://www.gavinbook.cn:8899/Course/editCourse?course=course', this.postData).then(res => {
                    Modal.alert({ message: res.data.message })
                })
            }
        },
        // 获取公司的所有学生
        async getCompanyStudent() {
            let tree = this.$refs.tree
            var that = this;
            await axios.get('https://www.gavinbook.cn:8899/Course/getCompanyTeacher').then(res => {
                var array = []
                if (res.data.data) {
                    res.data.data.forEach(element => {
                        array.push({ id: element.id, name: element.tName })
                    });
                }
                that.teacherList = array
            })
            tree.refreshData()
        },
        addMemory(val) {
            this.$refs.textMemory.addMemory(val)
        }
    },
    mounted() {
        this.id = window.localStorage.getItem('id')
        window.localStorage.removeItem('id')
        if (this.id) {
            axios.post('https://www.gavinbook.cn:8899/Course/webGetCourseDetail', { id: this.id }).then(res => {
                this.postData = res.data.data.course
                this.tableData = JSON.parse(this.postData.classTime)
                console.log(this.tableData)
                // for (var i = 0; i < 7; i++) {
                //     this.tableData.push({ id: i, week: ('星期' + week[i]), startTime: [], endTime:[], address: [] })
                // }
                this.getCompanyStudent()
            })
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
  