<template>
    <div class="dingbu">
        <div class="flex-border">
            <el-button @click="handleCollapse">
                <el-icon><Expand /></el-icon>
            </el-button>
            <p class="page-title">{{route.meta.title}}</p>
        </div>
        <div class="flex-border" >
            <el-dropdown @command="handleCommand">
                <div class="flex-border">
                    <el-avatar src="https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png"/>
                    <p class="user-name">admin</p>
                    <el-icon><ArrowDown /></el-icon>
                </div>
               <template #dropdown>
                    <el-dropdown-menu>
                        <el-dropdown-item command="logout">退出登录</el-dropdown-item>
                    </el-dropdown-menu>
               </template>
            </el-dropdown>
        </div>
    </div>
</template>
<style lang="scss" scoped>
.dingbu{
    height: 100%;
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 15px;
    box-shadow: 0 1px 4px rgba(0,21,41,0.08);
    background: white;
    border-bottom:1px solid #e5e7eb;
    .flex-border{
        display: flex;
        align-items: center;
        justify-content: center;
    }
    .page-title{
        margin-left: 20px;
        font-size: 16px;
        font-weight: 600;
        color: #151520;
    }
}

</style>
<script setup>
import { ArrowDown } from '@element-plus/icons-vue';
import { useAdminStore } from '@/stores/admin'
import { useRouter, useRoute } from 'vue-router'
import { ElMessageBox } from 'element-plus'
import { logout } from '@/api/admin'

const router = useRouter()
const route = useRoute()


const handleCommand = (command) => {
    if(command === 'logout'){
        ElMessageBox.confirm('确定退出登录吗？', '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
        }).then(() => {
            // 退出登录
            logout().then(() => {
                // 清除缓存
                localStorage.removeItem('userInfo')
                localStorage.removeItem('token')
                // 退出登录成功，跳转到登录页
                router.push('/auth/login')
            })
        })
    }
}
const handleCollapse=()=>{
    useAdminStore().toggleCollapse()
}
</script>