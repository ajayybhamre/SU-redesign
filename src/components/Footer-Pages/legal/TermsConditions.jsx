import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Header from "../../Header/Header";
import SEO from "../../SEO/SEO";
import seoData from "../../SEO/seoData";
import Footer from "../../Footer";
import heroImage from "../../../assets/images/IMG_0862.webp";

import {
  HiOutlineHome,
  HiChevronRight,
  HiOutlineDocumentCheck,
  HiOutlineCreditCard,
  HiOutlineScale,
  HiOutlineUserCircle,
  HiOutlineExclamationTriangle,
  HiOutlineReceiptRefund,
  HiOutlineCheckCircle,
} from "react-icons/hi2";

const sections = [
  {
    id: "general-epayment",
    num: "01",
    title: "General Terms and Conditions For E-Payment",
    icon: HiOutlineDocumentCheck,
    intro:
      "Sandip University’s rights, obligations, and undertakings shall be subject to the laws in force in India, as well as any directives/procedures of Government of India, and nothing contained in these Terms and Conditions shall be in derogation of Sandip University’s right to comply with any law enforcement agencies’ request or requirements relating to any User’s use of the website or information provided to or gathered by Sandip University with respect to such use.",
    bullets: [
      "Each User accepts and agrees that the provision of details of his/her use of the Website to regulators or police or to any other third party in order to resolve disputes or complaints which relate to the Website shall be at the absolute discretion of Sandip University.",
      "If any part of these Terms and Conditions are determined to be invalid or unenforceable pursuant to applicable law including, but not limited to, the warranty disclaimers and liability limitations set forth herein, then the invalid or unenforceable provision will be deemed superseded by a valid, enforceable provision that most closely matches the intent of the original provision and the remainder of these Terms and Conditions shall continue in effect.",
      "These Terms and Conditions constitute the entire agreement between the User and Sandip University. These Terms and Conditions supersede all prior or contemporaneous communications and proposals, whether electronic, oral, or written, between the User and Sandip University. A printed version of these Terms and Conditions and of any notice given in electronic form shall be admissible in judicial or administrative proceedings based upon or relating to these Terms and Conditions to the same extent and subject to the same conditions as other business documents and records originally generated and maintained in printed form.",
      "The entries in the books of Sandip University and/or the Payment Service Providers kept in the ordinary course of business of Sandip University and/or the Payment Service Providers with regard to transactions covered under these Terms and Conditions and matters therein appearing shall be binding on the User and shall be conclusive proof of the genuineness and accuracy of the transaction.",
      "Refund for Charge Back Transaction: In the event there is any claim for/of charge back by the User for any reason whatsoever, such User shall immediately approach Sandip University with his/her claim details and claim refund from Sandip University. Such refund (if any) shall be effected only by Sandip University via payment gateway or by means of a demand draft or such other means as Sandip University deems appropriate. No claims for refund/charge back shall be made by any User to the Payment Service Provider(s) and in the event such claim is made it shall not be entertained.",
      "In these Terms and Conditions, the term “Charge Back” shall mean approved and settled credit card or net banking purchase transaction(s) which are at any time refused, debited or charged back to merchant account (and shall also include similar debits to Payment Service Provider’s accounts, if any) by the acquiring bank or credit card company for any reason whatsoever, together with the bank fees, penalties and other charges if any incidental thereto.",
      "Refund for fraudulent/duplicate transaction(s): The User shall directly contact Sandip University for any fraudulent transaction(s) on account of misuse of Card/Bank details by a fraudulent individual/party and such issues shall be suitably addressed by Sandip University & Bank in line with their policies and rules.",
      "Server Slow Down / Session Timeout: In case the Website or Payment Service Provider’s webpage, that is linked to the Website, is experiencing any server related issues like ‘slow down’ or ‘failure’ or ‘session timeout’, the User shall, before initiating the second payment, check whether his/her Bank Account has been debited or not and accordingly resort to one of the following options:",
      "In case the Bank Account appears to be debited, ensure that he/she does not make the payment twice and immediately thereafter contact Sandip University via e-mail or any other mode of contact as provided by Sandip University to confirm payment.",
      "However, the User agrees that under no circumstances the Payment Gateway Service Provider shall be held responsible for such fraudulent/duplicate transactions and hence no claims should be raised to Payment Gateway Service Provider. Any communication received by the Payment Service Provider(s) in this regard shall not be entertained by the Payment Service Provider(s).",
    ],
  },
  {
    id: "limitation-liability",
    num: "02",
    title: "Limitation of Liability",
    icon: HiOutlineScale,
    intro:
      "Sandip University has made this Service available to the User as a matter of convenience. Sandip University expressly disclaims any claim or liability arising out of the provision of this Service. The User agrees and acknowledges that he/she shall be solely responsible for his/her conduct and that Sandip University reserves the right to terminate the rights to use of the Service immediately without giving any prior notice thereof.",
    bullets: [
      "Sandip University and/or the Payment Service Providers shall not be liable for any inaccuracy, error or delay in, or omission of (a) any data, information or message, or (b) the transmission or delivery of any such data, information or message; or (c) any loss or damage arising from or occasioned by any such inaccuracy, error, delay or omission, non-performance or interruption in any such data, information or message. Under no circumstances shall Sandip University and/or the Payment Service Providers, its employees, directors, and its third party agents involved in processing, delivering or managing the Services, be liable for any direct, indirect, incidental, special or consequential damages, or any damages whatsoever, including punitive or exemplary arising out of or in any way connected with the provision of or any inadequacy or deficiency in the provision of the Services or resulting from unauthorized access or alteration of transmissions of data or arising from suspension or termination of the Services.",
      "Sandip University and the Payment Service Provider(s) assume no liability whatsoever for any monetary or other damage suffered by the User on account of: (1) The delay, failure, interruption, or corruption of any data or other information transmitted in connection with use of the Payment Gateway or Services in connection thereto; and/or (2) Any interruption or errors in the operation of the Payment Gateway. The User shall indemnify and hold harmless the Payment Service Provider(s) and Sandip University and their respective officers, directors, agents, and employees, from any claim or demand, or actions arising out of or in connection with the utilization of the Services.",
    ],
    outro:
      "The User agrees that Sandip University or any of its employees will not be held liable by the User for any loss or damages arising from your use of, or reliance upon the information contained on the Website, or any failure to comply with these Terms and Conditions where such failure is due to circumstance beyond Sandip University’s reasonable control.",
  },
  {
    id: "card-bank-details",
    num: "03",
    title: "Debit/Credit Card, Bank Account Details",
    icon: HiOutlineCreditCard,
    intro:
      "The User agrees that the debit/credit card details provided by him/her for use of the aforesaid Service(s) must be correct and accurate and that the User shall not use a debit/credit card that is not lawfully owned by him/her or the use of which is not authorized by the lawful owner thereof. The User further agrees and undertakes to provide correct and valid debit/credit card details.",
    bullets: [
      "The User may make his/her payment (any type of school fee) to Sandip University by using a debit/credit card or through online banking account.",
      "The User warrants, agrees and confirms that when he/she initiates a payment transaction and/or issues an online payment instruction and provides his/her card/bank details:",
      "The User is fully and lawfully entitled to use such credit/debit card, bank account for such transactions.",
      "The User is responsible to ensure that the card/bank account details provided by him/her are accurate.",
      "The User is authorizing debit of the nominated card/bank account for the payment of any type of school fee.",
      "The User is responsible to ensure sufficient credit is available on the nominated card/bank account at the time of making the payment to permit the payment of the dues payable or the bill(s) selected by the User inclusive of the applicable Fee.",
    ],
  },
  {
    id: "personal-information",
    num: "04",
    title: "Personal Information",
    icon: HiOutlineUserCircle,
    intro:
      "The User agrees that, to the extent required or permitted by law, Sandip University and/or the Payment Service Provider(s) may also collect, use and disclose personal information in connection with security related or law enforcement investigations or in the course of cooperating with authorities or complying with legal requirements.",
    bullets: [
      "The User agrees that any communication sent by the User vide e-mail, shall imply release of information therein/therewith to Sandip University. The User agrees to be contacted via e-mail on such mails initiated by him/her.",
      "In addition to the information already in the possession of Sandip University and/or the Payment Service Provider(s), Sandip University may have collected similar information from the User in the past. By entering the Website the User consents to the terms of Sandip University’s information privacy policy and to our continued use of previously collected information. By submitting the User’s personal information to us, the User will be treated as having given his/her permission for the processing of the User’s personal data as set out herein.",
      "The User acknowledges and agrees that his/her information will be managed in accordance with the laws for the time in force.",
    ],
  },
  {
    id: "payment-disclaimer",
    num: "05",
    title: "Payment Gateway Disclaimer",
    icon: HiOutlineExclamationTriangle,
    intro:
      "The Service is provided in order to facilitate payment of Sandip University online. Sandip University or the Payment Service Provider(s) do not make any representation of any kind, express or implied, as to the operation of the Payment Gateway other than what is specified in the Website for this purpose. By accepting/agreeing to these Terms and Conditions, the User expressly agrees that his/her use of the aforesaid online payment Service is entirely at own risk and responsibility of the User.",
  },
  {
    id: "refund-policy",
    num: "06",
    title: "Refund Policy",
    icon: HiOutlineReceiptRefund,
    highlight: true,
    intro:
      "In case of cancellation made up to 15 days prior to the start date of the college, a 10% processing charge will be levied on the net amount before refunding. No refunds can be made for cancellations done less than 15 days prior to the College start date. All refunds will be processed after the conclusion of the Admission Process. All refunds will be made manually through cheques / DD / Banker’s Cheques and transaction costs (if any) will be borne by the payer. There will be no electronic reversal/refund of payments.",
  },
];

const TermsConditions = () => {
  return (
    <>
      <SEO {...seoData.termsConditions} />
      <Header />

      {/* HERO */}
      <section
        className="relative overflow-hidden pt-36 pb-16 md:pt-44 md:pb-20"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.62), rgba(0,0,0,0.62)), url(${heroImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="relative container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1 text-xs font-semibold uppercase tracking-[3px] text-white">
              <HiOutlineDocumentCheck className="h-4 w-4" />
              Website &amp; E-Payment Policies
            </span>
            <h1 className="mt-5 text-4xl font-bold text-white md:text-5xl">
              Sandip University Terms and Conditions
            </h1>
            <p className="mt-4 max-w-2xl text-white/85">
              Terms governing website usage, online fee payment services,
              liability limitations and refund rules at Sandip University.
            </p>
          </motion.div>
        </div>
      </section>

      {/* BREADCRUMB */}
      <div className="border-b border-gray-200 bg-gray-50 dark:border-slate-800 dark:bg-slate-900">
        <div className="container mx-auto px-4 py-4">
          <nav className="flex flex-wrap items-center gap-2 text-sm">
            <Link
              to="/"
              className="flex items-center gap-1 text-gray-500 transition-colors hover:text-red-600"
            >
              <HiOutlineHome className="h-4 w-4" />
              Home
            </Link>
            <HiChevronRight className="h-4 w-4 text-gray-400" />
            <span className="font-semibold text-red-600">
              Terms &amp; Conditions
            </span>
          </nav>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <section className="bg-gray-50 py-12 dark:bg-slate-950 md:py-16">
        <div className="container mx-auto max-w-5xl space-y-8 px-4">
          {/* APPLICABILITY CALLOUT */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="rounded-3xl border border-red-100 bg-gradient-to-br from-red-50/80 to-white p-6 shadow-sm dark:border-red-900/40 dark:from-red-950/30 dark:to-slate-900 md:p-8"
          >
            <span className="text-xs font-bold uppercase tracking-[2.5px] text-red-600 dark:text-red-400">
              Applicability (Online Payment)
            </span>
            <p className="mt-3 text-sm leading-relaxed text-gray-800 dark:text-gray-200 md:text-base">
              The Terms and Conditions contained (Online Payment) herein shall
              apply to any person (“User”) using the services of
              www.sandipuniversity.com for making payments through an online
              payment gateway service (“Service”) offered by Sandip University
              in association with concerned Bank and HDFC (“Payment Service
              Providers”) through Sandip University website i.e.
              www.sandipuniversity.com. Each User is therefore deemed to have
              read and accepted these Terms and Conditions.
            </p>
          </motion.div>

          {/* CLAUSE SECTIONS */}
          {sections.map((sec, idx) => {
            const Icon = sec.icon;
            return (
              <motion.div
                key={sec.id}
                id={sec.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
                className={`rounded-3xl border p-6 shadow-sm md:p-8 ${
                  sec.highlight
                    ? "border-amber-200 bg-amber-50/70 dark:border-amber-900/50 dark:bg-amber-950/20"
                    : "border-gray-200 bg-white dark:border-slate-800 dark:bg-slate-900"
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600 dark:bg-red-950/50 dark:text-red-400">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-red-600">
                      Section {sec.num}
                    </span>
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white md:text-2xl">
                      {sec.title}
                    </h2>
                  </div>
                </div>

                <div className="mt-5 space-y-4 text-sm leading-relaxed text-gray-600 dark:text-gray-300 md:text-base">
                  <p>{sec.intro}</p>

                  {sec.bullets && (
                    <ul className="space-y-3 rounded-2xl border border-gray-100 bg-gray-50/70 p-5 dark:border-slate-800 dark:bg-slate-800/40">
                      {sec.bullets.map((b, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2.5 text-sm leading-relaxed"
                        >
                          <HiOutlineCheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {sec.outro && <p>{sec.outro}</p>}
                </div>
              </motion.div>
            );
          })}

          {/* RELATED LEGAL LINK */}
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-gray-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <span className="text-sm text-gray-600 dark:text-gray-400">
              Want to review how we protect visitor data and cookies?
            </span>
            <Link
              to="/privacy-policy"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-red-600 hover:underline"
            >
              Read Privacy Policy
              <HiChevronRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default TermsConditions;
