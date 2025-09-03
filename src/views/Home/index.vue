<template>
    <div class="content">
        <tiny-layout>
            <tiny-row>
                <tiny-col :span="screenRow">
                    <div class="col">
                        <tiny-pie :data="chartData1" :settings="chartSettings1"></tiny-pie>
                    </div>
                </tiny-col>
                <tiny-col :span="screenRow">
                    <div class="col">
                        <tiny-line :data="chartData" :settings="chartSettings" :extend="extend"></tiny-line>
                    </div>
                </tiny-col>
            </tiny-row>
            <tiny-row>
            </tiny-row>
        </tiny-layout>
    </div>
</template>

<script lang="jsx">
import { ChartLine, ChartPie } from '@opentiny/vue'

export default {
    components: {
        TinyLine: ChartLine,
        TinyPie: ChartPie,
    },
    data() {
        return {
            screenRow:12,
            chartData: {
                columns: ['日期', '访问用户', '下单用户', '下单率'],
                rows: [
                    { 日期: '2018-01-01', 访问用户: 1393, 下单用户: 1093, 下单率: 0.32 },
                    { 日期: '2018-01-02', 访问用户: 3530, 下单用户: 3230, 下单率: 0.26 },
                    { 日期: '2018-01-03', 访问用户: 2923, 下单用户: 2623, 下单率: 0.76 },
                    { 日期: '2018-01-05', 访问用户: 1723, 下单用户: 1423, 下单率: 0.49 },
                    { 日期: '2018-01-10', 访问用户: 3792, 下单用户: 3492, 下单率: 0.323 },
                    { 日期: '2018-01-20', 访问用户: 4593, 下单用户: 4293, 下单率: 0.78 }
                ]
            },
            chartData1: {
                columns: ['日期', '访问用户', '下单用户', '下单率'],
                rows: [
                    { 日期: '2018-01-01', 访问用户: 1393, 下单用户: 1093, 下单率: 0.32 },
                    { 日期: '2018-01-02', 访问用户: 3530, 下单用户: 3230, 下单率: 0.26 },
                    { 日期: '2018-01-03', 访问用户: 2923, 下单用户: 2623, 下单率: 0.76 },
                    { 日期: '2018-01-05', 访问用户: 1723, 下单用户: 1423, 下单率: 0.49 },
                    { 日期: '2018-01-10', 访问用户: 3792, 下单用户: 3492, 下单率: 0.323 },
                    { 日期: '2018-01-20', 访问用户: 4593, 下单用户: 4293, 下单率: 0.78 }
                ]
            },
            // 设置横轴为连续的时间轴
            chartSettings: {
                xAxisType: 'time'
            },
            chartSettings1: {
                xAxisType: 'time'
            },
            extend: {}
        }
    },
    beforeCreate(){
      var screenWidth = window.screen.width;
      if (screenWidth >= 640) {
        this.screenRow = 6
      }else{
        this.screenRow = 12
      }
    }
}
</script>