import Mock from 'mockjs';

Mock.setup({
    timeout: '200-600',
});

const isMock = import.meta.env.VITE_USE_MOCK === 'true';

if (isMock) {
    import('./modules/user');
}

export default Mock;
