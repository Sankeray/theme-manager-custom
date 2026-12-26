# 美化管理器 · 三改测试版

基于温水（wenshui）的 [SillyTavern 美化管理器](https://github.com/qishiwan16-hub/theme-manager-custom) 定制，前端基线 79ebe17。此仓库独立维护，不代表原作者发布。保留原作者署名。

本仓库只提供前端扩展。已有配套后端请保留，前端和服务端安装目录不同。请勿同时加载多份同名扩展。

## 从手动覆盖版切换

先备份用户数据，关闭网页并停止酒馆。以下命令适用于 Termux 中已有默认账户前端的安装。先下载并检查新版本，再把旧前端移到主目录下的备份目录。若路径不匹配会停止。

```sh
(
set -e
ext="$HOME/SillyTavern/data/default-user/extensions/theme-manager-custom"
test -f "$ext/manifest.json" && test -f "$ext/index.js" || { echo "未找到原前端，请检查安装位置"; exit 1; }
backup=$(mktemp -d "$HOME/theme-manager-backup.XXXXXX")
git clone --depth 1 https://github.com/Sankeray/theme-manager-custom.git "$backup/new"
node --check "$backup/new/index.js"
test -s "$backup/new/manifest.json"
mv "$ext" "$backup/old"
if ! mv "$backup/new" "$ext"; then mv "$backup/old" "$ext"; exit 1; fi
echo "已切换。旧前端保存在 $backup/old"
)
```

重新启动酒馆并刷新网页。以后可以在美化管理器中检查更新，或在扩展目录运行 `git pull --ff-only`。如需回退，停服并把当前前端移至扩展目录外，再把备份中的 old 目录恢复为原来的 theme-manager-custom。不要清除浏览器站点数据。

## 头像库

- 头像只读时仍可浏览缓存。打开头像管理会尝试重连离线缓存，失败后可以点「重新连接」。若出现 MAIN_OFFLINE，检查后端插件是否启动，保存其他编辑后刷新酒馆网页。遇到库或版本不匹配时请先核对账号和备份。
- 在有对应消息的聊天中选头像。分组与标签可组合筛选，点标签旁的铅笔可合并或全库删除标签。导入正序和倒序功能保留。
- 单聊中可以将 Char 头像绑定到当前美化。聊天和角色专属设置优先于通用头像。详见 LOCALFIX.txt。

反馈问题时请提供版本、操作步骤和错误码，请勿公开个人头像、聊天记录、账号或密钥。
