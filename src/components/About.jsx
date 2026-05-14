import './About.css'

export default function About() {
  return (
    <section id="about" className="about-section section">
      <div className="container">
        <h2 className="section-title">关于我</h2>
        <p className="section-subtitle">一名热爱汽车与无人机技术的工科学子</p>

        <div className="about-grid">
          <div className="about-card">
            <div className="about-icon">🎓</div>
            <h3>教育背景</h3>
            <ul>
              <li><strong>广东技术师范大学</strong></li>
              <li>车辆工程 / 无人机飞行与应用（微专业）</li>
              <li>2023.9 - 至今</li>
              <li>综测排名 3/37</li>
              <li>GPA 4.2（专业前 8%）</li>
            </ul>
          </div>

          <div className="about-card">
            <div className="about-icon">📚</div>
            <h3>主修课程</h3>
            <div className="course-tags">
              <span>汽车构造</span>
              <span>汽车理论</span>
              <span>自动控制原理</span>
              <span>单片机原理与应用</span>
              <span>无人驾驶环境感知技术</span>
              <span>智能图像处理</span>
              <span>机械设计基础</span>
              <span>有限元分析及应用</span>
              <span>多旋翼飞行器设计</span>
              <span>无人机飞行控制技术</span>
              <span>无人机航测技术与法规</span>
            </div>
          </div>

          <div className="about-card">
            <div className="about-icon">🎯</div>
            <h3>个人特质</h3>
            <ul>
              <li>中共预备党员，政治立场坚定</li>
              <li>动手能力突出，擅长团队协作</li>
              <li>具备碳纤维车身制作与 CFD 仿真经验</li>
              <li>持有无人机摄影测量职业技能等级证书</li>
              <li>英语六级，普通话二甲</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
