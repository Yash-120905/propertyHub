const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-content">
                <div className="footer-section">
                    <h4>About PropertyHub</h4>
                    <p>Your trusted platform for finding and listing rental properties.</p>
                </div>
                <div className="footer-section">
                    <h4>Quick Links</h4>
                    <ul>
                        <li><a href="#browse">Browse Properties</a></li>
                        <li><a href="#post">Post Property</a></li>
                        <li><a href="#help">Help Center</a></li>
                    </ul>
                </div>
                <div className="footer-section">
                    <h4>Contact</h4>
                    <p>Email: info@propertyhub.com</p>
                    <p>Phone: +91 9876543210</p>
                </div>
            </div>
            <div className="footer-bottom">
                <p>&copy; 2026 PropertyHub. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
