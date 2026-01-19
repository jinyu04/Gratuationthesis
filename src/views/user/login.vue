<template>
    <div class="login-container">
        <!-- 登录卡片 -->
        <el-card title="校园二手交易平台 - 登录" style="width: 420px; margin: 120px auto;">
            <el-form :model="loginForm" :rules="loginRules" ref="loginFormRef" label-width="80px" class="login-form">
                <el-form-item label="用户名" prop="userName">
                    <el-input v-model="loginForm.userName" placeholder="请输入用户名" prefix-icon="User"></el-input>
                </el-form-item>
                <el-form-item label="密码" prop="password">
                    <el-input v-model="loginForm.password" type="password" placeholder="请输入密码"
                        prefix-icon="Lock"></el-input>
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" @click="handleLogin" style="width: 100%;">登录</el-button>
                </el-form-item>
                <el-form-item style="text-align: center;">
                    <el-button type="text" @click="goToRegister">还没有账号？立即注册</el-button>
                </el-form-item>
            </el-form>
        </el-card>
    </div>
</template>

<script setup>
import { ref, reactive } from 'vue';
import { useRouter } from 'vue-router';
import { ElMessage } from 'element-plus';
import request from '@/utils/request'; // 导入封装的Axios

const router = useRouter();
const loginFormRef = ref(null); // 表单引用，用于表单校验

// 登录表单数据
const loginForm = reactive({
    userName: '',
    password: ''
});

// 表单校验规则
const loginRules = reactive({
    userName: [
        { required: true, message: '请输入用户名', trigger: 'blur' },
        { min: 3, max: 20, message: '用户名长度在 3-20 个字符之间', trigger: 'blur' }
    ],
    password: [
        { required: true, message: '请输入密码', trigger: 'blur' },
        { min: 6, max: 20, message: '密码长度在 6-20 个字符之间', trigger: 'blur' }
    ]
});

// 跳转到注册页
const goToRegister = () => {
    router.push('/user/register');
};

// 登录逻辑（含表单校验 + 接口调用）
const handleLogin = async () => {
    // 先进行表单校验
    try {
        await loginFormRef.value.validate();
        // 校验通过，调用后端登录接口
        const res = await request({
            url: '/user/login',
            method: 'POST',
            params: loginForm // 后端用@RequestParam，需用params传递参数
        });
        // 登录成功：存储用户信息到本地存储（后续可用于权限判断）
        localStorage.setItem('userInfo', JSON.stringify(res.data));
        ElMessage.success('登录成功！');
        // 跳转到商品列表页
        router.push('/goods/list');
    } catch (error) {
        // 表单校验失败或接口调用失败
        if (error.msg) {
            ElMessage.error('登录失败：' + error.msg);
        } else {
            ElMessage.error('请完善表单信息');
        }
    }
};
</script>

<style scoped>
.login-container {
    background-color: #f5f7fa;
    height: 100vh;
}

.login-form {
    padding: 10px 0;
}

.el-card {
    box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}
</style>