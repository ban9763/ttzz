export default function Page404() {
    return (
        <>
            <div className="m-auto max-w-[400px]">
                <title>404</title>
                <div className="text-center">
                    <h1>404</h1>
                    <p>{location.pathname}: 页面不存在</p>
                </div>
            </div>
        </>
    );
}
