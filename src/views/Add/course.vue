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
                        <tiny-numeric v-model="postData.classMin" placeholder="一次课/分钟"></tiny-numeric>
                        <tiny-numeric v-model="postData.num" placeholder="总课时数"></tiny-numeric>
                    </div>
                </tiny-form-item>
                <tiny-form-item label="最多人数">
                    <tiny-numeric v-model="postData.classAllNum" placeholder="班级最大人数（必填）"></tiny-numeric>
                </tiny-form-item>
                <tiny-form-item label="开课日期">
                    <tiny-date-picker v-model="postData.startDate" format="yyyy 年 MM 月 dd 日" value-format="yyyy-MM-dd"
                        placeholder="开始上课的日期（必填）"></tiny-date-picker>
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
        <div>
            <div>
                <label style="display: flex; margin: 0 0 5px 0;"><span>*选择学生加入课程</span></label>
                <tiny-transfer v-model="selectStudent" :data="studentList" :to-left-disable="false" filterable
                    :to-right-disable="false" :titles="['所有学生', '课程学生']"></tiny-transfer>
            </div>
        </div>
    </div>


    <!-- 每周的课时表 -->
    <div>
        <tiny-button type="primary" @click="submitClick"> 提交 </tiny-button>
        <tiny-grid :data="tableData">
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


    <!-- 每日的课程时间 -->
    <tiny-dialog-box v-model:visible="selectTime" :title="selectWeek + '--上课时间计划'" width="30%">
        <div style="display: flex; justify-content: space-around;">
            <tiny-time-picker v-model="time1" :editable=false placeholder="上课时间（必填）"></tiny-time-picker>
            <tiny-input ref="textMemory" v-model="address1" name="textMemory" placeholder="教室地点（必填）"
            @change="addMemory"></tiny-input>
            <tiny-button type="primary" @click="timeBtn('addTime')"> 添加时间段 </tiny-button>
        </div>
        <div>
            <tiny-grid :data="timeList">
                <tiny-grid-column field="startTime" title="上课时间"></tiny-grid-column>
                <tiny-grid-column field="endTime" title="下课时间"></tiny-grid-column>
                <tiny-grid-column field="address" title="教室地点"></tiny-grid-column>
                <tiny-grid-column title="操作">
                    <template #default="data">
                        <div class="demo-custom-column">
                            <icon-del class="tiny-svg-size" @click="clickTimeHandler(data.row, 'del')"></icon-del>
                        </div>
                    </template>
                </tiny-grid-column>
            </tiny-grid>
        </div>
      <template #footer>
            <tiny-button type="primary" @click="timeBtn('submit')">暂定{{ selectWeek }}上课时间</tiny-button>
            <tiny-button type="danger" @click="timeBtn('del')">删除{{ selectWeek }}上课时间</tiny-button>
            <tiny-button type="info" @click="timeBtn('close')">关闭窗口</tiny-button>
      </template>
    </tiny-dialog-box>

</template>
<script lang="jsx">
import axios from 'axios'
import { toTime, timeToTimestamp, isDuringDate } from '@/utils'
import { IconEdit, IconSearch, IconDel, IconPlus } from '@opentiny/vue-icon'
import { Form, FormItem, Numeric, Radio, DatePicker, Select, Option, DropTimes, Input, Button, Modal, Transfer, Grid, GridColumn, Tooltip, DialogBox} from '@opentiny/vue'

const week = ['日', '一', '二', '三', '四', '五', '六'];
export default {
    components: {
        TinyForm: Form,
        TinyFormItem: FormItem,
        TinyNumeric: Numeric,
        TinyRadio: Radio,
        TinyDatePicker: DatePicker,
        TinyDropTimes: DropTimes,
        TinyTooltip: Tooltip,
        TinyDialogBox: DialogBox,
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
            time: false, // 用于控制是否有课程提交
            selectWeek: '',
            studentList: [],
            selectStudent: [],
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
                isOn: '1',
                intro: '',
                classTime: null,
                img: '',
            },
            selectRow: null,
            time1: null,
            address1: '',
            timeList: []
        }
    },
    methods: {
        // 提交
        submitClick() {
            // 将对象转json
            var res = true, title = '';
            if (this.tableData.length <= 0) {
                res = false;
                title = '课程时间不能为空'
            } else if (this.postData.courseName == '') {
                res = false;
                title = '课程名称不能为空'
            } else if (this.postData.tid == '') {
                res = false;
                title = '请选择教师'
            } else if (this.postData.classMin == '') {
                res = false;
                title = '请填写每节课的上课时间'
            } else if (this.postData.num == '') {
                res = false;
                title = '请填写总课时数'
            } else if (this.postData.startDate == '') {
                res = false;
                title = '请填写开课时间'
            } else if (this.postData.nowPrice == '') {
                res = false;
                title = '请填写目前价格'
            }

            if (!res) {
                Modal.alert({ message: title, title: '错误提示', status: 'error' })
            } else {
                this.postData.classTime = JSON.stringify(this.tableData)
                this.postData.student = JSON.stringify(this.selectStudent)
                console.log('postData=>', this.postData)
                axios.post('https://www.gavinbook.cn:8899/Course/addCourse', this.postData).then(res => {
                    Modal.alert({ message: res.data.message })
                })
            }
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
            })
            await axios.get('https://www.gavinbook.cn:8899/Course/getCompanyTeacher').then(res => {
                var array = []
                if (res.data.data) {
                    res.data.data.forEach(element => {
                        array.push({ id: element.id, name: element.tName })
                    });
                }
                that.teacherList = array
            })
        },
        // 点击修改每周的按钮
        clickHandler(row, type) {
            if (type == 'edit') {
                if (this.postData.classMin <= 0) {
                    Modal.alert({ message: '课程时间填写错误，请先核对课程时间', title: '错误提示', status: 'error' })
                } else {
                    console.log(row.id)
                    this.timeList = []
                    if (row.startTime.length > 0) {
                        for (let i = 0; i < row.startTime.length; i++) {
                            this.timeList.push({
                                startTime: row.startTime[i],
                                endTime: row.endTime[i],
                                address: row.address[i],
                                week: row.week,
                            })
                        }
                    }
                    this.selectWeek = row.week
                    this.selectRow = row.id
                    if (this.selectTime == true) {
                        this.selectTime = false
                    } else {
                        this.selectTime = true
                    }
                    // if (this.selectTime == true) {
                    //     this.selectTime = false
                    // }else{
                    //     this.selectTime = true
                    // }
                }
            } else {
                this.tableData.forEach(element => {
                    if (element.id == row.id) {
                        element.startTime = []
                        element.endTime = []
                        element.address = []
                    }
                });
            }
        },
        // 星期几小窗口的按钮
        clickTimeHandler(row, type) {
            console.log(row)
            console.log(type)
            if (type == 'del') {
                this.timeList.forEach((element, idx) => {
                    if (row.startTime == element.startTime && row.endTime == element.endTime && row.address == element.address) {
                        this.timeList.splice(idx, 1)
                    }
                });
            }
        },
        // 小窗口的三颗按钮 确定 删除 关闭
        timeBtn(type) {
            if (type == 'submit') { // 修改当日信息
                // 大表格修改
                this.tableData.forEach(element => {
                    if (element.id == this.selectRow) {
                        var startTime = [], endTime = [], address = []
                        // 小表格的数据取出
                        if (this.timeList.length > 0) {
                            this.time = true
                            this.timeList.forEach(e => {
                                startTime.push(e.startTime)
                                endTime.push(e.endTime)
                                address.push(e.address)
                            });
                        }
                        element.startTime = startTime
                        element.endTime = endTime
                        element.address = address
                    }
                });
                if (this.selectTime == true) {
                    this.selectTime = false
                } else {
                    this.selectTime = true
                }
            } else if (type == 'del') { // 删除当日所有内容
                this.timeList = []
                if (this.selectTime == true) {
                    this.selectTime = false
                } else {
                    this.selectTime = true
                }
            } else if (type == 'addTime') { // 添加时间段
                // 判断新时间是否重合
                var push = ((this.time1 != '' && this.address1 != '') ? true : false)
                if (push) {
                    if (this.timeList.length > 0) {
                        var newTime = toTime(null, 1, 1, 1, 0, 0, 0) + ' ' + (toTime(this.time1, 0, 0, 0, 1, 1, 1));
                        var newTime1 = toTime(null, 1, 1, 1, 0, 0, 0) + ' ' + (toTime(((timeToTimestamp(this.time1)) + (this.postData.classMin * 60000)), 0, 0, 0, 1, 1, 1));
                        this.timeList.forEach(element => {
                            var startTime = toTime(toTime(null, 1, 1, 1, 0, 0, 0) + ' ' + element.startTime);
                            var endTime = toTime(toTime(null, 1, 1, 1, 0, 0, 0) + ' ' + element.endTime);
                            console.log('newTime:', newTime)
                            console.log('startTime:', startTime)
                            console.log('endTime:', endTime)
                            if (isDuringDate(newTime, startTime, endTime)) {
                                push = false
                            }
                            if (isDuringDate(newTime1, startTime, endTime)) {
                                push = false
                            }
                            if ((toTime(this.time1, 0, 0, 0, 1, 1, 1)) == element.startTime) {
                                push = false
                            }
                        });
                    }
                    if (push) {
                        this.timeList.push({ startTime: (toTime(this.time1, 0, 0, 0, 1, 1, 1)), endTime: (toTime(((timeToTimestamp(this.time1)) + (this.postData.classMin * 60000)), 0, 0, 0, 1, 1, 1)), address: this.address1 })
                    } else {
                        Modal.alert({ message: '时间段重叠', title: '错误提示', status: 'error' })
                    }
                } else {
                    Modal.alert({ message: '请填写时间和教室地址', title: '错误提示', status: 'error' })
                }
            } else {
                if (this.selectTime == true) {
                    this.selectTime = false
                } else {
                    this.selectTime = true
                }
            }
        },
        addMemory(val) {
            this.$refs.textMemory.addMemory(val)
        }
    },
    mounted() {
        this.getCompanyStudent()
        for (var i = 0; i < 7; i++) {
            this.tableData.push({ id: i, week: ('星期' + week[i]), startTime: [], endTime: [], address: [] })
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