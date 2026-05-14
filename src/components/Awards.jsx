import './Awards.css'

const AWARDS = [
  { level: '世界级', title: '2025 壳牌汽车环保马拉松亚太与中东赛 概念车纯电组 第五名' },
  { level: '国家级', title: '2025 年 国家奖学金' },
  { level: '国家级', title: '2024 壳牌汽车环保马拉松中国赛 概念车纯电组 冠军及最佳外观奖' },
  { level: '国家级', title: '2024 壳牌汽车环保马拉松中国赛 原型车纯电组 季军及最佳外观奖' },
  { level: '国家级', title: '第十五届 Honda 中国节能竞技大赛 一等奖及最佳人气奖' },
  { level: '国家级', title: '2025 全国大学生遥感学科数智创新大赛 一等奖' },
  { level: '国家级', title: '2025 中国国际大学生创新大赛 铜奖' },
  { level: '国家级', title: '第十八届全国大学生节能减排社会实践与科技竞赛 三等奖' },
  { level: '校级', title: '2023-2025 年度 连续两年获三好学生奖学金' },
]

const levelColors = {
  '世界级': { bg: '#FEF3C7', text: '#92400E', border: '#FDE68A' },
  '国家级': { bg: '#FEF2F2', text: '#991B1B', border: '#FECACA' },
  '校级': { bg: '#EFF6FF', text: '#1E40AF', border: '#BFDBFE' },
}

export default function Awards() {
  return (
    <section id="awards" className="awards-section section">
      <div className="container">
        <h2 className="section-title">获奖荣誉</h2>
        <p className="section-subtitle">努力终有回报，荣誉见证成长</p>

        <div className="awards-grid">
          {AWARDS.map((award, idx) => {
            const colors = levelColors[award.level]
            return (
              <div key={idx} className="award-item">
                <span
                  className="award-level"
                  style={{
                    background: colors.bg,
                    color: colors.text,
                    borderColor: colors.border,
                  }}
                >
                  {award.level}
                </span>
                <span className="award-title">{award.title}</span>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
