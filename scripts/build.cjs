'use strict';
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const root = path.join(__dirname, '..');
const src = path.join(root, 'src');
const read = file => fs.readFileSync(path.join(src, file), 'utf8').replace(/\r\n?/g, '\n');
const modules = ['几何','双题','校名题刻','帆门','骑行沿线','上元路','枢纽','共享区近景','四季细节','院楼实景','校园巷道','北广实景','航海景观','视锥裁剪','起伏地表','光影','地景','地标','双桥与白顶','楼群','公寓组团','取件院','校界','细部','拓展工程','周边','夜景','校图复建','东场看台','两校街口','文治大道','东区运动场','区域细化','街景','字牌','导览','漫游','步行'];
const marker = '/* 插入代码 */';
const shell = read('界面.html');
assert.deepEqual(fs.readdirSync(src).filter(s => s.endsWith('.js')).sort(),
  modules.map(m => m + '.js').sort(), '请核对源码清单和加载顺序');
assert.equal(shell.split(marker).length, 2, '界面模板需保留一个代码插入位置');
const code = modules.map(name => '\n// ==== ' + name + ' ====\n' + read(name + '.js')).join('\n');
new Function(code);
assert.doesNotMatch(code, /<\/script\b/i, '脚本含结束标签');
const source = shell.replace(marker, () => code);
assert.match(source, /connect-src 'none'/);
assert.match(source, /© OpenStreetMap contributors/);
assert.doesNotMatch(source, /\b(?:fetch|XMLHttpRequest|WebSocket|EventSource|sendBeacon)\s*\(|<script\b[^>]*\bsrc\s*=|data:(?:image|audio|video)\/[^,]*;base64|BEGIN [^\n]*PRIVATE KEY/i);
// 只嵌入仓库已有的模型预览，断网时单个 HTML 即可使用。
const preview = fs.readFileSync(path.join(root, 'docs/campus.jpg'));
const previewHash = require('node:crypto').createHash('sha256').update(preview).digest('hex');
assert.equal(previewHash, 'c326b3ce733b6d5c467dd9d38c3ce1bdb2894349203d2368f188ee75d937f083', '请核对预览图来源及元数据');
assert.equal(source.split('/* 校园预览 */').length, 2);
const html = source.replace('/* 校园预览 */', () => 'url("data:image/jpeg;base64,' + preview.toString('base64') + '")');
const output = path.join(root, 'index.html');
const check = process.argv.includes('--check');
if (check) {
  if (!fs.existsSync(output) || fs.readFileSync(output, 'utf8') !== html) {
    throw new Error('index.html 与源码不一致，请运行 node scripts/build.cjs');
  }
} else {
  fs.writeFileSync(output, html, 'utf8');
}
console.log(check ? '已核对' : '已生成', 'index.html', modules.length, '个模块', Buffer.byteLength(html), '字节');
