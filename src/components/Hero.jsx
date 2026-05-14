import './Hero.css'

export default function Hero() {
  return (
    <section id="hero" className="hero-section">
      <div className="hero-bg" />
      <div className="container hero-content">
        <p className="hero-greeting">你好，我是</p>
        <h1 className="hero-name">周雨欣</h1>
        <p className="hero-title">
          车辆工程 / 无人机飞行与应用
          <span className="hero-badge">中共预备党员</span>
        </p>
        <p className="hero-school">广东技术师范大学 · 综测 3/37 · GPA 4.2</p>
        <p className="hero-desc">
          热爱汽车与无人机技术，专注于无人驾驶环境感知与智能图像处理。
          在壳牌汽车环保马拉松等多项国家级赛事中斩获佳绩。
        </p>
        <div className="hero-actions">
          <a href="#contact" className="btn btn-primary" onClick={(e) => {
            e.preventDefault()
            document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
          }}>
            联系我
          </a>
          <a href="#experience" className="btn btn-outline" onClick={(e) => {
            e.preventDefault()
            document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' })
          }}>
            查看经历
          </a>
        </div>
      </div>
    </section>
  )
}
