export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <img src="/images/logo.png" alt="University logo" />
          <h4>UNIVERSITY M'HAMED BOUGARA - BOUMERDES</h4>
        </div>

        <div>
          <h4>Responsable du CRSIC</h4>
          <ul>
            <li><p>s.grabssi@univ-boumerdes.dz</p></li>
            <li><p>administrateur de la plate forme</p></li>
            <li><p>benyahia_sadjia@univ-boumerdes.dz</p></li>
            <li><p>mhattab@univ-boumerdes.dz</p></li>
          </ul>
        </div>

        <div>
          <h4>Contact </h4>
          <ul>
            <li><a href="#">En cas de problème, veuillez nous contacter via les courriels électroniques suivants:</a></li>
            <li><p> benyahia_sadjia@univ-boumerdes.dz</p></li>
            <li><p > mhattab@univ-boumerdes.dz</p></li>
          </ul>
        </div>

        <div>
          <h4>Contact</h4>
          <p className="contact-line">Université M'hamed Bougara - Faculté des Sciences</p>
          <p>+21324795887 - +21324795204</p>
          <p className="contact-line">crsic@univ-boumerdes.dz</p>
        </div>
      </div>

      <p className="footer-bottom">
        © {new Date().getFullYear()} University M'Hamed Bougara. All rights reserved.
        <br />
        All content is the property of the university unless otherwise stated.
      </p>
    </footer>
  );
}