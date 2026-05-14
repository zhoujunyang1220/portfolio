import './Experience.css'

const EXPERIENCES = [
  {
    period: '2025.09 - 至今',
    org: '广东技术师范大学',
    role: '实验室助理',
    points: [
      '执行实验室日常安全巡查与设备维护，支撑教学与科研需求，设备完好率 100%',
      '协助老师准备实验器材，服务学生实验课程，累计服务实验课程 20+ 场',
    ],
  },
  {
    period: '2025.07 - 2025.09',
    org: '广东施飞科技创新有限公司',
    role: '无人机航测数据采集实习生',
    points: [
      '操控无人机完成正射影像采集，独立完成 10+ 区域高程点采集及数据记录工作',
      '协助完成航测数据校验、归档，支撑后续 GIS 系统建模与测绘工作，数据准确率 100%',
    ],
  },
  {
    period: '2024.09 - 至今',
    org: '广师之翼节能车队',
    role: '车身组 / 新闻组成员',
    points: [
      '负责原型车与概念车碳纤维车壳制作及整车涂装，运用抽真空技术成型，车身减重 5%',
      '运用 CFD 软件进行车身流体力学仿真，优化外形设计，最终车身风阻系数低至 0.165',
      '运营车队微信公众号等宣传平台，独立撰写并发布推文 10+ 篇，平均阅读量 2000+',
      '随队获得 2025 壳牌汽车环保马拉松亚太与中东赛概念车组第五名、2024 壳牌中国赛概念车组冠军等多项荣誉',
    ],
  },
  {
    period: '2024.09 - 至今',
    org: '低空领航社',
    role: '航测部部长',
    points: [
      '带领团队参加全国大学生测绘技能竞赛，分工训练数据采集、图像处理等模块，团队竞赛成绩提升 30%',
      '组织内部航测技术培训 5+ 场，提升团队整体数据处理效率，培训覆盖 50+ 人次',
      '主导校园三维模型宣传视频制作，完成无人机航拍、数据处理及视频剪辑全流程，线上播放量 5000+ 次',
    ],
  },
]

export default function Experience() {
  return (
    <section id="experience" className="experience-section section">
      <div className="container">
        <h2 className="section-title">经历</h2>
        <p className="section-subtitle">从课堂到赛场，从校园到企业</p>

        <div className="timeline">
          {EXPERIENCES.map((exp, idx) => (
            <div key={idx} className="timeline-item">
              <div className="timeline-dot" />
              <div className="timeline-card">
                <span className="timeline-period">{exp.period}</span>
                <h3 className="timeline-org">{exp.org}</h3>
                <p className="timeline-role">{exp.role}</p>
                <ul className="timeline-points">
                  {exp.points.map((p, i) => (
                    <li key={i}>{p}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
