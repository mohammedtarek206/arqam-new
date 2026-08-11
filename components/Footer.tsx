import Link from 'next/link';
import Image from 'next/image';
import { FiMail, FiPhone, FiMapPin, FiFacebook, FiYoutube, FiInstagram } from 'react-icons/fi';
import { FaWhatsapp, FaTiktok } from 'react-icons/fa';
export default function Footer() {
  return (
    <footer className="bg-[#081629] border-t border-[#295B8E]">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="relative w-20 h-20 flex items-center justify-center shrink-0">
                <Image
                  src="/logo.png"
                  alt="Arqam Academy Logo"
                  fill
                  className="object-contain drop-shadow-xl"
                  unoptimized={true}
                />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-black text-white leading-tight" dir="ltr">Arqam Academy</span>
                <span className="text-[10px] text-primary font-bold tracking-wider mt-1" dir="ltr">Professional Training & Courses</span>
              </div>
            </div>
            <p className="text-muted text-sm leading-relaxed">
              Empowering the next generation of tech leaders through world-class education and hands-on training since 2017.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-white mb-6 text-lg">Quick Links</h3>
            <ul className="space-y-3 text-muted text-sm">
              <li><Link href="/" className="hover:text-primary hover:translate-x-1 inline-block transition-all">Home</Link></li>
              <li><Link href="/about" className="hover:text-primary hover:translate-x-1 inline-block transition-all">About Us</Link></li>
              <li><Link href="/team" className="hover:text-primary hover:translate-x-1 inline-block transition-all">Team</Link></li>
              <li><Link href="/projects" className="hover:text-primary hover:translate-x-1 inline-block transition-all">Projects</Link></li>
              <li><Link href="/media" className="hover:text-primary hover:translate-x-1 inline-block transition-all">Gallery</Link></li>
            </ul>
          </div>

          {/* About Academy */}
          <div>
            <h3 className="font-bold text-white mb-6 text-lg" dir="rtl">عن الأكاديمية</h3>
            <p className="text-muted text-sm leading-relaxed" dir="rtl">
              أكاديمية تدريب احترافية تأسست عام 2017، تقدم التدريب في مجالات البرمجة، الأمن السيبراني، الذكاء الاصطناعي، الأعمال، اللغات، التسويق الرقمي، والجرافيك.
            </p>
            <div className="flex flex-wrap gap-2 mt-6">
              <Link href="/training-courses" className="px-4 py-2 rounded-xl text-xs font-bold bg-primary text-white hover:bg-primary-dark transition-all shadow-md shadow-primary/20">
                Courses
              </Link>
              <Link href="/apply" className="px-4 py-2 rounded-xl text-xs font-bold bg-transparent text-primary border border-primary hover:bg-primary/10 transition-all">
                Apply Now
              </Link>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-bold text-white mb-6 text-lg">Contact Us</h3>
            <ul className="space-y-4 text-muted text-sm">
              <li className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <FiMail className="w-4 h-4" />
                </div>
                contact@arqamacademy.com
              </li>
              <li className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <FaWhatsapp className="w-4 h-4" />
                </div>
                <span dir="ltr">+20 10 08465861</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0 mt-1">
                  <FiMapPin className="w-4 h-4" />
                </div>
                <a href="https://l.facebook.com/l.php?u=https%3A%2F%2Fwww.bing.com%2Fmaps%2Fdefault.aspx%3Fv%3D2%26pc%3DFACEBK%26mid%3D8100%26where1%3D%25D8%25A8%25D9%2586%25D9%258A%2520%25D8%25B3%25D9%2588%25D9%258A%25D9%2581%2520-%2520%25D8%25A7%25D8%25B1%25D8%25B6%2520%25D8%25A7%25D9%2584%25D8%25AD%25D8%25B1%25D9%258A%25D9%2587%2520%25D8%25AE%25D9%2584%25D9%2581%2520%25D8%25B3%25D9%2588%25D8%25B1%2520%25D8%25A7%25D9%2584%25D8%25AC%25D8%25A7%25D9%2585%25D8%25B9%25D9%2587%2520%25D8%25A8%25D8%25AC%25D9%2588%25D8%25A7%25D8%25B1%2520%25D9%2585%25D8%25B3%25D8%25AA%25D8%25B4%25D9%2581%25D9%258A%2520%25D8%25AF%25D8%25A7%25D8%25B1%2520%25D8%25A7%25D9%2584%25D8%25B9%25D9%258A%25D9%2588%25D9%2586%252C%2520Beni%2520Suef%252C%2520Egypt%252C%252062621%26FORM%3DFBKPL1%26mkt%3Den-US%26fbclid%3DIwcGRvZgFleHRuA2FlbQIxMABicmlkETFpbkh6T3gyaVB1SEZEUjZGc3J0YwZhcHBfaWQQMjIyMDM5MTc4ODIwMDg5MgABHgBdrcwGo-iAymEp_SnP0JCsJaUHMXcR567WJb_FnC723k7nt_uyuzcAO8_I_aem_9j2mH4Y7HEfXZcM33o3kdA&h=AUAm_lZOgglAHR3uhzYpWJUc7SiShQO5WlsjhM3w4k_qMmcQR0h9b-7prkNtBLkZB1e4N-qUW_VDTAUNqUOP2-jWmgbiYZOgaejvmqxMq6H7urtc4SLQDkGclCCno6ifjvDa" target="_blank" rel="noopener noreferrer" dir="rtl" className="leading-relaxed hover:text-primary transition-colors">
                  بني سويف - ارض الحريه خلف سور الجامعه بجوار مستشفي دار العيون
                </a>
              </li>
            </ul>
            <div className="flex gap-3 mt-8">
              <a href={process.env.NEXT_PUBLIC_FACEBOOK_URL || 'https://facebook.com'} target="_blank" rel="noopener noreferrer"
                className="w-10 h-10 rounded-2xl bg-white/5 flex items-center justify-center text-muted hover:bg-[#1877F2] hover:text-white transition-all hover:-translate-y-1">
                <FiFacebook className="w-5 h-5" />
              </a>
              <a href={process.env.NEXT_PUBLIC_INSTAGRAM_URL || 'https://instagram.com'} target="_blank" rel="noopener noreferrer"
                className="w-10 h-10 rounded-2xl bg-white/5 flex items-center justify-center text-muted hover:bg-[#E4405F] hover:text-white transition-all hover:-translate-y-1">
                <FiInstagram className="w-5 h-5" />
              </a>
              <a href={process.env.NEXT_PUBLIC_TIKTOK_URL || 'https://tiktok.com'} target="_blank" rel="noopener noreferrer"
                className="w-10 h-10 rounded-2xl bg-white/5 flex items-center justify-center text-muted hover:bg-[#000000] hover:text-white transition-all hover:-translate-y-1">
                <FaTiktok className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-[#295B8E] flex flex-col md:flex-row justify-between items-center text-sm text-muted">
          <p>© {new Date().getFullYear()} <span dir="ltr" className="font-bold text-white">Arqam Academy</span>. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-primary transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
