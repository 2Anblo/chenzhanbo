import type { ResumeData } from '@/types';
import type { Locale } from './config';

const zhResumeData: ResumeData = {
  name: '陈展博',
  title: 'AI 应用 / Agent 开发工程师',
  summary:
    '伊利诺伊大学厄巴纳-香槟分校计算机科学硕士在读（2026.08 – 2028.05），本科毕业于首都师范大学计算机科学与技术专业（GPA 4.14/5.0，专业前 5%）。求职方向为 AI 应用 / Agent 开发，关注 Agent 工具调用、MCP 与强化学习后训练：正在独立研究 AdBlame，让 Agent 经 ADB 取证，定位并处置安卓弹窗广告的元凶应用；在 Datawhale agentic-rl-lab 复现 ToolRL，用 GRPO + LoRA 训练 Qwen3.5-4B 多工具调用，BFCL v4 Non-Live 平均准确率从 54.8% 提升到 90.6%。曾在国家新能源汽车技术创新中心实习，参与自动驾驶仿真场景构建。\n\n可于 2027 年 5 月中旬到岗，可线下实习 3 个月以上，每周 5 天。',
  education: [
    {
      school: '伊利诺伊大学厄巴纳-香槟分校',
      major: '计算机科学',
      degree: '硕士',
      startDate: '2026-08',
      endDate: '2028-05',
      description: '预计 2028 年 5 月毕业',
    },
    {
      school: '首都师范大学',
      major: '计算机科学与技术',
      degree: '本科',
      startDate: '2022-09',
      endDate: '2026-07',
      description: 'GPA：4.14/5.0；专业排名：前 5%',
    },
  ],
  skills: [
    {
      name: 'LLM 应用开发',
      description: 'Python、LLM API 集成、流式响应、多轮上下文与本地长期记忆；使用 FastAPI 封装 AI 服务',
      category: 'ai',
    },
    {
      name: 'Agent 工具调用与 MCP',
      description: 'Agent 工具调用与 MCP 集成；基于 ADB 构建 Agent 取证与处置工具及评测 benchmark',
      category: 'ai',
    },
    {
      name: '强化学习后训练',
      description: 'GRPO 强化学习后训练（LoRA）；工具调用奖励设计与 BFCL 评测',
      category: 'ai',
    },
    {
      name: '后端开发',
      description: 'Java、Spring Boot、Express、RESTful API',
      category: 'backend',
    },
    {
      name: '前端开发',
      description: 'TypeScript、JavaScript、React、Next.js、Vue.js',
      category: 'backend',
    },
    {
      name: '数据与工程',
      description: 'SQLite、MySQL、Redis、Git、Linux、Docker、Android ADB',
      category: 'tools',
    },
    {
      name: '计算机基础',
      description: '数据结构与算法、计算机网络、操作系统；了解 JVM 与并发编程',
      category: 'tools',
    },
    {
      name: '英语能力',
      description: 'TOEFL 103、GRE 332、CET-6 621；可熟练阅读英文论文与技术文档，用英语工作交流',
      category: 'tools',
    },
  ],
  projects: [],
  projectExperience: [
    {
      name: 'AdBlame 安卓弹窗广告归因 Agent 与 Benchmark',
      context: '独立研究（进行中）',
      period: '2026.11 - 至今',
      tech: 'Android、ADB、MCP、PyTRIO',
      description: [
        '问题：解锁即弹全屏广告、用户找不到来源；设计 benchmark，让 Agent 经 ADB 取证定位元凶应用，再以最小代价处置',
        '环境：Android 14 模拟器 + 自写 8 个合成应用（插屏、悬浮窗、隐藏图标通知、伪装系统组件、正常应用内嵌广告 SDK），28 个取证与处置工具',
        '三层 verifier：元凶是否处置 → 重新唤醒后解锁复查 → 正常应用功能与数据哈希，识别 force-stop、静默失效 app-op 等“假修复”',
        '基线：Opus 5.5 20/20、Sonnet 5.5 15/20、Qwen3.5-4B 零样本 3/35；4B 主要错在把合法悬浮窗应用当元凶（18/20 次）',
        'RL 模拟器：文本设备模拟器把单回合从 1–2 分钟降到毫秒级，117 个真机回合重放判定全部一致；下一步用 GRPO 训练 4B',
      ].join('\n'),
    },
    {
      name: 'ToolRL 工具调用强化学习复现',
      context: 'Datawhale agentic-rl-lab 开源贡献（1.6k★）',
      period: '2026.11',
      tech: 'PyTRIO、GRPO、LoRA、Qwen3.5-4B、BFCL v4',
      description: [
        '训练：基于 PyTRIO 用 GRPO + LoRA 训练 Qwen3.5-4B 多工具调用，已合并进 Datawhale 开源教程',
        '奖励：移植官方格式奖励与工具名、参数名、参数值三级正确性奖励，训练无需执行工具或沙箱',
        '问题定位：Qwen3.5 在 </think> 后习惯写双换行，被官方严格正则判 0 分（格式通过率仅 1.2%），归一化后恢复至 30%',
        '训练实现：组内标准化 advantage 并跳过全组同分的退化样本；micro-batch 按样本占比加权，使梯度累积与整批更新等价',
        '评测：自实现 BFCL v4 Non-Live AST 检查，平均准确率 54.8% → 90.6%，test 完全匹配率 30% → 60%；20 步训练约 ¥8',
        '分析：提升主要来自并行调用（23% → 89.5%），即纠正了拆成多个 <tool_call> 块的输出协议；无关问题拒答率略降（87.1% → 82.5%）',
        '消融：预填 <think> 与否调用准确率持平，不预填推理缩短 33%，据此对齐官方协议',
      ].join('\n'),
    },
  ],
  experience: [
    {
      company: '国家新能源汽车技术创新中心',
      role: '软件开发实习生',
      period: '2024.08 - 2024.11',
      description: [
        '使用 VTD、ROD、ScenarioEditor 创建并验证自动驾驶仿真场景，支持仿真测试场景构建',
        '参与 Vue.js 仿真平台前端页面优化',
      ].join('\n'),
    },
  ],
  contact: {
    email: 'zhanboc2@illinois.edu',
    github: 'https://github.com/2Anblo',
    linkedin: 'https://www.linkedin.com/in/zhanbo-chen-884913296/',
  },
};

const enResumeData: ResumeData = {
  name: 'Zhanbo Chen',
  title: 'AI Application / Agent Engineer',
  summary:
    "Master's student in Computer Science at the University of Illinois Urbana-Champaign (Aug 2026 – May 2028), with a bachelor's degree in Computer Science and Technology from Capital Normal University (GPA 4.14/5.0, top 5% of the major). Targeting AI application and agent engineering roles, with a focus on agent tool calling, MCP, and RL post-training: currently building AdBlame, an independent research benchmark in which an agent gathers evidence over ADB to find and remediate the Android app behind pop-up ads; reproduced ToolRL for Datawhale's agentic-rl-lab, training Qwen3.5-4B for multi-tool calling with GRPO + LoRA and raising BFCL v4 Non-Live average accuracy from 54.8% to 90.6%. Previously a software development intern at the National New Energy Vehicle Technology Innovation Center, building autonomous-driving simulation scenarios.\n\nAvailable from mid-May 2027 for an on-site internship of 3+ months, 5 days a week.",
  education: [
    {
      school: 'University of Illinois Urbana-Champaign',
      major: 'Computer Science',
      degree: 'Master',
      startDate: '2026-08',
      endDate: '2028-05',
      description: 'Expected graduation: May 2028',
    },
    {
      school: 'Capital Normal University',
      major: 'Computer Science and Technology',
      degree: 'Bachelor',
      startDate: '2022-09',
      endDate: '2026-07',
      description: 'GPA: 4.14/5.0; major ranking: top 5%',
    },
  ],
  skills: [
    {
      name: 'LLM Application Development',
      description:
        'Python, LLM API integration, streaming responses, multi-turn context and local long-term memory; serving AI capabilities with FastAPI',
      category: 'ai',
    },
    {
      name: 'Agent Tool Calling & MCP',
      description:
        'Agent tool calling and MCP integration; building ADB-based forensics and remediation tools and benchmarks for agents',
      category: 'ai',
    },
    {
      name: 'RL Post-training',
      description:
        'GRPO reinforcement-learning post-training with LoRA; reward design and BFCL evaluation for tool calling',
      category: 'ai',
    },
    {
      name: 'Backend',
      description: 'Java, Spring Boot, Express, RESTful APIs',
      category: 'backend',
    },
    {
      name: 'Frontend',
      description: 'TypeScript, JavaScript, React, Next.js, Vue.js',
      category: 'backend',
    },
    {
      name: 'Data & Engineering',
      description: 'SQLite, MySQL, Redis, Git, Linux, Docker, Android ADB',
      category: 'tools',
    },
    {
      name: 'CS Fundamentals',
      description:
        'Data structures and algorithms, computer networks, operating systems; familiar with the JVM and concurrent programming',
      category: 'tools',
    },
    {
      name: 'English',
      description:
        'TOEFL 103, GRE 332, CET-6 621; reads English papers and technical documentation fluently and works in English',
      category: 'tools',
    },
  ],
  projects: [],
  projectExperience: [
    {
      name: 'AdBlame: Android Pop-up Ad Attribution Agent & Benchmark',
      context: 'Independent research (in progress)',
      period: '2026.11 - Present',
      tech: 'Android, ADB, MCP, PyTRIO',
      description: [
        'Problem: full-screen ads pop up on unlock and users cannot tell where they come from; designed a benchmark in which an agent gathers evidence over ADB, pinpoints the culprit app, and remediates it at minimal cost',
        'Environment: Android 14 emulator plus 8 self-built synthetic apps (interstitials, overlay windows, notifications with hidden icons, apps disguised as system components, legitimate apps embedding ad SDKs) and 28 forensics and remediation tools',
        'Three-layer verifier: culprit remediated → re-check after waking and unlocking again → legitimate apps’ functionality and data hashes intact; catches "fake fixes" such as force-stop or app-op changes that silently fail',
        'Baselines: Opus 5.5 20/20, Sonnet 5.5 15/20, Qwen3.5-4B zero-shot 3/35; the 4B model mostly blames legitimate overlay apps (18 of 20 times)',
        'RL simulator: a text-based device simulator cuts each episode from 1–2 minutes to milliseconds, and replaying 117 real-device episodes gives identical verdicts; next step is training the 4B model with GRPO',
      ].join('\n'),
    },
    {
      name: 'ToolRL Reproduction: RL for Tool Calling',
      context: 'Open-source contribution to Datawhale agentic-rl-lab (1.6k★)',
      period: '2026.11',
      tech: 'PyTRIO, GRPO, LoRA, Qwen3.5-4B, BFCL v4',
      description: [
        'Training: trained Qwen3.5-4B for multi-tool calling with GRPO + LoRA on PyTRIO; merged into the Datawhale open-source tutorial',
        'Rewards: ported the official format reward and three-level correctness rewards for tool names, parameter names, and parameter values, so training needs no tool execution or sandbox',
        'Debugging: Qwen3.5 habitually writes a double newline after </think>, which the official strict regex scores as 0 (format pass rate only 1.2%); normalizing it restored the rate to 30%',
        'Implementation: group-normalized advantages, skipping degenerate groups where every sample scores the same; micro-batches weighted by sample share so gradient accumulation matches a full-batch update',
        'Evaluation: implemented BFCL v4 Non-Live AST checking; average accuracy 54.8% → 90.6%, test exact-match rate 30% → 60%; 20 training steps cost about ¥8',
        'Analysis: most of the gain comes from parallel calls (23% → 89.5%), i.e. fixing the output protocol of splitting calls into multiple <tool_call> blocks; irrelevance refusal dipped slightly (87.1% → 82.5%)',
        'Ablation: prefilling <think> or not gives the same call accuracy, while skipping the prefill shortens reasoning by 33%, so the setup follows the official protocol',
      ].join('\n'),
    },
  ],
  experience: [
    {
      company: 'National New Energy Vehicle Technology Innovation Center (NEVC)',
      role: 'Software Development Intern',
      period: '2024.08 - 2024.11',
      description: [
        'Created and validated autonomous-driving simulation scenarios with VTD, ROD, and ScenarioEditor to support simulation test scenario construction',
        'Helped optimize frontend pages of the Vue.js simulation platform',
      ].join('\n'),
    },
  ],
  contact: {
    email: 'zhanboc2@illinois.edu',
    github: 'https://github.com/2Anblo',
    linkedin: 'https://www.linkedin.com/in/zhanbo-chen-884913296/',
  },
};

export function getResumeData(locale: Locale): ResumeData {
  return locale === 'en' ? enResumeData : zhResumeData;
}
