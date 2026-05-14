import './Contact.css'

export default function Contact() {
  return (
    <section id="contact" className="contact-section section">
      <div className="container">
        <h2 className="section-title">联系我</h2>
        <p className="section-subtitle">期待与你的交流与合作</p>

        <div className="contact-grid">
          <a href="tel:13592869610" className="contact-card">
            <div className="contact-icon">📞</div>
            <div className="contact-label">手机</div>
            <div className="contact-value">13592869610</div>
          </a>

          <a href="mailto:3814415832@qq.com" className="contact-card">
            <div className="contact-icon">📧</div>
            <div className="contact-label">邮箱</div>
            <div className="contact-value">3814415832@qq.com</div>
          </a>

          <div className="contact-card">
            <div className="contact-icon">🎓</div>
            <div className="contact-label">学校</div>
            <div className="contact-value">广东技术师范大学</div>
          </div>

          <div className="contact-card">
            <div className="contact-icon">📍</div>
            <div className="contact-label">专业</div>
            <div className="contact-value">车辆工程 / 无人机飞行与应用</div>
          </div>
        </div>
      </div>
    </section>
  )
}
