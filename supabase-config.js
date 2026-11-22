/* ==========================================================================
   Supabase 后端配置（填写后即可启用云端登录 / 留言 / 网页内容编辑）
   ==========================================================================
   如何获取（免费，约 2 分钟）：
   1) 打开 https://supabase.com ，注册并创建项目（Choose region 建议选离你近的）
   2) 进入项目 → 左侧菜单 Project Settings → API
   3) 把「Project URL」整段复制，填到下面的 supabaseUrl
   4) 把「anon public key」整段复制，填到下面的 supabaseAnonKey
   5) adminEmail 填你的超级管理员邮箱（用这个邮箱注册/登录的人 = 管理员）

   说明：
   - 这里的两个 key 属于「公开匿名 key」，官方设计上就是给浏览器用的，请放心；
     真正的安全由 Supabase 数据库的「行级安全(RLS)」策略保证（见 supabase-schema.sql）。
   - 两个 key 留空时，网站会自动进入「本地模式」（登录/留言都存在本机浏览器），
     练耳 App（index.html）完全不受影响。
   ========================================================================== */
window.SITE_CONFIG = {
  // 例如：'https://abcd1234ef.supabase.co'
  supabaseUrl: '',

  // 例如：'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...'（一长串）
  supabaseAnonKey: '',

  // 超级管理员邮箱（小写）。该邮箱注册/登录的用户拥有「编辑网页 / 删除留言」权限
  adminEmail: '',

  // ★ 练耳 App 的完整网址（主页里所有「进入练耳 App」的链接都会指向这里）
  // 部署主页时，把这里改成 App 的真实地址即可「一键生效」，例如：'https://your-app.netlify.app'
  appUrl: 'https://YOUR-APP-DOMAIN.example'
};
