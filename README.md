# dsh-dafeiyu

大肥鱼桌宠 · DeepSeek Harness 插件（个人维护版）

## 安装

```bash
dsh plugin add github:Neil932/dsh-dafeiyu
```

## 效果

消息输入框下方会出现一条蓝色大肥鱼，写作时轻微上下摆动。纯装饰：不发送网络请求、不读取对话内容、不改变任何状态；在「插件」里关掉即消失。

## 说明

- 上游项目：[QCYTSN/dsh-dafeiyu](https://github.com/QCYTSN/dsh-dafeiyu)（MIT），本项目与其同名但为独立实现
- 当前版本 0.1.0：只有一个静态绘制 + CSS 动画，无交互、无配置项
- 许可证：MIT

## 结构

```
package.json        # dsh.bundle.patch + dsh.client 声明
cordis.patch.yml    # 插入 dafeiyu 插件行
index.js            # 宿主半侧（空实现）
client.js           # 浏览器半侧：往 conversation.composer.dock 槽位注册鱼
locale/en.json      # 英文标题与描述
locale/zh.json      # 中文标题与描述
icon.svg            # 插件图标
```
