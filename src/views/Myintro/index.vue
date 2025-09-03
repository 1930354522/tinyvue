<template>
    <nav>
        <a href="#about">个人介绍</a>
        <a href="#certificates">证书展示</a>
        <a href="#portfolio">作品展示</a>
        <a @click="edit">修改信息</a>
    </nav>

    <div id="about" class="section">
        <div>
            <h1>个人介绍</h1>
            <img class="profile-pic" src="https://via.placeholder.com/150x200" alt="证件照">
            <div class="personal-info">
                <p>姓名: <span contenteditable="true" @focus="handleFocus" @blur="handleBlur" @input="handleInput" data-type="aasd" ref="editableP">
                    {{ realName }}
                </span>
                </p>
                <p>手机: 13078692878</p>
                <p>城市: 广东中山</p>
                <p>岗位: 编程教育 / 前后端开发</p>
            </div>
            <p style="text-align: left;">
                我是一个开朗、愿吃苦耐劳的人，喜欢与人交流和分享。我特别喜欢小孩子，和他们在一起能让我感到无比快乐。我热爱学习新知识，不断充实自己的生活和工作经验，希望能在不断探索中成长和进步。</p>

            <div class="work-experience">
                <h2>&nbsp;</h2>
                <div class="job">
                    <div class="flexBetween">
                        <div>
                            <h3>公司名称1</h3>
                            <p>工作时间: 2020年1月 - 2022年12月</p>
                            <p>工作内容: 这里描述在公司1的工作内容和职责。</p>
                        </div>
                        <img src="https://via.placeholder.com/100" alt="公司1图片">
                    </div>
                </div>
                <div class="job">
                    <div class="flexBetween">
                        <div>
                            <h3>公司名称2</h3>
                            <p>工作时间: 2018年6月 - 2019年12月</p>
                            <p>工作内容: 这里描述在公司2的工作内容和职责。</p>
                        </div>
                        <img src="https://via.placeholder.com/100" alt="公司2图片">
                    </div>
                </div>
                <div class="job">
                    <div class="flexBetween">
                        <div>
                            <h3>公司名称3</h3>
                            <p>工作时间: 2015年9月 - 2018年5月</p>
                            <p>工作内容: 这里描述在公司3的工作内容和职责。</p>
                        </div>
                        <img src="https://via.placeholder.com/100" alt="公司3图片">
                    </div>
                </div>
            </div>
        </div>
    </div>

    <div id="certificates" class="section">
        <div>
            <h1>证书展示</h1>
            <div class="flexBox">
                <div class="certificate">
                    <img src="https://via.placeholder.com/200" alt="证书1">
                    <div class="certificate-title">证书1标题</div>
                </div>
                <div class="certificate">
                    <img src="https://via.placeholder.com/200" alt="证书2">
                    <div class="certificate-title">证书2标题</div>
                </div>
                <div class="certificate">
                    <img src="https://via.placeholder.com/200" alt="证书3">
                    <div class="certificate-title">证书3标题</div>
                </div>
                <div class="certificate">
                    <img src="https://via.placeholder.com/200" alt="证书4">
                    <div class="certificate-title">证书4标题</div>
                </div>
            </div>
            <div class="flexBox">
                <div class="certificate">
                    <img src="https://via.placeholder.com/200" alt="证书5">
                    <div class="certificate-title">证书5标题</div>
                </div>
                <div class="certificate">
                    <img src="https://via.placeholder.com/200" alt="证书6">
                    <div class="certificate-title">证书6标题</div>
                </div>
                <div class="certificate">
                    <img src="https://via.placeholder.com/200" alt="证书7">
                    <div class="certificate-title">证书7标题</div>
                </div>
                <div class="certificate">
                    <img src="https://via.placeholder.com/200" alt="证书8">
                    <div class="certificate-title">证书8标题</div>
                </div>
            </div>
        </div>
    </div>

    <div id="portfolio" class="section">
        <div>
            <h1>作品展示</h1>
            <div class="project-description">
                <a href="https://example.com/portfolio1.html" target="_blank">查看作品1</a>
                <p>这是作品1的介绍，详细描述该作品的背景、功能和特点。</p>
                <div class="betwen">
                    <img src="https://via.placeholder.com/150" alt="作品1图片">
                    <img src="https://via.placeholder.com/150" alt="作品1图片">
                    <img src="https://via.placeholder.com/150" alt="作品1图片">
                    <img src="https://via.placeholder.com/150" alt="作品1图片">
                    <img src="https://via.placeholder.com/150" alt="作品1图片">
                </div>

            </div>
            <div class="project-description">
                <a href="https://example.com/portfolio1.html" target="_blank">查看作品2</a>
                <p>这是作品2的介绍，详细描述该作品的背景、功能和特点。</p>
                <div class="betwen">
                    <img src="https://via.placeholder.com/150" alt="作品2图片">
                    <img src="https://via.placeholder.com/150" alt="作品2图片">
                    <img src="https://via.placeholder.com/150" alt="作品2图片">
                    <img src="https://via.placeholder.com/150" alt="作品2图片">
                    <img src="https://via.placeholder.com/150" alt="作品2图片">
                </div>
            </div>
            <div class="project-description">
                <a href="https://example.com/portfolio1.html" target="_blank">查看作品3</a>
                <p>这是作品3的介绍，详细描述该作品的背景、功能和特点。</p>
                <div class="betwen">
                    <img src="https://via.placeholder.com/150" alt="作品3图片">
                    <img src="https://via.placeholder.com/150" alt="作品3图片">
                    <img src="https://via.placeholder.com/150" alt="作品3图片">
                    <img src="https://via.placeholder.com/150" alt="作品3图片">
                    <img src="https://via.placeholder.com/150" alt="作品3图片">
                </div>
            </div>
        </div>
    </div>
</template>
  
<script lang="jsx">
import axios from 'axios'
import { Carousel, CarouselItem } from '@opentiny/vue'
export default {
    components: {
        TinyCarousel: Carousel,
        TinyCarouselItem: CarouselItem,
    },
    data() {
        return {
            realName: '雷振荣'
        }

    },
    methods: {
        handleFocus(event) {
            console.log(event.target.dataset.type)
            console.log('获取焦点的内容:', event.target.innerText);
        },
        handleBlur(event) {
            console.log('失去焦点的内容:', event.target.innerText);
        },
        handleInput(event) {
            // 更新 text 内容
            this.text = event.target.innerText;
        }
    },
    mounted() {
        document.querySelectorAll('#portfolio img').forEach(img => {
            img.addEventListener('click', () => {
                const imgModal = document.createElement('div');
                imgModal.style.position = 'fixed';
                imgModal.style.top = '0';
                imgModal.style.left = '0';
                imgModal.style.width = '100%';
                imgModal.style.height = '100%';
                imgModal.style.backgroundColor = 'rgba(0, 0, 0, 0.8)';
                imgModal.style.display = 'flex';
                imgModal.style.alignItems = 'center';
                imgModal.style.justifyContent = 'center';
                imgModal.style.cursor = 'pointer';
                imgModal.innerHTML = `<img src="${img.src}" style="max-width: 90%; max-height: 90%;">`;
                imgModal.addEventListener('click', () => {
                    document.body.removeChild(imgModal);
                });
                document.body.appendChild(imgModal);
            });
        });
        axios.get('https://www.gavinbook.cn:8899/MyIntro/index', {

        }).then(res => {
            console.log(res)

        });
        axios.get('https://www.gavinbook.cn:8899/MyIntro/read').then(res => {
            console.log(res)

        });
    },
}
</script>
  
<style scoped>
span[contenteditable="true"] {
  border: 1px solid #ccc;
  padding: 5px;
  min-height: 20px;
}
body {
    font-family: Arial, sans-serif;
    margin: 0;
    padding: 0;
    overflow-x: hidden;
}

.section {
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    scroll-snap-align: start;
    padding: 40px 20px;
    box-sizing: border-box;
}

.section:nth-child(even) {
    background-color: #f0f0f0;
}

.betwen {
    display: flex;
    justify-content: space-between;
}

.section:nth-child(odd) {
    background-color: #ffffff;
}

#about {
    max-width: 800px;
    margin: 0 auto;
}

#about img.profile-pic {
    border-radius: 10px;
    width: 150px;
    height: 200px;
    float: left;
    margin-right: 20px;
}

.personal-info {
    text-align: left;
    margin-bottom: 20px;
}

.personal-info p {
    margin: 5px 0;
}

.work-experience {
    margin-top: 20px;
}

.job {
    display: flex;
    margin-bottom: 20px;
    align-items: center;
}

.job h3 {
    margin: 0 0 5px 0;
    font-size: 20px;
}

.job p {
    margin: 5px 0;
}

.job .flexBetween {
    width: 100%;
    display: flex;
    justify-content: space-between;
    text-align: left;
    margin: auto;
}

.job img {
    width: 100px;
    height: 100px;
    margin-left: 20px;
    border-radius: 5px;
}

#certificates {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    padding: 20px;
}

.certificate {
    margin: 10px;
    text-align: center;
    width: calc(25% - 20px);
    background: #ffffff;
    border-radius: 10px;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
    transition: transform 0.2s;
}

.certificate:hover {
    transform: translateY(-10px);
}

.certificate img {
    width: 100%;
    border-top-left-radius: 10px;
    border-top-right-radius: 10px;
}

.certificate-title {
    padding: 10px;
    font-size: 14px;
    font-weight: bold;
    color: #333;
}

#portfolio {
    text-align: center;
    padding: 20px;
}

#portfolio .project-description {
    margin: 0 auto 20px auto;
    text-align: left;
}

#portfolio .project-description img {
    width: 100%;
    max-width: 150px;
    height: auto;
    display: inline-block;
    margin: 0 10px 10px 0;
    transition: transform 0.2s;
    cursor: pointer;
}

#portfolio .project-description img:hover {
    transform: scale(1.1);
}

#portfolio a {
    display: inline-block;
    padding: 10px 20px;
    background-color: #0073e6;
    color: white;
    text-decoration: none;
    border-radius: 5px;
    transition: background-color 0.3s;
    vertical-align: middle;
}

#portfolio a:hover {
    background-color: #005bb5;
}

html {
    scroll-snap-type: y mandatory;
    scroll-behavior: smooth;
}

nav {
    position: fixed;
    top: 10px;
    left: 10px;
    z-index: 1000;
    background-color: #fff;
    border-radius: 5px;
    padding: 10px;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}

nav a {
    margin-right: 15px;
    text-decoration: none;
    color: #0073e6;
    transition: color 0.3s;
}

nav a:hover {
    color: #005bb5;
}

.flexBox {
    display: flex;
    justify-content: space-between;
}

@media (max-width: 768px) {
    nav a {
        display: block;
        margin-bottom: 10px;
    }

    .section {
        height: auto;
        padding-top: 60px;
        padding-bottom: 60px;
    }

    .certificate {
        width: calc(50% - 20px);
    }

    .certificate-title {
        font-size: 12px;
    }

    .job {
        flex-direction: column;
        align-items: flex-start;
    }

    .job .flexBetween {
        width: 100%;
        display: flex;
        justify-content: space-between;
        text-align: left;
        margin: auto;
    }

    .job img {
        margin: 10px 0 0 0;
    }
}

@media (max-width: 480px) {
    #about img.profile-pic {
        width: 100px;
        height: 150px;
        margin-bottom: 10px;
    }

    .certificate {
        width: calc(100% - 20px);
    }

    .certificate-title {
        font-size: 10px;
    }

    #portfolio a {
        margin-top: 10px;
        padding: 8px 16px;
    }

    .job {
        flex-direction: column;
        align-items: flex-start;
    }

    .job .flexBetween {
        width: 100%;
        display: flex;
        justify-content: space-between;
        text-align: left;
        margin: auto;
    }

    .job img {
        margin: 10px 0 0 0;
    }
}

@media print {
    body {
        margin: 0;
        padding: 0;
        font-size: 12pt;
        line-height: 1.5;
    }

    nav {
        display: none;
    }

    #about img.profile-pic {
        width: 100px;
        height: 150px;
        margin-bottom: 10px;
    }

    .certificate {
        width: 100px;
    }

    #portfolio a {
        display: none;
    }
}</style>
  