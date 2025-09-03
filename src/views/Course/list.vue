<template>
    <div>
        <div class="tableFlex">
            <tiny-input v-model="search" placeholder="公司名称 | 法人名称 | 联系人" style="margin-right: 5px;width: 20%;"
                :suffix-icon="IconSearch"></tiny-input>
            <tiny-button type="info" :icon="IconSearch" @click="searchBtn"> 搜索 </tiny-button>
        </div>
        <div class="table-con">
            <tiny-grid :data="tableData" :tree-config="{ children: 'children', renderIcon }">
                <tiny-grid-column title="课程名称 / 课室" tree-node>
                    <template #default="data">
                        <span :style="'color:' + data.row.id ? data.row.off == '1' ? 'red' : 'green' : ''">
                            {{ data.row.id ? data.row.courseName : data.row.address }}
                            {{ data.row.id ? data.row.off == '1' ? '(停课)' : '(开课)' : '' }}
                        </span>
                    </template>
                </tiny-grid-column>
                <tiny-grid-column title="开课日期 / 星期" width="160">
                    <template #default="data">
                        {{ data.row.id ? data.row.startDate : (data.row.week + ' - ' +
                            (data.row.teacher.tAName ? data.row.teacher.tAName : data.row.teacher.tName) + '老师') }}
                    </template>
                </tiny-grid-column>
                <tiny-grid-column title="价格-课时 / 上课时间" width="220">
                    <template #default="data">
                        <span v-if="data.row.id">
                            ￥{{ data.row.nowPrice }} - {{ data.row.num }}课时
                        </span>
                        <span v-else>
                            上课：{{ data.row.startTime }}<br>下课：{{ data.row.endTime }}
                        </span>
                    </template>
                </tiny-grid-column>
                <tiny-grid-column title="学生数-招生数 / 课程状态" width="260">
                    <template #default="data">
                        {{ data.row.id ? ((data.row.classMin + 'Min - 总招:' + data.row.classAllNum + '人') +
                            (data.row.isOn ==
                                '1' ?
                                ((data.row.classAllNum - data.row.childNum > 0) ? ('现' + data.row.childNum + '人（可加入）') :
                                    '现' + data.row.childNum + '人（已满员不可加入）') : ('现' + data.row.childNum + '人（不可中途加入）'))) :
                            (data.row.on == '1' ? '正常上课 (请假：' + data.row.leaveNum + '人/总数：' +
                                data.row.childNum + '人)' : '暂停本次课程') }}
                    </template>
                </tiny-grid-column>
                <tiny-grid-column title="加入课程"  width="110">
                    <template #default="data">
                        <a @click="clickHandler(data.row, 'QrCode')">查看二维码</a>
                    </template>
                </tiny-grid-column>
                <tiny-grid-column title="操作" width="100">
                    <template #default="data">
                        <div class="demo-custom-column">
                            <icon-user v-if="data.row.id" class="tiny-svg-size"
                                @click="clickHandler(data.row, 'search')"></icon-user>
                            <icon-search v-else class="tiny-svg-size"
                                @click="clickHandler(data.row, 'search')"></icon-search>
                            <icon-edit class="tiny-svg-size" @click="clickHandler(data.row, 'edit')"></icon-edit>
                            <icon-del class="tiny-svg-size" @click="clickHandler(data.row, 'del')"></icon-del>
                        </div>
                    </template>
                </tiny-grid-column>
            </tiny-grid>
        </div>
    </div>
    <tiny-dialog-box v-model:visible="QrCodeData.QrCodeBox" title="消息" width="30%">
        <img :src="QrCodeData.img" style="width: 50%;" />
        <div>{{ QrCodeData.text }}</div>
        <template #footer>
            <tiny-button type="primary"
                @click="QrCodeData.QrCodeBox = false, QrCodeData.loading = true, QrCodeData.img = '', QrCodeData.text = ''"
                round>确 定</tiny-button>
            <div v-show="QrCodeData.loading">二维码正在生成中...</div>
        </template>
    </tiny-dialog-box>
</template>


<script lang="jsx">
import axios from 'axios'
import { Grid, GridColumn, Modal, Loading } from '@opentiny/vue'
import { IconEdit, IconSearch, IconDel, IconPlus, iconRightO, iconDeltaDownO, IconUser } from '@opentiny/vue-icon'

export default {
    components: {
        TinyGrid: Grid,
        TinyGridColumn: GridColumn,
        IconPlus: IconPlus(),
        IconEdit: IconEdit(),
        IconSearch: IconSearch(),
        IconDel: IconDel(),
        IconUser: IconUser()
    },
    mounted() {
        this.getTableData()
    },
    methods: {
        renderIcon(h, { active }) {
            const IconRightO = iconRightO()
            const IconDeltaDownO = iconDeltaDownO()
            return active ? <IconDeltaDownO /> : <IconRightO />
        },
        searchBtn() {
            this.getTableData()
        },
        getTableData() {
            axios.get('https://www.gavinbook.cn:8899/Course/getCourseList?search=' + this.search).then((res) => {
                console.log(this.search)
                this.tableData = res.data.data
                this.search = ''
            })
        },
        // 跳转页面
        companyAdd() {
            this.$router.push('/companyAdd')
        },
        // 点击按钮
        clickHandler(row, type) {
            console.log(row)
            if (type == 'search') {
                if (row.id) {
                    if (row.classAllNum - row.childNum > 0 && row.isOn == '1') {
                        window.localStorage.setItem('id', row.id)
                        this.ifarme('courseStudent', '添加' + row.courseName + '课程学生', 500, 0.2)
                    } else {
                        Modal.alert({ message: '课程开课后无法加入或已满员' })
                    }
                } else {
                    window.localStorage.setItem('id', row.courseDetailId)
                    this.ifarme('leave', '查看' + row.startTime + '班级学生', 500, 0.2)
                }
            } else if (type == 'edit') {
                if (row.id) {
                    window.localStorage.setItem('id', row.id)
                    this.ifarme('updateCourse', '修改' + row.courseName + '课程信息')
                } else {
                    window.localStorage.setItem('id', row.courseDetailId)
                    this.ifarme('updateCourse', '修改' + row.startTime + '班级信息')
                }
            } else if (type == 'del') {
                Modal.confirm('您确定要暂停' + (row.id ? row.courseName : row.startTime) + '这个课程吗？').then((res) => {
                    if (res == 'confirm') {
                        var type = row.id ? 'course' : 'courseDetail';
                        axios.post('https://www.gavinbook.cn:8899/Course/stopCourse?type=' + type, { id: (row.id ? row.id : row.courseDetailId) }).then((res) => {
                            Modal.alert({ message: res.data.message })
                            this.getTableData();
                        })
                    }
                })
            } else if (type == 'QrCode') {
                this.QrCodeData.QrCodeBox = true;
                // axios.post('https://www.gavinbook.cn:8899/Img/courseQrCode?id=' + row.id ).then((res) => {
                // console.log(res)
                this.QrCodeData.loading = false;
                this.QrCodeData.img = 'https://api.2dcode.biz/v1/create-qr-code?data=' + row.id;
                this.QrCodeData.text = '请用微信小程序扫描课堂二维码';
                // })
            }
        },
        ifarme(src, title, w = 1000, h = 0.7) {
            // 高宽分别为屏幕的70%
            let height = document.body.clientHeight * w;
            let width = document.body.clientWidth * h;
            Modal.alert({
                message: (
                    <div class="iframeBox"><iframe src={src} height={height} style="width: 100%;" frameborder="no" border="0" marginwidth="0" marginheight="0" allowtransparency="yes"></iframe></div>
                ),
                title: title,
                resize: true,
                width: width + 100,
                height: height + 100,
                showFooter: false,
            })

            var load = Loading.service({
                lock: true,
                text: '正在获取学生信息中，请稍等...',
                target: '.iframeBox', // 可传DOM节点对应ID名或类名字符串，也可以传入DOM对象，例如：domObj，let domObj = document.getElementById('boxeight')
                background: 'rgba(0, 0, 0, 0)'
            })

            setTimeout(() => {
                load.close()
            }, 2000);
        }
    },
    data() {
        return {
            Loading: false,
            search: '',
            QrCodeData: {
                QrCodeBox: false,
                loading: true,
                img: '',
                text: '',
            },
            toolbarButtons: [
                {
                    code: 'insert',
                    name: '新增'
                },
            ],
            expandConfigData: {
                expandAll: false, // 默认展开所有行
                trigger: 'row', // 触发方式 default（点击按钮触发）,cell（点击单元格触发）,row（点击行触发）
                expandRowKeys: [], // 默认展开指定行（需要有 row-id）
                accordion: true // 对于同一级的节点，每次只能展开一个
            },
            tableData: [
                {
                    id: '1',
                    pid: '0',
                    name: 'GFD科技YX公司',
                    area: '华东区',
                    employees: '800',
                    introduction: '公司技术和研发实力雄厚，是国家863项目的参与者，并被政府认定为“高新技术企业”。',
                    children: [
                        {
                            id: '15',
                            pid: '1',
                            name: 'GFD科技股份有限子公司',
                            area: '华东区',
                            employees: '700',
                            introduction: '公司技术和研发实力雄厚，是国家863项目的参与者，并被政府认定为“高新技术企业”。'
                        },
                    ]
                },
            ]
        }
    }
}
</script>

<style scoped>
.tableFlex {
    display: flex;
    justify-content: flex-start;
}

.width30 {
    width: 30%;
}

.width70 {
    width: 70%;
}

.table-con .demo-custom-column {
    font-size: 0;
}

.table-con .demo-custom-column svg {
    font-size: 16px;
    fill: var(--ti-common-color-line-active);
}

.table-con .demo-custom-column svg:hover {
    fill: #40a9ff;
    cursor: pointer;
}

.table-con .demo-custom-column svg:not(:last-child) {
    margin-right: 8px;
}
</style>