// Read-only Termux check. No network or file modifications.
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const home = require('node:os').homedir();
const root = path.resolve(process.argv[2] || path.join(home,'SillyTavern'));
const user = path.join(root,'data/default-user/extensions');
const globalDir = path.join(root,'public/scripts/extensions/third-party');
const clean = s => String(s).replace(/[\x00-\x1f\x7f-\x9f]/g,'?');
function names(dir) {
    try { return fs.readdirSync(dir); }
    catch (e) { console.log('未能扫描',clean(dir),e.code);return []; }
}
function inspect(dir) {
    const found = new Map();
    for (const name of names(dir)) {
        const base = path.join(dir,name), file = path.join(base,'manifest.json');
        if (!fs.existsSync(file)) continue;
        try {
            const manifest = JSON.parse(fs.readFileSync(file,'utf8').replace(/^\uFEFF/,''));
            found.set(name,{version:clean(manifest.version || '未知'),real:fs.realpathSync(base)});
        } catch { console.log('扩展清单异常',clean(file)); }
    }
    return found;
}
const u=inspect(user), g=inspect(globalDir);
console.log('默认用户前端',u.size,'全局前端',g.size);
let n=0;
for (const [name,local] of u) {
    const other=g.get(name);
    if (!other) continue;
    console.log(++n,clean(name),'用户',local.version,'全局',other.version,
        local.real===other.real?'同一路径，勿移动':'同名，请核对保留哪份');
}
if (!n) console.log('已读取的两组前端中没有同名目录。');
console.log('可能的备份或旧文件（只列名称，不代表可以删除）');
for (const base of [home,root,path.join(root,'plugins'),user,globalDir]) {
    if (!fs.existsSync(base)) continue;
    for (const name of names(base)) {
        if (!/theme[-_ ]?manager|tavern[-_ ]?sprint/i.test(name)) continue;
        if (!/bak|backup|old|disabled|uninstall|备份|卸载|\.zip$|check\.cjs$/i.test(name)) continue;
        const full=path.join(base,name);
        console.log(clean(full).replace(home,'~'));
        if (base===home && /^theme-manager-(global-)?backup\.[\w-]+$/.test(name)) {
            try {
                if (!fs.lstatSync(full).isDirectory()) continue;
                console.log('  顶层内容',names(full).map(clean).join(' '));
                const old=path.join(full,'old');
                if (fs.lstatSync(old).isDirectory()) console.log('  old 内',names(old).map(clean).slice(0,18).join(' '));
            } catch { console.log('  需手动核对'); }
        }
    }
}
console.log('检查结束。没有修改文件。');
