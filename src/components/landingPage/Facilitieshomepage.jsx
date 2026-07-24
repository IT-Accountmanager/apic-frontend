// // GatewayBanner.jsx
// import React from 'react';
// import { 
//   ArrowRight, 
//   Building2, 
//   Factory, 
//   Microscope, 
//   Users, 
//   Rocket,
//   CheckCircle,
//   Globe,
//   Zap,
//   Shield,
//   Sparkles
// } from 'lucide-react';
// import './Facilitieshomepage.css';
// import Navbar from './Navbar';
// import FacilityInfo from './FacilityInfo';
// import  CTA from './CTA';
// import Footer from'./Footer';
// import Facilities from '../../pages/Facilities.jsx'
// const GatewayBanner = () => {
//   const stats = [
//     { value: "50+", label: "Facilities" },
//     { value: "2,500+", label: "Innovators" },
//     { value: "150+", label: "Machines" },
//     { value: "12", label: "Centres" }
//   ];

//   return (
//     <>
//     <Navbar/>
//     <section className="gateway-banner">
//       {/* Background Image with Overlay */}
//       <div className="gateway-background">
//         <img
//           src="https://images.unsplash.com/photo-1581092335871-5f2b5e17cd7a?w=1600&q=80"
//           alt="Modern manufacturing facility"
//           className="gateway-bg-image"
//           loading="eager"
//         />
//         <div className="gateway-overlay"></div>
//         <div className="gateway-glow-1"></div>
//         <div className="gateway-glow-2"></div>
//       </div>

//       {/* Content */}
//       <div className="gateway-content">
//         <div className="gateway-container">
//           {/* Left Side - Text Content */}
//           <div className="gateway-left">
//             {/* Badge */}
//             <div className="gateway-badge">
//               <Sparkles size={14} className="gateway-badge-icon" />
//               <span>Innovation Gateway</span>
//             </div>

//             {/* Heading */}
//             <h1 className="gateway-heading">
//               <span className="gateway-heading-line1">Turn your facility into</span>
//               <span className="gateway-heading-line2">a gateway for innovation.</span>
//             </h1>

//             {/* Description */}
//             <p className="gateway-description">
//               APIC ProtoHub connects manufacturing facilities, innovation centres, 
//               R&D labs, universities and technology providers with innovators, 
//               startups, and industry experts.
//             </p>

//             {/* Features Grid */}
//             <div className="gateway-features-grid">
//               <div className="gateway-feature-card">
//                 <div className="gateway-feature-icon">
//                   <Factory size={18} />
//                 </div>
//                 <div>
//                   <p className="gateway-feature-title">Manufacturing</p>
//                   <p className="gateway-feature-desc">Facilities & Production</p>
//                 </div>
//               </div>

//               <div className="gateway-feature-card">
//                 <div className="gateway-feature-icon">
//                   <Microscope size={18} />
//                 </div>
//                 <div>
//                   <p className="gateway-feature-title">R&D Labs</p>
//                   <p className="gateway-feature-desc">Research & Development</p>
//                 </div>
//               </div>

//               <div className="gateway-feature-card">
//                 <div className="gateway-feature-icon">
//                   <Building2 size={18} />
//                 </div>
//                 <div>
//                   <p className="gateway-feature-title">Innovation Centres</p>
//                   <p className="gateway-feature-desc">Hubs & Ecosystems</p>
//                 </div>
//               </div>

//               <div className="gateway-feature-card">
//                 <div className="gateway-feature-icon">
//                   <Users size={18} />
//                 </div>
//                 <div>
//                   <p className="gateway-feature-title">Universities</p>
//                   <p className="gateway-feature-desc">Academia & Research</p>
//                 </div>
//               </div>
//             </div>

//             {/* CTA */}
//             <button className="gateway-cta-btn">
//               <Rocket size={18} />
//               <span>Start Your Innovation Journey</span>
//               <ArrowRight size={18} className="gateway-cta-arrow" />
//             </button>

//             {/* Stats */}
//             {/* <div className="gateway-stats">
//               {stats.map((stat, index) => (
//                 <React.Fragment key={index}>
//                   <div className="gateway-stat-item">
//                     <p className="gateway-stat-value">{stat.value}</p>
//                     <p className="gateway-stat-label">{stat.label}</p>
//                   </div>
//                   {index < stats.length - 1 && (
//                     <div className="gateway-stat-divider"></div>
//                   )}
//                 </React.Fragment>
//               ))}
//             </div> */}
//           </div>

//           {/* Right Side - Image Card */}
//           <div className="gateway-right">
//             <div className="gateway-image-card">
//               <div className="gateway-image-wrapper">
//                 <img
//                   src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&h=600&fit=crop&crop=center&auto=format&q=80"
//                   alt="Innovation facility with advanced machinery"
//                   className="gateway-right-image"
//                   loading="lazy"
//                 />
                
//                 {/* Floating Cards */}
//                 <div className="gateway-float-card card-1">
//                   <div className="gateway-float-icon">
//                     <Zap size={16} />
//                   </div>
//                   <div>
//                     <p className="gateway-float-title">Real-time</p>
//                     <p className="gateway-float-desc">Monitoring</p>
//                   </div>
//                 </div>

//                 <div className="gateway-float-card card-2">
//                   <div className="gateway-float-icon">
//                     <Shield size={16} />
//                   </div>
//                   <div>
//                     <p className="gateway-float-title">Secure</p>
//                     <p className="gateway-float-desc">Platform</p>
//                   </div>
//                 </div>

//                 <div className="gateway-float-card card-3">
//                   <div className="gateway-float-icon">
//                     <Globe size={16} />
//                   </div>
//                   <div>
//                     <p className="gateway-float-title">Global</p>
//                     <p className="gateway-float-desc">Network</p>
//                   </div>
//                 </div>

//                 {/* Trust Badge */}
//                 <div className="gateway-trust-badge">
//                   <div className="gateway-trust-avatars">
//                     <div className="gt-avatar">A</div>
//                     <div className="gt-avatar">B</div>
//                     <div className="gt-avatar">C</div>
//                     <div className="gt-avatar">D</div>
//                     <div className="gt-avatar-more">+2k</div>
//                   </div>
//                   <div>
//                     <p className="gateway-trust-text">Join 2,000+ innovators</p>
//                     <p className="gateway-trust-sub">Building the future</p>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//     <FacilityInfo/>
//     <Facilities/>
//       <CTA />
//      <Footer />
//     </>
//   );
// };

// export default GatewayBanner;




// GatewayBanner.jsx
import React, { useState } from 'react';
import { 
  ArrowRight, 
  Building2, 
  Factory, 
  Microscope, 
  Users, 
  Rocket,
  CheckCircle,
  Globe,
  Zap,
  Shield,
  Sparkles,
  Mail,
  Lock,
  Eye,
  EyeOff,
  LogIn
} from 'lucide-react';
import './Facilitieshomepage.css';
import Navbar from './Navbar';
import FacilityInfo from './FacilityInfo';
import CTA from './CTA';
import Footer from './Footer';
import Facilities from '../../pages/Facilities.jsx';
import authService from '../../service/authService.jsx';

const GatewayBanner = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setIsLoading(true);

    try {
      // ✅ Only vendor login
      const response = await authService.login(identifier, password, 'vendor');
      console.log("Vendor login response:", response);

      if (response.success) {
        setSuccess('✅ Login successful! Redirecting...');
        setTimeout(() => {
          window.location.href = '/vendor';
        }, 1500);
      } else {
        setError(response.message || "Login failed. Please try again.");
      }
    } catch (err) {
      console.error('Login error:', err);
      setError(err.message || "Login failed. Please check your credentials.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Navbar/>
      <section className="gateway-banner">
        {/* Background Image with Overlay */}
        <div className="gateway-background">
          <img
            src="https://images.unsplash.com/photo-1581092335871-5f2b5e17cd7a?w=1600&q=80"
            alt="Modern manufacturing facility"
            className="gateway-bg-image"
            loading="eager"
          />
          <div className="gateway-overlay"></div>
          <div className="gateway-glow-1"></div>
          <div className="gateway-glow-2"></div>
        </div>

        {/* Content */}
        <div className="gateway-content">
          <div className="gateway-container">
            {/* Left Side - Text Content */}
            <div className="gateway-left">
              {/* Badge */}
              <div className="gateway-badge">
                <Sparkles size={14} className="gateway-badge-icon" />
                <span>Vendor Portal</span>
              </div>

              {/* Heading */}
              <h1 className="gateway-heading">
                <span className="gateway-heading-line1">Welcome to the</span>
                <span className="gateway-heading-line2">APIC Vendor Network</span>
              </h1>

              {/* Description */}
              <p className="gateway-description">
                Connect with innovators, access prototyping requests, 
                and showcase your manufacturing capabilities.
              </p>

              {/* Features List */}
              <ul className="gateway-features-list">
                <li className="gateway-feature-item">
                  <CheckCircle size={16} className="gateway-feature-icon-green" />
                  <span>Access real-time prototyping enquiries</span>
                </li>
                <li className="gateway-feature-item">
                  <CheckCircle size={16} className="gateway-feature-icon-green" />
                  <span>Submit competitive quotations</span>
                </li>
                <li className="gateway-feature-item">
                  <CheckCircle size={16} className="gateway-feature-icon-green" />
                  <span>Showcase your facility and capabilities</span>
                </li>
                <li className="gateway-feature-item">
                  <CheckCircle size={16} className="gateway-feature-icon-green" />
                  <span>Collaborate with innovators and experts</span>
                </li>
              </ul>

              {/* Trust Badge */}
              <div className="gateway-trust-row">
                <div className="gateway-trust-avatars">
                  <div className="gt-avatar">A</div>
                  <div className="gt-avatar">B</div>
                  <div className="gt-avatar">C</div>
                  <div className="gt-avatar">D</div>
                  <div className="gt-avatar-more">+2k</div>
                </div>
                <div>
                  <p className="gateway-trust-text">Trusted by 500+ vendors</p>
                  <p className="gateway-trust-sub">Join the network</p>
                </div>
              </div>
            </div>

            {/* Right Side - Login Form */}
            <div className="gateway-right">
              <div className="gateway-login-card">
                <div className="gateway-login-header">
                  <div className="gateway-login-icon">
                    <Building2 size={24} />
                  </div>
                  <h2 className="gateway-login-title">Vendor Sign In</h2>
                  <p className="gateway-login-subtitle">Access your vendor dashboard</p>
                </div>

                {error && (
                  <div className="gateway-login-error">
                    {error}
                  </div>
                )}

                {success && (
                  <div className="gateway-login-success">
                    {success}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="gateway-login-form">
                  <div className="gateway-form-group">
                    <label className="gateway-form-label">
                      <Mail size={14} />
                      Email Address
                    </label>
                    <div className="gateway-input-wrapper">
                      <Mail size={16} className="gateway-input-icon" />
                      <input
                        type="email"
                        className="gateway-form-input"
                        placeholder="vendor@company.com"
                        value={identifier}
                        onChange={(e) => setIdentifier(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="gateway-form-group">
                    <label className="gateway-form-label">
                      <Lock size={14} />
                      Password
                    </label>
                    <div className="gateway-input-wrapper">
                      <Lock size={16} className="gateway-input-icon" />
                      <input
                        type={showPassword ? 'text' : 'password'}
                        className="gateway-form-input"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                      />
                      <button
                        type="button"
                        className="gateway-password-toggle"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                  </div>

                  <div className="gateway-form-options">
                    <label className="gateway-checkbox-label">
                      <input
                        type="checkbox"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        className="gateway-checkbox"
                      />
                      <span>Remember me</span>
                    </label>
                    <a href="#" className="gateway-forgot-link">Forgot password?</a>
                  </div>

                  <button
                    type="submit"
                    className="gateway-login-btn"
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <>
                        <span className="gateway-spinner"></span>
                        Signing in...
                      </>
                    ) : (
                      <>
                        <LogIn size={18} />
                        Sign In
                        <ArrowRight size={16} className="gateway-btn-arrow" />
                      </>
                    )}
                  </button>

                  <p className="gateway-signup-link">
                    Don't have a vendor account?{' '}
                    <a href="/register">Register now</a>
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
      <FacilityInfo/>
      <Facilities/>
      <CTA />
      <Footer />
    </>
  );
};

export default GatewayBanner;