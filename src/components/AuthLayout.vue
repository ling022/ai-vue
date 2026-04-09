<template>
    <div class="auth-layout">
        <div class="left-section">
            <div class="content">
                <h2 class="title">心理AI助手</h2>
                <p class="text">每个深夜，每个焦虑时刻，我们都在这里，不必独立承受，让心与心的链接温暖您的每一天</p>
                <div class="robot">
                    <el-image style="width: 100px; height: 100px;" :src="iconURL"  alt="心理健康AI助手"/>
                </div>
            </div>
        </div>
        <div class="right-section">
            <router-view></router-view>
        </div>
        
    </div>
</template>
<script setup>
const iconURL=new URL('@/assets/images/2.jpg', import.meta.url).href
</script>
<style  lang="scss" scoped>
.auth-layout {
  display: flex;
    .left-section {
        display: flex;
    justify-content: center;
    align-items: center;
    flex: 1;
    background: linear-gradient(90deg, rgba(74, 156, 140) 0%, rgba(61, 138, 122) 100%) rgba(74, 156, 140, 0.95);
    height: 100vh;
    .content {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        .title {
            font-size: 40px;
            font-weight: bold;
            margin-bottom: 20px;
            color:#fff;
            }
            .text {
                font-size: 20px;
                text-align: center;
                margin-bottom: 20px;
                width:460px;
                color:#fff;
            }
            .robot {
                display: flex;
                justify-content: center;
                align-items: center;
                width: 160px;
                height: 160px;
                border-radius: 50%;
                border: 2px solid rgb(255, 255, 255, 0.2);
                background: linear-gradient(135deg, rgb(255, 255, 255, 0.15) 0%, rgb(255, 255, 255, 0.05) 100%);
                box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.3);
            }
        }
    }
    .right-section {
        display: flex;
        justify-content: center;
        align-items: center;
        flex: 1;
        height: 100vh;
        background-color: #ffffff;
    }
}
</style>
