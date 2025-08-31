import React from 'react'

const PrivacyPolicy = () => {
    return (
        <div className="max-w-4xl mx-auto px-6 py-8 bg-white">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-4">Privacy Policy</h1>
                <p className="text-gray-600">Effective Date: August 26, 2025</p>
                <p className="text-gray-600">Last Updated: August 26, 2025</p>
            </div>

            <div className="space-y-8">
                <section>
                    <h2 className="text-2xl font-semibold text-gray-900 mb-4">1. Introduction</h2>
                    <p className="text-gray-700 mb-4">
                        Welcome to our Gym Management System. We are committed to protecting the privacy and security of gym owners, their staff, and gym members whose data is processed through our platform. This Privacy Policy explains how we collect, use, disclose, and safeguard information when you use our gym management software.
                    </p>
                    <p className="text-gray-700">
                        Our platform is designed specifically for small to medium-sized gym owners to manage memberships, track revenue, monitor membership expirations, handle payments, and streamline gym operations.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-semibold text-gray-900 mb-4">2. Information We Collect</h2>

                    <h3 className="text-xl font-medium text-gray-800 mb-3">2.1 Gym Owner Information</h3>
                    <ul className="list-disc pl-6 mb-4 text-gray-700 space-y-2">
                        <li>Business information (gym name, address, contact details)</li>
                        <li>Owner/administrator contact information</li>
                        <li>Payment and billing information</li>
                        <li>Usage data and analytics</li>
                    </ul>

                    <h3 className="text-xl font-medium text-gray-800 mb-3">2.2 Gym Member Information (Processed on Behalf of Gym Owners)</h3>
                    <ul className="list-disc pl-6 mb-4 text-gray-700 space-y-2">
                        <li>Personal details (name, phone number, email, address)</li>
                        <li>Membership information (type, duration, status, expiration dates)</li>
                        <li>Payment history and transaction records</li>
                        <li>Health and fitness information (if provided)</li>
                        <li>Emergency contact information</li>
                        <li>Photo identification (if uploaded)</li>
                        <li>Check-in/check-out logs and gym usage patterns</li>
                    </ul>

                    <h3 className="text-xl font-medium text-gray-800 mb-3">2.3 Technical Information</h3>
                    <ul className="list-disc pl-6 text-gray-700 space-y-2">
                        <li>Device information and IP addresses</li>
                        <li>Browser type and operating system</li>
                        <li>Login credentials and session data</li>
                        <li>System logs and error reports</li>
                    </ul>
                </section>

                <section>
                    <h2 className="text-2xl font-semibold text-gray-900 mb-4">3. How We Use Information</h2>
                    <ul className="list-disc pl-6 text-gray-700 space-y-2">
                        <li>Provide and maintain gym management services</li>
                        <li>Process membership registrations and renewals</li>
                        <li>Handle payment processing and billing</li>
                        <li>Send membership expiration notifications</li>
                        <li>Generate revenue reports and analytics</li>
                        <li>Track member attendance and usage</li>
                        <li>Provide customer support</li>
                        <li>Improve our software functionality</li>
                        <li>Ensure system security and prevent fraud</li>
                        <li>Comply with legal obligations</li>
                    </ul>
                </section>

                <section>
                    <h2 className="text-2xl font-semibold text-gray-900 mb-4">4. Data Sharing and Disclosure</h2>

                    <h3 className="text-xl font-medium text-gray-800 mb-3">4.1 We Do Not Sell Personal Data</h3>
                    <p className="text-gray-700 mb-4">
                        We do not sell, rent, or trade personal information to third parties for commercial purposes.
                    </p>

                    <h3 className="text-xl font-medium text-gray-800 mb-3">4.2 Limited Sharing</h3>
                    <p className="text-gray-700 mb-2">We may share information only in the following circumstances:</p>
                    <ul className="list-disc pl-6 text-gray-700 space-y-2">
                        <li>With payment processors for transaction processing</li>
                        <li>With cloud service providers for data hosting and storage</li>
                        <li>When required by law or legal process</li>
                        <li>To protect rights, property, or safety</li>
                        <li>With your explicit consent</li>
                        <li>In case of business transfer or merger (with prior notice)</li>
                    </ul>
                </section>

                <section>
                    <h2 className="text-2xl font-semibold text-gray-900 mb-4">5. Data Security</h2>
                    <ul className="list-disc pl-6 text-gray-700 space-y-2">
                        <li>Industry-standard encryption for data transmission and storage</li>
                        <li>Regular security audits and vulnerability assessments</li>
                        <li>Access controls and authentication measures</li>
                        <li>Regular data backups and disaster recovery procedures</li>
                        <li>Staff training on data protection practices</li>
                        <li>Secure payment processing compliance (PCI DSS)</li>
                    </ul>
                </section>

                <section>
                    <h2 className="text-2xl font-semibold text-gray-900 mb-4">6. Data Retention</h2>
                    <ul className="list-disc pl-6 text-gray-700 space-y-2">
                        <li>Gym member data: Retained as long as the gym owner maintains their account</li>
                        <li>Financial records: Kept for 7 years for tax and compliance purposes</li>
                        <li>System logs: Retained for 2 years for security and troubleshooting</li>
                        <li>Marketing data: Until consent is withdrawn</li>
                        <li>Account data: 30 days after account termination (unless legally required longer)</li>
                    </ul>
                </section>

                <section>
                    <h2 className="text-2xl font-semibold text-gray-900 mb-4">7. Your Rights and Choices</h2>

                    <h3 className="text-xl font-medium text-gray-800 mb-3">7.1 For Gym Owners</h3>
                    <ul className="list-disc pl-6 mb-4 text-gray-700 space-y-2">
                        <li>Access and update your business information</li>
                        <li>Export your data in a portable format</li>
                        <li>Request account deletion (subject to legal requirements)</li>
                        <li>Control marketing communications</li>
                    </ul>

                    <h3 className="text-xl font-medium text-gray-800 mb-3">7.2 For Gym Members</h3>
                    <p className="text-gray-700 mb-2">
                        As a gym member, your data is primarily controlled by your gym. However, you can:
                    </p>
                    <ul className="list-disc pl-6 text-gray-700 space-y-2">
                        <li>Request your gym to update or delete your information</li>
                        <li>Contact us directly if your gym is unresponsive</li>
                        <li>Opt-out of automated notifications (through your gym)</li>
                    </ul>
                </section>

                <section>
                    <h2 className="text-2xl font-semibold text-gray-900 mb-4">8. Cookies and Tracking</h2>
                    <p className="text-gray-700 mb-4">
                        We use cookies and similar technologies to:
                    </p>
                    <ul className="list-disc pl-6 text-gray-700 space-y-2">
                        <li>Maintain user sessions and login status</li>
                        <li>Remember user preferences and settings</li>
                        <li>Analyze usage patterns to improve our service</li>
                        <li>Ensure security and prevent fraud</li>
                    </ul>
                </section>

                <section>
                    <h2 className="text-2xl font-semibold text-gray-900 mb-4">9. International Data Transfers</h2>
                    <p className="text-gray-700">
                        Your data may be processed and stored in countries other than your own. We ensure adequate protection through appropriate safeguards, including standard contractual clauses and data processing agreements with our service providers.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-semibold text-gray-900 mb-4">10. Children's Privacy</h2>
                    <p className="text-gray-700">
                        Our services are not intended for children under 13 years of age. If a gym member is under 18, parental consent should be obtained by the gym owner before processing their data.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-semibold text-gray-900 mb-4">11. Changes to This Privacy Policy</h2>
                    <p className="text-gray-700">
                        We may update this Privacy Policy from time to time. We will notify you of any material changes by email or through our platform. Your continued use of our services after such changes constitutes acceptance of the updated policy.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-semibold text-gray-900 mb-4">12. Contact Information</h2>
                    <div className="bg-gray-50 p-6 rounded-lg">
                        <p className="text-gray-700 mb-2">
                            <strong>Data Protection Officer:</strong>
                        </p>
                        <p className="text-gray-700 mb-2">Email: privacy@yourgymapp.com</p>
                        <p className="text-gray-700 mb-2">Phone: +91-XXXX-XXX-XXX</p>
                        <p className="text-gray-700">
                            Address: [Your Company Address]
                        </p>
                    </div>
                </section>

                <section>
                    <h2 className="text-2xl font-semibold text-gray-900 mb-4">13. Compliance</h2>
                    <p className="text-gray-700">
                        This Privacy Policy is designed to comply with applicable data protection laws including the Information Technology Act, 2000 (India), GDPR (European Union), and other relevant privacy regulations. We are committed to maintaining the highest standards of data protection.
                    </p>
                </section>

                <div className="mt-8 pt-6 border-t border-gray-200">
                    <p className="text-sm text-gray-600">
                        By using our gym management system, you acknowledge that you have read, understood, and agree to be bound by this Privacy Policy.
                    </p>
                </div>
            </div>
        </div>
    )
}

export default PrivacyPolicy