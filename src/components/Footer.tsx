import React from 'react';
import { BookOpen, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin, Heart } from 'lucide-react';

const Footer = () => {
  const socialLinks = [
    { icon: Facebook, href: '#', color: 'hover:text-blue-500' },
    { icon: Twitter, href: '#', color: 'hover:text-sky-500' },
    { icon: Instagram, href: '#', color: 'hover:text-pink-500' },
    { icon: Linkedin, href: '#', color: 'hover:text-blue-700' }
  ];

  const quickLinks = [
    'About Us', 'Our Events', 'Volunteer', 'Donate', 'Gallery', 'Contact'
  ];

  return (
    <footer className="bg-gradient-to-br from-purple-900 via-purple-800 to-pink-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">
            {/* Organization Info */}
            <div className="lg:col-span-2">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-gradient-to-r from-yellow-400 to-orange-400 p-3 rounded-full">
                  <BookOpen className="h-8 w-8 text-white" />
                </div>
                <span className="text-2xl font-bold">Akshargyaan Society</span>
              </div>
              
              <p className="text-purple-100 text-lg leading-relaxed mb-6 max-w-md">
                Empowering underprivileged children through education, community support, 
                and sustainable development programs. Together, we create brighter futures.
              </p>

              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Mail className="h-5 w-5 text-yellow-400" />
                  <span className="text-purple-100">contact@akshargyaan.org</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="h-5 w-5 text-yellow-400" />
                  <span className="text-purple-100">+91 98765 43210</span>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="h-5 w-5 text-yellow-400" />
                  <span className="text-purple-100">123 Education Lane, Learning City, India</span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-xl font-bold mb-6">Quick Links</h3>
              <ul className="space-y-3">
                {quickLinks.map((link, index) => (
                  <li key={index}>
                    <a 
                      href="#" 
                      className="text-purple-100 hover:text-yellow-400 transition-colors duration-300 flex items-center space-x-2 group"
                    >
                      <span className="w-2 h-2 bg-yellow-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                      <span>{link}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Connect With Us */}
            <div>
              <h3 className="text-xl font-bold mb-6">Connect With Us</h3>
              <p className="text-purple-100 mb-6">
                Follow our journey and stay updated with our latest activities and impact stories.
              </p>
              
              <div className="flex space-x-4 mb-6">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    className={`bg-white/10 p-3 rounded-full ${social.color} transition-all duration-300 hover:bg-white/20 hover:scale-110`}
                  >
                    <social.icon className="h-5 w-5" />
                  </a>
                ))}
              </div>

              <div className="bg-white/10 p-4 rounded-2xl">
                <h4 className="font-semibold mb-2">Stay Updated</h4>
                <p className="text-sm text-purple-100 mb-3">Subscribe to our newsletter for updates</p>
                <div className="flex">
                  <input
                    type="email"
                    placeholder="Your email"
                    className="flex-1 px-3 py-2 rounded-l-lg bg-white/20 border-0 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                  />
                  <button className="bg-gradient-to-r from-yellow-400 to-orange-400 px-4 py-2 rounded-r-lg hover:from-yellow-500 hover:to-orange-500 transition-all duration-300">
                    <Mail className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-white/20 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-purple-100 text-center md:text-left">
              © 2024 Akshargyaan Society. All rights reserved. Building futures, one child at a time.
            </p>
            
            <div className="flex items-center space-x-2 text-purple-100">
              <span>Made with</span>
              <Heart className="h-4 w-4 text-red-400 animate-pulse" />
              <span>for a better tomorrow</span>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-yellow-400 via-orange-400 to-pink-400"></div>
    </footer>
  );
};

export default Footer;