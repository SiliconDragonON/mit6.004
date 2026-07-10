# MIT 6.004 — Computation Structures / 计算结构

[English](#english) | [中文](#chinese)

---

## English

### Course Overview

**MIT 6.004 Computation Structures** is a sophomore-level course offered by the MIT Department of Electrical Engineering and Computer Science. It provides an introduction to the design and implementation of digital systems, emphasizing structural principles common to a wide range of technologies.

Starting at the device level, the course develops a hierarchical set of building blocks — logic gates, combinational and sequential circuits, finite-state machines, processors, and finally complete systems. Both hardware and software mechanisms are explored through a series of design examples. The worksheets and lab exercises give students hands-on experience in designing digital systems; students complete the gate-level design for a RISC processor (the Beta CPU) during the lab exercises.

**Course topics include:**
- Basics of Information and Digital Abstraction
- CMOS Technology
- Combinational and Sequential Logic
- Finite State Machines
- Pipelined Circuits
- Design Tradeoffs
- Instruction Set Architecture (ISA)
- Assembly Language and Compilers
- Procedures and Stacks
- Building the Beta CPU
- Caches and the Memory Hierarchy
- Virtual Memory and Virtualizing the Processor
- Devices, Interrupts, and System-level Communication
- Concurrency and Synchronization
- Parallel Processing

### Directory Structure

```
mit-6.004/
├── 01_lecture_slides/          # Lecture slides (HTML, PPTX, annotated PDFs)
│   ├── L*.html                 # HTML lecture slides (L01–L21 + Wrap-up)
│   ├── lectures.pdf            # Combined lecture slides (PDF)
│   ├── lecture_slides/         # Original .pptx slide files (with media)
│   └── annotated_slides_2017/  # Annotated slides from 2017 lectures (PDF)
├── 02_lecture_notes/           # Lecture notes (HTML) + web tools
│   ├── html/                   # Per-topic lecture notes (notes.html)
│   └── tools/                  # Shared web resources (MathJax, CSS, JS)
├── 03_worksheets/              # Practice worksheets and answer keys
│   ├── L*.pdf                  # PDF worksheets (by lecture)
│   ├── *_worksheet.docx        # DOCX worksheets (by topic)
│   └── answers/                # Answer keys (DOCX)
├── 04_labs/                    # Lab exercises (1–11)
│   ├── docs/                   # Beta CPU reference documentation (PDF)
│   ├── lab1_cmos/              # Lab 1: CMOS Logic Gates
│   ├── lab2_adder/             # Lab 2: CMOS Adder
│   ├── lab3_fsm/               # Lab 3: Finite State Machines
│   ├── lab4_alu/               # Lab 4: Arithmetic Logic Unit
│   ├── lab5_assembly/          # Lab 5: Assembly Language
│   ├── lab6_procedures/        # Lab 6: Procedures and Stacks
│   ├── lab7_beta/              # Lab 7: The Beta CPU
│   ├── lab8_caches/            # Lab 8: Cache Memory
│   ├── lab9_illop/             # Lab 9: Illegal Instructions & Exceptions
│   ├── lab10_tinyos/           # Lab 10: Tiny Operating System
│   ├── lab11_design_project/   # Lab 11: Final Design Project
│   ├── sandboxes/              # Simulator sandboxes (BSim, Jade, TMSim)
│   └── tool_docs/              # Tool documentation (HTML + screenshots)
├── 05_videos/                  # Video transcripts
│   ├── transcripts/            # Per-topic lecture transcripts (HTML)
│   └── youtube_transcripts/    # YouTube transcript PDFs
├── 06_ocw_resources/           # Archived MIT OCW resources
│   ├── 2009_ocw/               # 2009 OCW course website snapshot
│   ├── 2017_ocw/               # 2017 OCW course website snapshot
│   ├── annotated_slides/       # More annotated lecture slides
│   ├── exams/                  # Past quizzes and solutions
│   ├── labs_2009/              # Original 2009 lab handouts (PDF)
│   ├── lecture_notes_2009/     # Original 2009 lecture notes (PDF)
│   └── problem_sets/           # Problem sets (PDF)
└── github-repo/                # Source repository (computation-structures/course)
    └── index.html              # Main course page
```

### How to Use

**View lecture slides locally:**

Open any `01_lecture_slides/L*.html` file in your browser.

**Run the full course website locally:**

```bash
cd github-repo
python3 -m http.server 8000
```

Then browse to [http://localhost:8000/](http://localhost:8000/).

**Lab exercises:**

Each lab in `04_labs/` contains a `lab.html` file that can be opened in a browser. The labs use interactive simulators (BSim, Jade, TMSim) for building and testing digital circuits.

### Resources

- Official course website: [computation-structures.org](https://computation-structures.org)
- Source repository: [github.com/computation-structures/course](https://github.com/computation-structures/course)
- MIT OCW (Spring 2017): [ocw.mit.edu/6-004S17](https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/)
- MIT OCW (Spring 2009): [ocw.mit.edu/6-004S09](https://ocw.mit.edu/courses/6-004-computation-structures-spring-2009/)

---

## 中文

### 课程概述

**MIT 6.004 计算结构** 是麻省理工学院电气工程与计算机科学系开设的大二水平课程。该课程介绍数字系统的设计与实现，重点讲解广泛适用于各种技术的结构原理。

从器件层面出发，课程逐步构建了一套层次化的模块体系——逻辑门、组合与时序电路、有限状态机、处理器，最终到完整系统。通过一系列设计案例，课程深入探讨了硬件和软件机制。练习和实验旨在为学生提供设计数字系统的实践经验；学生在实验中将完成一个 RISC 处理器（Beta CPU）的门级设计。

**课程主题包括：**
- 信息基础与数字抽象
- CMOS 技术
- 组合逻辑与时序逻辑
- 有限状态机
- 流水线电路
- 设计权衡
- 指令集架构（ISA）
- 汇编语言与编译器
- 过程调用与栈
- 构建 Beta CPU
- 缓存与存储层次结构
- 虚拟内存与处理器虚拟化
- 设备、中断与系统级通信
- 并发与同步
- 并行处理

### 目录结构

```
mit-6.004/
├── 01_lecture_slides/          # 课程幻灯片 (HTML, PPTX, 带注释PDF)
│   ├── L*.html                 # HTML 课程幻灯片 (L01–L21 + 总结)
│   ├── lectures.pdf            # 合并版幻灯片 (PDF)
│   ├── lecture_slides/         # 原始 .pptx 幻灯片文件 (含媒体文件)
│   └── annotated_slides_2017/  # 2017年课程带注释幻灯片 (PDF)
├── 02_lecture_notes/           # 课程讲义 (HTML) + 网页工具
│   ├── html/                   # 各主题讲义 (notes.html)
│   └── tools/                  # 共享网页资源 (MathJax, CSS, JS)
├── 03_worksheets/              # 练习题及答案
│   ├── L*.pdf                  # PDF 练习题 (按课时)
│   ├── *_worksheet.docx        # DOCX 练习题 (按主题)
│   └── answers/                # 参考答案 (DOCX)
├── 04_labs/                    # 实验 (1–11)
│   ├── docs/                   # Beta CPU 参考文档 (PDF)
│   ├── lab1_cmos/              # 实验1: CMOS 逻辑门
│   ├── lab2_adder/             # 实验2: CMOS 加法器
│   ├── lab3_fsm/               # 实验3: 有限状态机
│   ├── lab4_alu/               # 实验4: 算术逻辑单元
│   ├── lab5_assembly/          # 实验5: 汇编语言
│   ├── lab6_procedures/        # 实验6: 过程调用与栈
│   ├── lab7_beta/              # 实验7: Beta CPU
│   ├── lab8_caches/            # 实验8: 缓存
│   ├── lab9_illop/             # 实验9: 非法指令与异常
│   ├── lab10_tinyos/           # 实验10: 微型操作系统
│   ├── lab11_design_project/   # 实验11: 最终设计项目
│   ├── sandboxes/              # 模拟器 (BSim, Jade, TMSim)
│   └── tool_docs/              # 工具文档 (HTML + 截图)
├── 05_videos/                  # 视频字幕
│   ├── transcripts/            # 各主题课程字幕 (HTML)
│   └── youtube_transcripts/    # YouTube 字幕 PDF
├── 06_ocw_resources/           # MIT OCW 归档资源
│   ├── 2009_ocw/               # 2009年 OCW 课程网站快照
│   ├── 2017_ocw/               # 2017年 OCW 课程网站快照
│   ├── annotated_slides/       # 更多带注释幻灯片
│   ├── exams/                  # 历年测验及答案
│   ├── labs_2009/              # 2009年实验讲义 (PDF)
│   ├── lecture_notes_2009/     # 2009年课程笔记 (PDF)
│   └── problem_sets/           # 习题集 (PDF)
└── github-repo/                # 源仓库 (computation-structures/course)
    └── index.html              # 课程主页面
```

### 使用方法

**本地查看课程幻灯片：**

用浏览器打开 `01_lecture_slides/L*.html` 文件即可。

**本地运行完整课程网站：**

```bash
cd github-repo
python3 -m http.server 8000
```

然后访问 [http://localhost:8000/](http://localhost:8000/)。

**实验练习：**

`04_labs/` 中的每个实验都包含一个 `lab.html` 文件，可在浏览器中打开。实验使用交互式模拟器（BSim、Jade、TMSim）来构建和测试数字电路。

### 相关资源

- 官方课程网站：[computation-structures.org](https://computation-structures.org)
- 源代码仓库：[github.com/computation-structures/course](https://github.com/computation-structures/course)
- MIT OCW (2017年春)：[ocw.mit.edu/6-004S17](https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/)
- MIT OCW (2009年春)：[ocw.mit.edu/6-004S09](https://ocw.mit.edu/courses/6-004-computation-structures-spring-2009/)
