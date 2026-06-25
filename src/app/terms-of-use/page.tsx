import Link from "next/link";
import { Scale } from "lucide-react";

export default function TermsOfUse() {
  return (
    <div className="bg-surface-container-low min-h-screen py-16">
      <div className="max-w-3xl mx-auto px-margin-mobile mt-10 space-y-10">
        
        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 text-xs text-on-surface-variant/70">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <span>/</span>
          <span className="text-primary font-semibold">Terms of Use</span>
        </div>

        <div className="bg-white border border-outline-variant/30 p-8 md:p-12 space-y-8">
          <div className="border-b border-outline-variant/20 pb-6 flex items-center justify-between">
            <div>
              <h1 className="text-headline-md text-primary font-bold">Terms of Use</h1>
              <p className="text-xs text-on-surface-variant/75 mt-2">Last updated: 2025-04-10</p>
            </div>
            <Scale className="w-10 h-10 text-secondary" />
          </div>

          <div className="prose prose-sm max-w-none text-xs text-on-surface-variant leading-relaxed space-y-6">
            <div>
              <h2 className="text-sm font-bold text-primary mb-2">1. Introduction</h2>
              <p>Welcome to SS Marks (&ldquo;Company&rdquo;, &ldquo;we&rdquo;, &ldquo;our&rdquo;, &ldquo;us&rdquo;)!</p>
              <p>These Terms of Service (&ldquo;Terms&rdquo;, &ldquo;Terms of Service&rdquo;) govern your use of our website located at https://ssmarks.com (together or individually &ldquo;Service&rdquo;) operated by SS Marks.</p>
              <p>Our Privacy Policy also governs your use of our Service and explains how we collect, safeguard and disclose information that results from your use of our web pages. Your agreement with us includes these Terms and our Privacy Policy (&ldquo;Agreements&rdquo;). You acknowledge that you have read and understood Agreements, and agree to be bound of them.</p>
            </div>

            <div>
              <h2 className="text-sm font-bold text-primary mb-2">2. Communications</h2>
              <p>By using our Service, you agree to subscribe to newsletters, marketing or promotional materials and other information we may send. However, you may opt out of receiving any, or all, of these communications from us by following the unsubscribe link or by emailing at contact@ssmarks.com.</p>
            </div>

            <div>
              <h2 className="text-sm font-bold text-primary mb-2">3. Intellectual Property & Content</h2>
              <p>Content found on or through this Service are the property of SS Marks or used with permission. You may not distribute, modify, transmit, reuse, download, repost, copy, or use said Content, whether in whole or in part, for commercial purposes or for personal gain, without express advance written permission from us.</p>
            </div>

            <div>
              <h2 className="text-sm font-bold text-primary mb-2">4. Prohibited Uses</h2>
              <p>You may use Service only for lawful purposes and in accordance with Terms. You agree not to use Service:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>In any way that violates any applicable national or international law or regulation.</li>
                <li>For the purpose of exploiting, harming, or attempting to exploit or harm minors in any way by exposing them to inappropriate content.</li>
                <li>To transmit, or procure the sending of, any advertising or promotional material, including any &ldquo;junk mail&rdquo;, &ldquo;chain letter,&rdquo; &ldquo;spam,&rdquo; or any other similar solicitation.</li>
                <li>To impersonate or attempt to impersonate Company, a Company employee, another user, or any other person or entity.</li>
              </ul>
            </div>

            <div>
              <h2 className="text-sm font-bold text-primary mb-2">5. Disclaimer of Warranty</h2>
              <p className="uppercase font-semibold">These services are provided by company on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis. Company makes no representations or warranties of any kind, express or implied, as to the operation of their services, or the information, content or materials included therein. You expressly agree that your use of these services, their content, and any services or items obtained from us is at your sole risk.</p>
            </div>

            <div>
              <h2 className="text-sm font-bold text-primary mb-2">6. Limitation of Liability</h2>
              <p className="uppercase font-semibold">Except as prohibited by law, you will hold us and our officers, directors, employees, and agents harmless for any indirect, punitive, special, incidental, or consequential damage, however it arises, whether in an action of contract, negligence, or other tortious action, arising out of or in connection with this agreement.</p>
            </div>

            <div>
              <h2 className="text-sm font-bold text-primary mb-2">7. Governing Law</h2>
              <p>These Terms shall be governed and construed in accordance with the laws of Chennai, Tamilnadu, India, which governing law applies to agreement without regard to its conflict of law provisions.</p>
            </div>

            <div>
              <h2 className="text-sm font-bold text-primary mb-2">8. Contact Us</h2>
              <p>Please send your feedback, comments, requests for technical support by email: contact@ssmarks.com.</p>
              <ul className="list-disc pl-5 mt-2 space-y-1">
                <li>Email: contact@ssmarks.com</li>
                <li>Call: +91 94454 26711</li>
                <li>Location: No:61/2, 1st Floor, Suguna Vilasa Sabha Complex, Near Cosmopolitan Club, Anna Salai, Chennai - 600002.</li>
              </ul>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
