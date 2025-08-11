import Mock from 'mockjs';

// 用户列表数据
const userList = Mock.mock({
    'list|10': [
        {
            'id|+1': 1,
            name: '@cname',
            email: '@email',
            phone: /^1[3-9]\d{9}$/,
            role: '@pick(["admin", "user", "guest"])',
            createTime: '@datetime',
        },
    ],
});

// 模拟获取用户列表接口
Mock.mock(/\/api\/users(\?.+)?$/, 'get', () => {
    return {
        code: 200,
        data: userList.list,
        message: '获取成功',
    };
});

// 模拟登录接口
Mock.mock('/api/login', 'post', options => {
    const { username, password } = JSON.parse(options.body);
    if (username === 'admin' && password === '123456') {
        return {
            code: 200,
            data: {
                token: 'mock-token',
                userInfo: {
                    id: 1,
                    name: '管理员',
                    role: 'admin',
                },
            },
            message: '登录成功',
        };
    }
    return {
        code: 401,
        data: null,
        message: '用户名或密码错误',
    };
});
