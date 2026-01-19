import axios from 'axios';
import { ElMessage } from 'element-plus';

// 创建axios实例,匹配后端接口地址
const service = axios.create({
  baseURL: 'http://localhost:8080/api',//对应后端apllication.yml的配置
  timeout: 5000,
  headers: {
    'Content-Type': 'application/json;charset=UTF-8'
  }
});

//请求拦截器
service.interceptors.request.use(
  (config) => {
    return config;
  },
  (error) => {
    Promise.reject(error);
    }
);

//响应拦截器
service.interceptors.response.use(
  (response) => {
    const res = response.data;
    if (res.code === 200) {
      return res;
    } else {
      ElMessage.error(res.msg||'操作失败');
      return Promise.reject(res);
    }
  },
  (error) => {
    ElMessage.error(error.message||'服务器异常');
    return Promise.reject(error);
  }
);

export default service;