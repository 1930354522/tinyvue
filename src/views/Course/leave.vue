<template>
    <tiny-transfer v-model="leaveList" :data="studentList" :titles="['所有学生列表', '请假学生列表']"></tiny-transfer>
    <tiny-button type="primary" native-type="submit" @click="submit()" style="margin-top: 10px;"> 确定修改请假名单列表 </tiny-button>
</template>
  
<script lang="jsx">
import axios from 'axios'
import { Transfer, Modal } from '@opentiny/vue'

export default {
    components: {
        TinyTransfer: Transfer
    },
    data() {
        return {
            id: 0,
            studentList: [],
            leaveList: [],
        }
    },
    methods: {
        getData() {
            axios.post('https://www.gavinbook.cn:8899/Course/findCourseStudet', { id: this.id }).then((res) => {
                this.studentList = [],this.leaveList = []
                console.log(res.data.student)
                if(res.data.student.length > 0){
                    res.data.student.forEach(element => {
                        this.studentList.push({
                            key: element.id,
                            label: element.sName,
                            disabled: false
                        })
                    });
                }
                if(res.data.leave.length > 0){
                    res.data.data.leave.forEach(element => {
                        this.leaveList.push(element.id)
                    });
                }
            })
        },
        submit(){
            var array = [];
            if(this.leaveList.length > 0){
                this.leaveList.forEach(element => {
                    array.push(element)
                });
            }
            axios.post('https://www.gavinbook.cn:8899/Course/addLeave', { 
                id : this.id,
                leaveArr : array,
                type:'cancel'
             }).then((res) => {
                Modal.alert({ message: res.data.message})
            })
        }
    },
    mounted() {
        this.id = window.localStorage.getItem('id')
        window.localStorage.removeItem('id')
        if (this.id) {
            this.getData();
        } else {
            Modal.alert({ message: '没有获取到课程信息，请重新进入' })
        }
    }
}
</script>
  