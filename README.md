# Todo 待办事项应用

一个纯 HTML5 + CSS3 + Vanilla JavaScript 构建的待办事项 Web 应用。

## 功能

- **添加待办** — 输入框 + 按钮，支持回车键提交
- **标记完成** — 点击圆形 checkbox 切换状态，完成后文字加删除线
- **删除待办** — hover 显示删除按钮，点击删除
- **筛选视图** — 全部 / 未完成 / 已完成 三个标签页
- **清除已完成** — 一键清除所有已完成项
- **本地持久化** — localStorage 存储，刷新不丢数据
- **待办计数** — 底部实时显示未完成数量
- **XSS 防护** — 所有用户输入通过 `textContent` 渲染，杜绝 XSS

## 运行方式

双击 `index.html` 即可在浏览器中打开运行，无需任何构建工具或服务器。

## 目录结构

```
test123/
├── index.html          # 入口页面
├── css/
│   └── style.css       # 样式文件
├── js/
│   └── app.js          # 应用逻辑
└── README.md           # 项目说明
```

## 技术栈

- HTML5
- CSS3（Flexbox、渐变、过渡动画、响应式）
- Vanilla JavaScript（ES6 Class）
- localStorage API

## 数据模型

```javascript
{
    id: Number,          // 时间戳作为唯一ID
    text: String,        // 待办内容
    completed: Boolean,  // 是否完成
    createdAt: String    // ISO 时间字符串
}
```

localStorage key: `codebuddy-demo-todos`
