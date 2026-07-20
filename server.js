const { exec } = require('child_process');

console.log("Downloading and preparing 3X-UI...");

// دانلود هسته کامپایل شده متناسب با سیستم‌عامل سرور رندر
exec('curl -Ls https://githubusercontent.com | bash', (error, stdout, stderr) => {
    if (error) {
        console.error(`Error during installation: ${error.message}`);
        return;
    }
    console.log("3X-UI Installed successfully. Starting panel...");
    
    // اجرای پنل با تنظیمات رندر
    const port = process.env.PORT || 10000;
    exec(`/usr/local/x-ui/x-ui setting -username ${process.env.X_UI_ADMIN_USER || 'admin'} -password ${process.env.X_UI_ADMIN_PWD || 'admin_pass_1234'} -port ${port}`);
    exec('/usr/local/x-ui/x-ui');
});
