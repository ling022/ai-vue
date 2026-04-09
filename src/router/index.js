import { createRouter, createWebHashHistory } from "vue-router"
import BackEndLayout from '@/components/BackEndLayout.vue'
import AuthLayout from '@/components/AuthLayout.vue'
import FrontendLayout from '@/components/FrontendLayOut.vue'

const backendRouter = [
    {
        path: '/back',
        redirect: '/back/dashboard',
        component: BackEndLayout,
        children: [
            {
                path: "dashboard",
                component: () => import('@/views/dashboard.vue'),
                meta: {
                    title: "数据分析",
                    icon: "PieChart"
                }
            },
            {
                path: "knowledge",
                component: () => import('@/views/knowledge.vue'),
                meta: {
                    title: "知识文章",
                    icon: "ChatLineSquare"
                }
            },
            {
                path: "consultations",
                component: () => import('@/views/consultations.vue'),
                meta: {
                    title: "咨询记录",
                    icon: "Message"
                }
            },
            {
                path: "emotional",
                component: () => import('@/views/emotional.vue'),
                meta: {
                    title: "情绪日志",
                    icon: "User"
                }
            }
        ]
    },
    {
        path: "/auth",
        component: AuthLayout,
        children: [
            {
                path: "login",
                component: () => import('@/views/login.vue'),
                meta: {
                    title: "登录"
                }
            },
            {
                path: "register",
                component: () => import('@/views/register.vue'),
                meta: {
                    title: "注册"
                }
            }
        ]
    }
]

const frontendRouter = [
    {
        path: '/',
        component: FrontendLayout,
        children: [
            {
                path: "",
                component: () => import('@/views/home.vue')
            },
            {
                path:"consultation",
                component: () => import('@/views/consultation.vue'),
            },
            {
                path: "knowledge",
                component: () => import('@/views/frontendKnowledge.vue')
            },
            {
                path: "knowledge/article/:id",
                component: () => import('@/views/articleDetail.vue'),
                props: true
            },
            {
                path: "emotion-diary",
                component: () => import('@/views/emotionDiary.vue')
            }
        ]
    }
]

const router = createRouter({
    history: createWebHashHistory(),
    routes: [...backendRouter,...frontendRouter]
})

//路由前置守卫
router.beforeEach((to, from, next) => {
    const token = localStorage.getItem('token')
    //当前用户已登录
    if (token) {
        const userInfo = JSON.parse(localStorage.getItem('userInfo'))
        //如果是后台用户
        if (userInfo.userType === 2) {
            if (to.path.startsWith('/back')) {
                next()
            } else {
                next('/back/dashboard')
            }
        } else if(userInfo.userType === 1){
            //对于用户端只能访问前台路由
            if (to.path.startsWith('/back')||to.path.startsWith('/auth')) {
                next('/')
            } else {
                next()
            }
        }
    } else {
        if (to.path.startsWith('/back')) {
            //如果访问后台页面，跳转登陆页面
            next('/auth/login')
        } else {
            next()
        }
    }

})
export default router