<template>
    <div>
        <tiny-grid ref="grid" :fetch-data="fetchData" prefetch seq-serial :pager="pagerConfig" :loading="loading">
            <tiny-grid-column title="头像" width="60">
                <template #default="data">
                    <img :src="data.row.img" width="35" height="35">
                </template>
            </tiny-grid-column>
            <tiny-grid-column field="code" title="账号" width="100"></tiny-grid-column>
            <tiny-grid-column field="nickName" title="昵称"></tiny-grid-column>
            <tiny-grid-column field="realName" title="真实姓名" width="110"></tiny-grid-column>
            <tiny-grid-column field="phoneNum" title="联系方式"></tiny-grid-column>
            <tiny-grid-column field="birthday" title="出生日期" width="130"></tiny-grid-column>
            <tiny-grid-column field="address" title="家庭地址" show-overflow></tiny-grid-column>
            <tiny-grid-column title="证件" width="60">
                <template #default="data">
                    <a @click="clickHandler(data.row, 'IDcardList')">查看</a>
                </template>
            </tiny-grid-column>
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
    </div>
</template>

<script lang="jsx">
import axios from 'axios'
import { IconEdit, IconSearch, IconDel, IconPlus} from '@opentiny/vue-icon'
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
        IconDel: IconDel(),
    },
    data() {
        return {
            loading: true,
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
                        <div class="iframeBox"><iframe src="teacherEdit" height="400" style="width: 100%;" frameborder="no" border="0" marginwidth="0" marginheight="0" allowtransparency="yes"></iframe></div>
                    ),
                    title: '您正在' + (type == 'search' ? '查看-' : '编辑-') + (row.realName ? row.realName : '') + '-教师信息',
                    resize: true,
                    width: 500,
                    height: 500,
                    showFooter: false,
                })
                var load = Loading.service({
                    lock: true,
                    text: '正在获取信息中，请稍等...',
                    target: '.iframeBox', // 可传DOM节点对应ID名或类名字符串，也可以传入DOM对象，例如：domObj，let domObj = document.getElementById('boxeight')
                    background: 'rgba(0, 0, 0, 0)'
                })
                setTimeout(() => {
                    load.close()
                }, 2000);
            } else if (type == 'del') {
                Modal.confirm('您确定要移除' + (row.realName ? row.realName : '') + '吗？').then((res) => {
                    // 确定删除学生
                    if (res == 'confirm') {
                        axios.post('https://www.gavinbook.cn:8899/User/delTeacher', { id: row.id }).then(res => {
                            Modal.alert({ message: res.data.message })
                            that.reLoad()
                        })
                    }
                })
            }else{
                Modal.alert({
                    message: (
                        <div class="iframeBox"><iframe src="IDcardList" height="400" style="width: 100%;" frameborder="no" border="0" marginwidth="0" marginheight="0" allowtransparency="yes"></iframe></div>
                    ),
                    title: '您正在查看-' + (row.realName ? row.realName : '') + '-证件',
                    resize: true,
                    width: 600,
                    height: 500,
                    showFooter: false,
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
            await that.$axios.get('https://www.gavinbook.cn:8899/User/getTeacher').then((res) => {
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