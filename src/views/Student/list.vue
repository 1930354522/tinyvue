<template>
    <div>
        <tiny-grid ref="grid" :fetch-data="fetchData" prefetch seq-serial :pager="pagerConfig" :loading="loading">
            <template #toolbar>
                <tiny-button type="primary" @click="add = !add" style="margin: 10px 0; display: flex;"> 新增</tiny-button>
            </template>
            <tiny-grid-column type="index" title="序号" width="60"></tiny-grid-column>
            <tiny-grid-column field="sName" title="学生姓名"></tiny-grid-column>
            <tiny-grid-column field="sSex" title="学生性别"></tiny-grid-column>
            <tiny-grid-column field="pName" title="家长姓名"></tiny-grid-column>
            <tiny-grid-column field="pPhone" title="联系方式"></tiny-grid-column>
            <tiny-grid-column field="sBirthday" title="出生日期"></tiny-grid-column>
            <tiny-grid-column field="address" title="家庭地址" show-overflow></tiny-grid-column>
            <tiny-grid-column title="操作" width="100">
                <template #default="data">
                    <div class="demo-custom-column">
                        <icon-search class="tiny-svg-size" @click="clickHandler(data.row, 'search')"></icon-search>
                        <icon-edit class="tiny-svg-size" @click="clickHandler(data.row, 'edit')"></icon-edit>
                        <icon-del class="tiny-svg-size" @click="clickHandler(data.row, 'del')"></icon-del>
                    </div>
                </template>
            </tiny-grid-column>
        </tiny-grid>

        <!-- 通过code添加学生 -->
        <tiny-modal v-model="add" :lock-scroll="false" show-footer width="400" title="通过学号添加学生">
            <template #default>
                <tiny-input v-model="code" placeholder="请输入学号"></tiny-input>
            </template>
            <template #footer>
                <tiny-button @click="addBtn('null')">无学号请点此处</tiny-button>
                <tiny-button @click="addBtn('add')" type="primary">通过学号添加</tiny-button>
            </template>
        </tiny-modal>
    </div>
</template>
  
<script lang="jsx">
import axios from 'axios'
import { IconEdit, IconSearch, IconDel, IconPlus } from '@opentiny/vue-icon'
import { Grid, GridColumn, Dropdown, DropdownMenu, DropdownItem, Modal, Loading } from '@opentiny/vue'

export default {
    components: {
        TinyGrid: Grid,
        TinyGridColumn: GridColumn,
        TinyDropdown: Dropdown,
        TinyDropdownMenu: DropdownMenu,
        TinyDropdownItem: DropdownItem,
        IconPlus: IconPlus(),
        IconEdit: IconEdit(),
        IconSearch: IconSearch(),
        IconDel: IconDel()
    },
    data() {
        return {
            loading: true,
            code: '',
            add: false,
            pagerConfig: {
                attrs: {
                    currentPage: 1,
                    pageSize: 5,
                    pageSizes: [5, 10],
                    total: 0,
                    align: 'right', // 可选值：['left', 'center', 'right']
                    layout: 'total, prev, pager, next, jumper, sizes'
                }
            },
            fetchData: {
                api: this.getData
            },
            tableData: []
        }
    },
    methods: {
        clickHandler(row, type) {
            var that = this
            if (type == 'search' || type == 'edit') {
                window.localStorage.setItem('id', row.id);
                window.localStorage.setItem('type', type);

                Modal.alert({
                    message: (
                        <div class="iframeBox"><iframe src="studentEdit" height="400" style="width: 100%;" frameborder="no" border="0" marginwidth="0" marginheight="0" allowtransparency="yes"></iframe></div>
                    ),
                    title: '您正在' + (type == 'search' ? '查看-' : '编辑-') + row.sName + '-学生信息',
                    resize: true,
                    width: 500,
                    height: 500,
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
            } else if (type == 'del') {
                Modal.confirm('您确定要移除' + row.sName + '吗？').then((res) => {
                    // 确定删除学生
                    if (res == 'confirm') {
                        axios.post('https://www.gavinbook.cn:8899/User/delStudentWEB', { id: row.id }).then(res => {
                            Modal.alert({ message: res.data.message })
                            that.reLoad()
                        })
                    }
                })
            }
        },
        itemClick({ itemData }) {
            if (itemData.name === 'selectCurPage') {
                this.$refs.grid.setAllSelection(true)
            }

            if (itemData.name === 'clearCurPage') {
                this.$refs.grid.setAllSelection(false)
            }
        },
        async getData({ page }) {
            this.loading = true
            var that = this;
            await that.$axios.get('https://www.gavinbook.cn:8899/User/getStudentWEB').then((res) => {
                this.tableData = res.data.data
                this.loading = false
            })
            const { currentPage, pageSize } = page
            const offset = (currentPage - 1) * pageSize
            return Promise.resolve({
                result: this.tableData.slice(offset, offset + pageSize),
                page: { total: this.tableData.length }
            })
        },
        reLoad() {
            this.$refs.grid.handleFetch('reload')
        },
        addBtn(type) {
            var that = this
            if (type == 'add') {
                console.log(this.code)
                axios.post('https://www.gavinbook.cn:8899/User/addCodeStudent', { code: this.code }).then(res => {
                    Modal.alert({ message: res.data.message })
                    that.reLoad()
                })
            } else {
                this.$route.push('/addStudent')
            }
            this.addBtn = !this.addBtn
        }
    }
}
</script>

<style scoped>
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