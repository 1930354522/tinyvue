// 时间戳：1637244864707
/* 时间戳转换为时间 */
export function toTime(timestamp, y = 1, m = 1, d = 1, h = 1, mm = 1, s = 1) {
    timestamp = timestamp ? timestamp : null;
    let date = new Date(timestamp);//时间戳为10位需*1000，时间戳为13位的话不需乘1000
    let Y1 = date.getFullYear();
    let M1 = '-' + (date.getMonth() + 1 < 10 ? '0' + (date.getMonth() + 1) : date.getMonth() + 1);
    let D1 = '-' + (date.getDate() < 10 ? '0' + date.getDate() : date.getDate());
    let h1 = ' ' + (date.getHours() < 10 ? '0' + date.getHours() : date.getHours());
    let m1 = ':' + (date.getMinutes() < 10 ? '0' + date.getMinutes() : date.getMinutes());
    let s1 = ':' + (date.getSeconds() < 10 ? '0' + date.getSeconds() : date.getSeconds());
    return (y ? Y1 : '') + (m ? M1 : '') + (d ? D1 : '') + (h ? h1 : '') + (mm ? m1 : '') + (s ? s1 : '');
}

// 北京时间：2021-11-18 22:14:24
/* 时间yyyy-MM-dd HH:mm:ss转为时间戳 */
export function timeToTimestamp(time) {
    let timestamp = Date.parse(new Date(time).toString());
    //timestamp = timestamp / 1000; //时间戳为13位需除1000，时间戳为13位的话不需除1000
    console.log(time + "的时间戳为：" + timestamp);
    return timestamp;
    //2021-11-18 22:14:24的时间戳为：1637244864707
}

export function isDuringDate(time, beginDateStr, endDateStr) {
    var timee = new Date(time);
    var beginDate = new Date(beginDateStr)
    var endDate = new Date(endDateStr)
    if (timee > beginDate && timee < endDate) {
        return true;
    }
    return false;
}


// 时间排序
export function compare(property, type = 'max') {
    return function (a, b) {
        var value1 = Date.parse(a[property]);
        var value2 = Date.parse(b[property]);
        return type == 'min' ? (value1 - value2) : (value2 - value1);
    }
}
