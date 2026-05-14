import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p className="footer-text">
          © {new Date().getFullYear()} 周雨欣. All rights reserved.
        </p>
        <p className="footer-sub">
          广东技术师范大学 · 车辆工程 / 无人机飞行与应用
        </p>
      </div>
    </footer>
  )
}
