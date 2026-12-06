# dsh-dafeiyu

大肥鱼桌宠 · DeepSeek Harness 插件（个人维护版）

## 安装

```bash
dsh plugin add github:Neil932/dsh-dafeiyu
```

## 玩法

| 操作 | 效果 |
|---|---|
| 点击 | 蹦一下 + 随机说一句碎碎念 |
| 按住拖动 | 拖出后变成浮动位置，坐标保存在 localStorage，刷新/重开都还在 |
| 右键「回到原位」 | 解除浮动，回到输入框下方 |
| 右键 | 菜单：投喂 / 说句话 / 去睡觉 / 回到原位 / 收起 |
| 收起后 | 变成 🐟 小按钮，点一下叫回来 |
| 90 秒无互动 | 自己睡着（闭眼 + z） |

纯装饰：不发送网络请求、不读取对话内容、不改变 DSH 的任何状态；数据只写 localStorage（`dsh-dafeiyu:pos:v1`、`dsh-dafeiyu:hidden:v1`）。

## 说明

- 上游项目：[QCYTSN/dsh-dafeiyu](https://github.com/QCYTSN/dsh-dafeiyu)（MIT），本项目与其同名但为独立实现
- 渲染在 `conversation.composer.dock` 槽位；默认内联在输入框下方，拖动后才切到 `position: fixed` 浮动
- 许可证：MIT

## 结构

```
package.json        # dsh.bundle.patch + dsh.client 声明
cordis.patch.yml    # 插入 dafeiyu 插件行
index.js            # 宿主半侧（空实现）
client.js           # 浏览器半侧：鱼、拖动、气泡、右键菜单
locale/en.json      # 英文标题与描述
locale/zh.json      # 中文标题与描述
icon.svg            # 插件图标
```
