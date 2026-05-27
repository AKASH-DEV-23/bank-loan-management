import { Landmark } from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="relative border-t border-white/10 overflow-hidden">
      {/* BACKGROUND */}

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,#2563eb,transparent_35%)] opacity-10" />

      <div className="max-w-7xl mx-auto px-6 py-20 relative z-10">
        <div className="grid lg:grid-cols-4 gap-12">
          {/* BRAND */}

          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="h-14 w-14 rounded-2xl bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-600/30">
                <Landmark className="h-7 w-7 text-white" />
              </div>

              <div>
                <h2 className="text-3xl font-black text-white">FINOVA LOAN</h2>

                <p className="text-slate-400 text-sm">Smart Banking Platform</p>
              </div>
            </div>

            <p className="text-slate-400 leading-relaxed max-w-sm">
              Modern loan management platform designed for customers, employees,
              and administrators with secure authentication and smart analytics.
            </p>

            {/* SOCIALS */}

            <div className="flex items-center gap-4 pt-2">
              {[FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn].map(
                (Icon, index) => (
                  <button
                    key={index}
                    className="h-11 w-11 rounded-xl border border-white/10 bg-white/5 flex items-center justify-center text-slate-400 hover:bg-blue-600 hover:text-white transition-all duration-300"
                  >
                    <Icon className="h-5 w-5" />
                  </button>
                ),
              )}
            </div>
          </div>

          {/* QUICK LINKS */}

          <div>
            <h3 className="text-xl font-bold text-white mb-6">Quick Links</h3>

            <div className="space-y-4">
              {["Home", "Features", "Loans", "About", "Contact"].map(
                (item, index) => (
                  <a
                    key={index}
                    href="#"
                    className="block text-slate-400 hover:text-blue-400 transition"
                  >
                    {item}
                  </a>
                ),
              )}
            </div>
          </div>

          {/* LOANS */}

          <div>
            <h3 className="text-xl font-bold text-white mb-6">Loan Services</h3>

            <div className="space-y-4">
              {[
                "Personal Loan",
                "Business Loan",
                "Home Loan",
                "Car Loan",
                "Education Loan",
              ].map((item, index) => (
                <a
                  key={index}
                  href="#"
                  className="block text-slate-400 hover:text-blue-400 transition"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>

          {/* CONTACT */}

          <div>
            <h3 className="text-xl font-bold text-white mb-6">Contact Us</h3>

            <div className="space-y-5 text-slate-400">
              <p>Chennai, Tamil Nadu, India</p>

              <p>support@finovaloan.com</p>

              <p>+91 9876543210</p>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-5 mt-6">
                <h4 className="text-white font-semibold mb-2">Need Help?</h4>

                <p className="text-sm text-slate-400">
                  Our support team is available 24/7 for your assistance.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM */}

        <div className="mt-20 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-5">
          <p className="text-slate-500 text-sm">
            © 2026 FINOVA LOAN. All rights reserved.
          </p>

          <div className="flex items-center gap-6 text-sm text-slate-500">
            <a href="#" className="hover:text-blue-400 transition">
              Privacy Policy
            </a>

            <a href="#" className="hover:text-blue-400 transition">
              Terms & Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
