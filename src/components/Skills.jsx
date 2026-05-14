import './Skills.css'

const SKILL_CATEGORIES = [
  {
    title: '专业技能',
    icon: '🔧',
    skills: [
      { name: '无人机航测', desc: '"1+X" 无人机摄影测量职业技能等级（中级）' },
      { name: 'CFD 仿真', desc: '车身流体力学仿真，优化外形设计' },
      { name: '碳纤维工艺', desc: '碳纤维车壳制作，抽真空成型技术' },
      { name: '驾驶技能', desc: '持有 C1 驾驶证' },
    ],
  },
  {
    title: '编程 & 工具',
    icon: '💻',
    skills: [
      { name: 'Excel', desc: '数据透视表、VLOOKUP 等高级函数' },
      { name: 'PowerPoint', desc: '学术汇报与项目答辩演示设计' },
      { name: 'Word', desc: '规范文档撰写与排版' },
      { name: '单片机', desc: 'STM32 系列基础应用开发' },
    ],
  },
  {
    title: '语言能力',
    icon: '🌐',
    skills: [
      { name: '英语 CET-6', desc: '具备良好的英文文献阅读能力' },
      { name: '普通话二甲', desc: '标准流利的语言表达能力' },
    ],
  },
  {
    title: '软实力',
    icon: '⭐',
    skills: [
      { name: '新媒体运营', desc: '微信公众号运营，独立撰写推文 10+ 篇' },
      { name: '视频制作', desc: '无人机航拍 + 后期剪辑全流程' },
      { name: '团队管理', desc: '带领航测团队，组织技术培训' },
      { name: '数据分析', desc: '航测数据校验、归档与处理' },
    ],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="skills-section section">
      <div className="container">
        <h2 className="section-title">专业技能</h2>
        <p className="section-subtitle">持续学习，不断精进</p>

        <div className="skills-grid">
          {SKILL_CATEGORIES.map((cat) => (
            <div key={cat.title} className="skills-category">
              <div className="skills-cat-header">
                <span className="skills-cat-icon">{cat.icon}</span>
                <h3>{cat.title}</h3>
              </div>
              <div className="skills-list">
                {cat.skills.map((s) => (
                  <div key={s.name} className="skill-item">
                    <div className="skill-name">{s.name}</div>
                    <div className="skill-desc">{s.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
