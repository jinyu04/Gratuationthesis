<template>
    <div class="register-container">
        <el-card title="校园二手交易平台 - 注册" style="width: 420px; margin: 80px auto;">
            <el-form :model="registerForm" :rules="registerRules" ref="registerFormRef" label-width="80px"
                class="register-form">
                <el-form-item label="用户名" prop="userName">
                    <el-input v-model="registerForm.userName" placeholder="请输入用户名" prefix-icon="User"></el-input>
                </el-form-item>
                <el-form-item label="密码" prop="password">
                    <el-input v-model="registerForm.password" type="password" placeholder="请输入密码"
                        prefix-icon="Lock"></el-input>
                </el-form-item>
                <el-form-item label="手机号" prop="phone">
                    <el-input v-model="registerForm.phone" placeholder="请输入手机号" prefix-icon="Phone"></el-input>
                </el-form-item>
                <el-form-item label="真实姓名" prop="realName">
                    <el-input v-model="registerForm.realName" placeholder="请输入真实姓名（可选）"
                        prefix-icon="UserFilled"></el-input>
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" @click="handleRegister" style="width: 100%;">注册</el-button>
                </el-form-item>
                <el-form-item style="text-align: center;">
                    <el-button type="text" @click="goToLogin">已有账号？立即登录</el-button>
                </el-form-item>
            </el-form>
        </el-card>
    </div>
</template>

<script setup>
import { ref, reactive } from 'vue';
import { useRouter } from 'vue-router';
import { ElMessage } from 'element-plus';
import request from '@/utils/request';

const router = useRouter();
const registerFormRef = ref(null);

// 注册表单数据
const registerForm = reactive({
    userName: '',
    password: '',
    phone: '',
    realName: '' // 可选字段
});

// 表单校验规则
const registerRules = reactive({
    userName: [
        { required: true, message: '请输入用户名', trigger: 'blur' },
        { min: 3, max: 20, message: '用户名长度在 3-20 个字符之间', trigger: 'blur' }
    ],
    password: [
        { required: true, message: '请输入密码', trigger: 'blur' },
        { min: 6, max: 20, message: '密码长度在 6-20 个字符之间', trigger: 'blur' }
    ],
    phone: [
        { required: true, message: '请输入手机号', trigger: 'blur' },
        { pattern: /^1[3-9]\d{9}$/, message: '请输入有效的手机号', trigger: 'blur' }
    ],
    realName: [
        { max: 20, message: '真实姓名长度不超过 20 个字符', trigger: 'blur' }
    ]
});

// 跳转到登录页
const goToLogin = () => {
    router.push('/user/login');
};

// 注册逻辑
const handleRegister = async () => {
    try {
        // 表单校验
        await registerFormRef.value.validate();
        // 调用注册接口
        const res = await request({
            url: '/user/register',
            method: 'POST',
            data: registerForm // 后端用@RequestBody，需用data传递JSON数据
        });
        ElMessage.success('注册成功！即将跳转到登录页');
        // 延迟1.5秒跳转，让用户看到提示
        setTimeout(() => {
            router.push('/user/login');
        }, 1500);
    } catch (error) {
        if (error.msg) {
            // 接口返回的错误（如用户名重复）
            ElMessage.error('注册失败：' + error.msg);
        } else {
            // 表单校验失败
            ElMessage.error('请完善表单信息');
        }
    }
};
</script>

<style scoped>
.register-container {
    background-color: #f5f7fa;
    height: 100vh;
}

.register-form {
    padding: 10px 0;
}

.el-card {
    box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}
</style>