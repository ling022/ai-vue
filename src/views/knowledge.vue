<template>
    <div>
        <PageHead title="知识文章">
            <template #button>
                <el-button @click="handelEdit({})" type="primary">新增</el-button>
            </template>
        </PageHead>
        <TableSearch :formItem="formItem" @search="headlesearch"/>
        <el-table :data="tableData" style="width:100%;margin-top:25px">
            <el-table-column label="文章标题" width="200" fixed="left">
                <template #default="scope">
                    <div style="display:flex;align-items:center">
                        <el-icon><timer/></el-icon>
                        <span>{{scope.row.title}}</span>
                    </div>
                </template>
            </el-table-column>
            <el-table-column label="分类" width="200">
                <template #default="scope">
                    <div style="display:flex;align-items:center">
                        <el-icon><timer/></el-icon>
                        <span>{{categoryMap[scope.row.categoryId]}}</span>
                    </div>
                </template>
            </el-table-column>
            <el-table-column prop="authorName" label="作者" width="150" />
            <el-table-column prop="readCount" label="阅读量" width="150" />
            <el-table-column prop="updatedAt" label="发布时间" width="150" />
            <el-table-column label="操作" width="240" fixed="right">
                <template #default="scope">
                    <el-button @click="handelEdit(scope.row)" text type="primary">编辑</el-button>
                    <el-button @click="handelPublish(scope.row)" v-if="scope.row.status===0||scope.row.status===2" text type="success">发布</el-button>
                    <el-button @click="handelUnpublish(scope.row)" v-if="scope.row.status===1" text type="warning">下线</el-button>
                    <el-button @click="handelDelete(scope.row)" text type="danger">删除</el-button>
                </template>
            </el-table-column>
        </el-table>
        <el-pagination 
        style="margin-top:25px"
        :page-size="pagination.size"
        layout="prev, pager, next" 
        :total="pagination.total"
        @change="handleChange" />
        <ArticleDialog v-model:modelValue="dialogVisiable" :article="currentArticle" :categories="categories" @success="handlesuccess"/>
    </div>
</template>
<script setup>
import { onMounted, reactive, ref } from 'vue'
import PageHead from '@/components/PageHead.vue'
import TableSearch from '@/components/TableSearch.vue'
import { categoryTree, articlePage,getArticleDetail,changeArticleStatus,deleteArticle } from '@/api/admin'
import ArticleDialog from '@/components/ArticleDialog.vue'
import { ElMessageBox,ElMessage } from 'element-plus'

const categoryMap=reactive({})
const categories=ref([])
const tableData=ref([])
const dialogVisiable=ref(false)

const formItem=[
    { comp : 'input',prop: 'title',label:'文章标题',placeholder:'请输入文章标题'},
    { comp : 'select',prop: 'categoryId',label:'分类',placeholder:'请选择分类'},
    { comp:'select',prop:'status',label:'状态',placeholder:'请选择状态',options:[
        {label:'草稿',value:0},
        {label:'已发布',value:1},
        {label:'已下线',value:2},
    ]}
]

//分页参数
const pagination=reactive({
    currentPage:1,
    total:0,
    size:10,
})
const headlesearch=async (formData)=>{
    console.log(formData,'查询')

    const params={
        ...pagination,
        ...formData
    }
    const {records,total}=await articlePage(params)
    tableData.value=records
    pagination.total=total
}
const handleChange=(page)=>{
    pagination.currentPage=page
    headlesearch()
}
const currentArticle=ref(null)
const handlesuccess=()=>{
    dialogVisiable.value=false
    //刷新列表
    headlesearch()
}
const handelEdit=(row)=>{
   if(!row.id){
    //新增
        currentArticle.value=null
        dialogVisiable.value=true
   } else{
    //编辑
        getArticleDetail(row.id).then(res=>{
        currentArticle.value=res
        dialogVisiable.value=true
    })
   }
} 
   //发布
   const handelPublish=(row)=>{
        ElMessageBox.confirm(
            `确认发布文章${row.title}吗?`,
            '确认',
            {
                confirmButtonText:'确认发布',
                cancelButtonText:'取消',
                type:'info'
            }
        ).then(()=>{
            changeArticleStatus(row.id,{status:1}).then(res=>{
                ElMessage.success('发布成功')
                //刷新列表
                headlesearch()
            })
        })
   }
   //下线
   const handelUnpublish=(row)=>{
        ElMessageBox.confirm(
                `确认下线文章${row.title}吗?`,
                '确认',
                {
                    confirmButtonText:'确认下线',
                    cancelButtonText:'取消',
                    type:'warning'
                }
            ).then(()=>{
                changeArticleStatus(row.id,{status:2}).then(res=>{
                    ElMessage.success('下线成功')
                    //刷新列表
                    headlesearch()
                })
            })
}
//删除
const handelDelete=(row)=>{
    ElMessageBox.confirm(
        `确认删除文章${row.title}吗?`,
        '确认',
        {
            confirmButtonText:'确认删除',
            cancelButtonText:'取消',
            type:'danger'
        }).then(()=>{
                deleteArticle(row.id).then(res=>{
                    ElMessage.success('删除成功')
                    //刷新列表
                    headlesearch()
                })
            })
}

onMounted(async()=>{
    const data=await categoryTree()

    categories.value=data.map(item=>{
        categoryMap[item.id]=item.categoryName
        return {
            label:item.categoryName,
            value:item.id
        }
        })
        formItem[1].options=categories.value
        //获取列表
        headlesearch()
    })

</script>