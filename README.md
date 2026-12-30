# 物理教学图示与互动演示

为高中物理制作装置图、概念图和互动演示的 Agent Skill。先确定学生要从图里读出哪条物理关系，再把它落实到可检查的几何、刻度或运动约束。

## 示例：线圈穿越磁场

线圈还在向右运动，磁通却保持非零，净感应电动势归零。在线圈出场时比较两种速度，同一位置的磁通保持相同，电动势随速度加倍。

![原课件风格的双栏演示。线圈完全入场时，磁通为 30.0 mWb，电动势为 0 mV。](examples/loop-through-field-preview.png)

下载 [单文件 HTML](examples/loop-through-field.html) 后在浏览器开启。页面打开时线圈已完全入场。手机上可向下滚动查看完整曲线。可用 **Play**、**Step** 或时间滑杆检查过程，点 **Conventional current** 显示电流方向。**Compare speeds** 跳到同一个出场位置进行对照。先让学生独立画图时，用 **Hide graphs** 收起右侧读数和曲线。[制作说明](references/loop-through-field.md)列出正向约定、简化条件与验收值。

## 在 Codex 中使用

从 [v0.1.0 发布页](https://github.com/zoeyzhu2026/physics-visual-models/releases/tag/v0.1.0) 下载 `physics-visual-models-v0.1.0.zip`，解压后将 `physics-visual-models` 文件夹放到项目的 `.agents/skills/` 下。如果使用 GitHub 自动打包的源码，请先把外层文件夹改名为 `physics-visual-models`。确认入口路径为 `.agents/skills/physics-visual-models/SKILL.md`。开始新会话后，可以用以下提示。

> 请用 $physics-visual-models 制作一个能停在关键位置的线圈出入磁场演示。学生要根据同一画面区分磁通大小与磁通变化快慢。让装置、重叠面积、磁通图、电动势图和电流方向由同一模型驱动，并核对进场、完全在场内、出场三个状态。

[SKILL.md](SKILL.md) 是制作入口。查看演示只需浏览器。要在项目中复用[几何检查脚本](scripts/visual-geometry.cjs)，请使用支持 `Array.at()` 的 Node.js 版本。示例所需的样式、图形和程序均包含在 HTML 文件内。

## 复跑示例和 Skill

[公开版验收用例](references/evaluation-cases.md)包含可直接复制的触发测试、范围反例和离线演示检查。

## 作者与许可

作者与维护者为 Zoey Zhu。项目采用 [MIT License](LICENSE)。
