import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'
import TinyVue from '@opentiny/vue'
import axios from 'axios'


axios.interceptors.request.use(config => {

    // config.headers.token = '123' // 模拟未登录
    config.headers.token = window.localStorage.getItem("token") ? window.localStorage.getItem("token") : null // 为请求头添加x-access-token字段为服务端返回的token
    return config
})
axios.interceptors.response.use(res => {
    //获取状态码
    const status = res.data.code;
    if (status == 403) {
        const message = res.data.message;
        localStorage.setItem('returnKey', message)
        router.push({
            name: 'reg',
        })
    }
    console.log('status=->', res.data.code)
    return res
}, error => {
    if (error.response) {
        // error.response包含了服务器响应的详细信息
        const statusCode = error.response.status;
        const errorMessage = error.response.data.message;

        // 根据不同的错误代码，显示不同的错误消息
        switch (statusCode) {
            case 500:
                alert(`服务器错误，请稍后重试。`);
                break;
            default:
                alert(`未知错误: ${errorMessage}`);
        }
    } else {
        // 其他错误（例如网络问题）
        alert('网络错误，请检查你的连接。');
    }
    return Promise.reject(new Error(error));
});

const app = createApp(App);

app.config.globalProperties.$axios = axios;
app.use(store).use(router).use(TinyVue).mount('#app')
