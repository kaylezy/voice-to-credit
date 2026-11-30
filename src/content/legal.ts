export type Block =
  | { p: string }
  | { sub: string }
  | { list: string[] }
  | { steps: string[] };

export type Section = { title: string; blocks: Block[] };

export type LegalDoc = {
  title: string;
  updated?: string;
  intro?: string;
  sections: Section[];
  showContact?: boolean;
};

export const SUPPORT_EMAIL = "teamfoundry3@gmail.com";
const EFFECTIVE = "Effective 27 November 2026";

export const PRIVACY_POLICY: LegalDoc = {
  title: "Privacy Policy",
  updated: EFFECTIVE,
  intro:
    "TradePadi respects your privacy. This policy explains what information we collect, why we collect it, who we share it with and the choices you have. TradePadi helps micro and small businesses record sales, purchases, expenses and debts using voice or manual entry.",
  showContact: true,
  sections: [
    {
      title: "1. Who we are",
      blocks: [
        {
          p: `TradePadi is built by Team Foundry. For any privacy question or request, contact us at ${SUPPORT_EMAIL}.`,
        },
      ],
    },
    {
      title: "2. Information we collect",
      blocks: [
        { sub: "Account information" },
        { list: ["Your name.", "Your email address, and your phone number if you provide one.", "Login and account details."] },
        { sub: "Business information" },
        {
          list: [
            "Business name, category, location and description.",
            "Preferred language and currency.",
          ],
        },
        { sub: "Transaction information" },
        {
          list: [
            "Sales, purchases, expenses, customer receivables and supplier payables.",
            "Amounts, dates, products, quantities and optional cost prices.",
            "Payments recorded against debts, payment status and notes.",
            "Customer and supplier names that you enter.",
          ],
        },
        { sub: "Voice and AI information" },
        {
          list: [
            "Voice recordings you submit through the microphone feature.",
            "Transcripts created from those recordings.",
            "Transaction details extracted by AI, and the corrections you make.",
          ],
        },
        { sub: "Technical information" },
        {
          list: [
            "Basic device and app information, and error and activity logs needed to keep TradePadi working and secure.",
          ],
        },
      ],
    },
    {
      title: "3. Why we use your information",
      blocks: [
        {
          list: [
            "Create and manage your account and business profile.",
            "Turn your voice or typed entries into transaction records.",
            "Save and show your transaction history, balances and reports.",
            "Calculate summaries such as sales, expenses and profit estimates.",
            "Create exports and your Business Financial Profile when you ask for them.",
            "Provide support and respond to your requests.",
            "Detect errors, misuse and security problems.",
            "Improve the reliability and usability of TradePadi.",
            "Meet legal obligations.",
          ],
        },
      ],
    },
    {
      title: "4. How voice recordings are handled",
      blocks: [
        { steps: [
            "You record a transaction.",
            "The recording is sent to our speech-to-text provider to produce a transcript.",
            "The transcript is sent to our AI provider, which extracts the transaction details.",
            "You review and correct the details.",
            "Only the transaction you confirm is saved to your records.",
        ] },
        {
          p: "We keep recordings and transcripts only as long as needed to provide the service and to fix errors. You can ask about retention or deletion at any time by contacting us.",
        },
      ],
    },
    {
      title: "5. AI and automated processing",
      blocks: [
        {
          p: "TradePadi uses AI to help understand voice input and organise transaction details. AI can make mistakes, so you always review and confirm a transaction before it is saved.",
        },
        {
          p: "Your Business Financial Profile summarises the activity you recorded. It is not a credit score, and TradePadi does not make loan approval or rejection decisions.",
        },
      ],
    },
    {
      title: "6. Legal basis",
      blocks: [
        {
          p: "We process personal information in line with the Nigeria Data Protection Act 2023. Depending on the activity, we rely on: providing the service you asked for, your consent (for example, processing your voice), our legitimate interests (such as security and improving the app), and legal obligations. Where we rely on consent, you can withdraw it by contacting us.",
        },
      ],
    },
    {
      title: "7. Who we share information with",
      blocks: [
        { p: "We do not sell your personal information. We use trusted service providers to run TradePadi:" },
        {
          list: [
            "Supabase: database and sign-in.",
            "Render: hosting of our servers.",
            "Deepgram: speech-to-text for your recordings.",
            "Google (Gemini): AI that extracts transaction details from the transcript.",
            "Brevo: sending account emails.",
          ],
        },
        {
          p: "Your Business Financial Profile, exports and transaction details are shared with others only when you choose to share them, or where the law requires it.",
        },
      ],
    },
    {
      title: "8. International transfers",
      blocks: [
        {
          p: "Some providers process information outside Nigeria. When this happens, we take the steps required by Nigerian data protection law to protect your information.",
        },
      ],
    },
    {
      title: "9. How long we keep information",
      blocks: [
        {
          p: "We keep your account and transaction records while your account is active. When an account is closed, we delete or anonymise personal information unless the law requires us to keep it. Different types of information may be kept for different periods.",
        },
      ],
    },
    {
      title: "10. Security",
      blocks: [
        {
          list: [
            "Information travels between the app and our servers over encrypted connections.",
            "You sign in to your account, and each user can reach only their own business records.",
            "We limit who can access systems and we monitor for problems.",
          ],
        },
        {
          p: "Please keep your password private and tell us straight away if you think someone else has accessed your account.",
        },
      ],
    },
    {
      title: "11. Your rights",
      blocks: [
        { p: "Under applicable law you may have the right to:" },
        {
          list: [
            "Ask for a copy of your personal information.",
            "Ask us to correct inaccurate information.",
            "Ask us to delete your information where applicable.",
            "Object to, or ask us to limit, certain processing.",
            "Ask for your data in a portable format where applicable.",
            "Withdraw your consent where we rely on it.",
            "Complain to the Nigeria Data Protection Commission.",
          ],
        },
        {
          p: `To make a request, email ${SUPPORT_EMAIL}. We may need to confirm your identity first.`,
        },
      ],
    },
    {
      title: "12. Children",
      blocks: [
        {
          p: "TradePadi is for adult business owners and is not intended for children. If you believe a child's information has been submitted, please contact us.",
        },
      ],
    },
    {
      title: "13. Changes to this policy",
      blocks: [
        {
          p: "We may update this policy when our service, practices or legal obligations change. Where required, we will tell you about important changes.",
        },
      ],
    },
    {
      title: "14. Contact us",
      blocks: [{ p: `TradePadi Privacy Contact: ${SUPPORT_EMAIL}` }],
    },
  ],
};

export const TERMS: LegalDoc = {
  title: "Terms and Conditions",
  updated: EFFECTIVE,
  intro:
    "Welcome to TradePadi. By creating an account or using the app, you agree to these Terms. Please read them carefully.",
  showContact: true,
  sections: [
    {
      title: "1. About TradePadi",
      blocks: [
        {
          p: "TradePadi is a voice-first recordkeeping app for micro and small businesses. It lets you record sales, purchases, expenses, customer debts and supplier obligations by voice or manual entry, view summaries of what you recorded, and create a Basic Business Financial Profile.",
        },
      ],
    },
    {
      title: "2. Eligibility and your account",
      blocks: [
        { p: "To use TradePadi you must be at least 18 years old and you must:" },
        {
          list: [
            "Give accurate registration and business information.",
            "Keep your login details confidential.",
            "Use TradePadi only for lawful business recordkeeping.",
            "Tell us promptly if you suspect unauthorised access to your account.",
          ],
        },
        { p: "You are responsible for activity carried out through your account, as far as the law allows." },
      ],
    },
    {
      title: "3. How TradePadi works",
      blocks: [
        {
          list: [
            "Record sales, purchases and expenses.",
            "Record money owed by customers and money you owe suppliers, including partial payments.",
            "Review and manage your transaction history.",
            "View summaries and trends based on what you recorded.",
            "Export reports and create your Business Financial Profile.",
          ],
        },
        { p: "Some features need an internet connection." },
      ],
    },
    {
      title: "4. Voice recording and AI",
      blocks: [
        {
          p: "TradePadi uses voice-processing and AI to turn spoken transactions into structured records. AI can make mistakes, including wrong amounts, names, quantities, dates or transaction types. You must review and confirm or correct the details before a transaction is saved. We do not guarantee that AI output will always be accurate.",
        },
        { p: "Voice recordings are handled as described in our Privacy Policy." },
      ],
    },
    {
      title: "5. Accuracy of your records and profit figures",
      blocks: [
        {
          p: "TradePadi does not verify the transactions you enter. You are responsible for reviewing your records and correcting mistakes.",
        },
        {
          p: "Profit figures depend on what you record. Gross profit is calculated from sales that have a cost price. Sales without a cost price are not included, so figures may be incomplete. Net profit is gross profit minus recorded expenses. Purchases are not counted as costs of goods sold.",
        },
        {
          p: "TradePadi is not a substitute for professional accounting, tax, audit or financial advice.",
        },
      ],
    },
    {
      title: "6. Business Financial Profile",
      blocks: [
        {
          p: "The Business Financial Profile summarises the activity you recorded, such as sales, purchases, expenses, receivables and payables. It is not a credit score, a credit bureau report, a loan approval or a guarantee of financing. We do not promise that any bank or lender will accept or rely on it.",
        },
      ],
    },
    {
      title: "7. Exports and sharing",
      blocks: [
        {
          p: "You can export your records and share them. You are responsible for what you choose to share and who you share it with.",
        },
      ],
    },
    {
      title: "8. Your data and privacy",
      blocks: [
        {
          p: "How we collect, use, share and keep your information is explained in our Privacy Policy. By using TradePadi you confirm that you have had access to it.",
        },
      ],
    },
    {
      title: "9. Third-party services",
      blocks: [
        {
          p: "We rely on third-party providers for hosting, database, speech-to-text, AI and email. Their use is described in the Privacy Policy.",
        },
      ],
    },
    {
      title: "10. Acceptable use",
      blocks: [
        { p: "You must not:" },
        {
          list: [
            "Use TradePadi for unlawful activity.",
            "Try to access another user's account or records.",
            "Interfere with the security or operation of TradePadi.",
            "Upload malicious content or try to compromise the platform.",
            "Use TradePadi to deceive, defraud or misstate financial information.",
            "Misuse another person's personal information.",
          ],
        },
      ],
    },
    {
      title: "11. Service availability",
      blocks: [
        {
          p: "We aim to keep TradePadi reliable, but it may be interrupted by maintenance, connection problems, technical faults or problems with third-party services. We will make reasonable efforts to restore it. Do not rely on TradePadi as your only copy of important records; use the export feature to keep your own backups.",
        },
      ],
    },
    {
      title: "12. Suspension and closure",
      blocks: [
        {
          p: "We may restrict or suspend an account where there is reasonable evidence of unlawful activity, a security threat, misuse of the platform or a breach of these Terms. You can ask to close your account by contacting support. What happens to your information after closure is described in the Privacy Policy and by applicable law.",
        },
      ],
    },
    {
      title: "13. Ownership",
      blocks: [
        {
          p: "You own the business records you enter. TradePadi, its design and its software belong to Team Foundry. You may not copy or resell them without permission.",
        },
      ],
    },
    {
      title: "14. Disclaimers and limits of liability",
      blocks: [
        {
          p: "TradePadi is a recordkeeping tool. We do not guarantee the accuracy of AI output, the completeness of records you enter, business profitability or access to financing. To the extent the law allows, we are not responsible for losses that result from relying on AI-generated or user-entered records, from business decisions you make, or from interruptions to the service. Nothing in these Terms limits liability that cannot lawfully be limited under Nigerian law.",
        },
      ],
    },
    {
      title: "15. Changes to these Terms",
      blocks: [
        {
          p: "We may update these Terms when the app, the law or our operations change. Where required, we will tell you about important changes before they take effect.",
        },
      ],
    },
    {
      title: "16. Governing law",
      blocks: [
        {
          p: "These Terms are governed by the laws of the Federal Republic of Nigeria, subject to any mandatory legal requirements.",
        },
      ],
    },
    {
      title: "17. Contact",
      blocks: [{ p: `For questions, complaints or help, contact TradePadi Support at ${SUPPORT_EMAIL}.` }],
    },
  ],
};

export const HELP: LegalDoc = {
  title: "Help & Support",
  intro:
    "TradePadi helps you keep your business records organised. Record sales, purchases, expenses and debts with your voice or by typing. This guide helps you get started.",
  showContact: true,
  sections: [
    {
      title: "1. Getting started",
      blocks: [
        { sub: "How do I create an account?" },
        {
          steps: [
            "Open the TradePadi app.",
            "Choose the registration option.",
            "Enter the required details.",
            "Follow the instructions to finish registering.",
            "Set up your business profile.",
          ],
        },
        { sub: "How do I change my business details?" },
        {
          p: "Go to Settings, then Business Information. You can update your business name, category, location and description.",
        },
      ],
    },
    {
      title: "2. Recording a transaction by voice",
      blocks: [
        { sub: "How do I record a sale?" },
        {
          steps: [
            "Open the dashboard and tap the microphone button.",
            "Speak clearly about your sale.",
            "Stop the recording.",
            "Wait while TradePadi processes it.",
            "Review the details and correct anything wrong.",
            "Confirm to save the transaction.",
          ],
        },
        { p: "Example: \"I sold 20 yards of Ankara for eighty thousand naira.\"" },
        { sub: "Can I record what the goods cost me?" },
        {
          p: "Yes. For a sale you can add the cost price, either by saying it (\"I sold 3 shirts for ₦15,000, they cost me ₦10,000\") or by typing it in the Cost price field. It is optional and is used to work out your profit.",
        },
        { sub: "Can I record purchases and expenses?" },
        {
          list: [
            "\"I bought 10 bags of rice for ₦250,000.\"",
            "\"I spent ₦5,000 on transport today.\"",
          ],
        },
        { sub: "Can I record credit transactions?" },
        {
          p: "Yes. Choose Receivable (a customer owes you) or Payable (you owe a supplier). Example: \"Mama Emeka bought rice for ₦5,000 on credit.\" Check the name, amount and payment status before you confirm.",
        },
      ],
    },
    {
      title: "3. Entering a transaction manually",
      blocks: [
        {
          p: "If you prefer typing, or voice is not working, use manual entry. Fill in the type, product, amount and other details, then review and confirm.",
        },
      ],
    },
    {
      title: "4. Reviewing and correcting",
      blocks: [
        { sub: "What if TradePadi misunderstands me?" },
        {
          p: "AI can mistake words, especially with background noise or unclear amounts. Before saving, check the details and tap Edit details to fix the amount, name, quantity or anything else. Do not confirm until it is correct.",
        },
        { sub: "Can I change a transaction after saving?" },
        {
          p: "Yes. Open the transaction from your ledger and choose Edit.",
        },
      ],
    },
    {
      title: "5. Debts and part payments",
      blocks: [
        {
          list: [
            "If a customer or supplier has paid only part, choose Partially paid and enter how much has been paid so far. The balance remaining is worked out for you.",
            "To record a later payment, open the transaction and add a payment.",
            "Open Balances on the Finance screen shows what is still owed.",
          ],
        },
      ],
    },
    {
      title: "6. Your dashboard and profit",
      blocks: [
        {
          list: [
            "Totals of your recorded sales, purchases and expenses.",
            "Amounts still owed to you and amounts you still owe.",
            "Trends over the last few months.",
          ],
        },
        {
          p: "Gross profit is the money from sales that have a cost price, minus that cost. Net profit is gross profit minus your expenses. Purchases are not counted in profit. Profit shows how many of your sales have a cost price, so add cost prices to see a fuller picture.",
        },
        {
          p: "Figures depend on what you record. They are estimates, not audited accounts.",
        },
      ],
    },
    {
      title: "7. Exporting and sharing",
      blocks: [
        {
          p: "On the Finance screen, use the download button to export your records as a PDF or CSV file, and the share button to send a report by email or share it with others. Review the report before you share it.",
        },
      ],
    },
    {
      title: "8. Business Financial Profile",
      blocks: [
        {
          p: "TradePadi can summarise your recorded activity, such as sales, purchases, expenses and what is owed. It is not a credit score, a loan approval or a guarantee of financing.",
        },
      ],
    },
    {
      title: "9. Common problems",
      blocks: [
        { sub: "My microphone is not working" },
        {
          list: [
            "Check that microphone permission is allowed for TradePadi.",
            "Close and reopen the app, then try again.",
            "Use manual entry instead.",
          ],
        },
        { sub: "TradePadi did not understand my transaction" },
        {
          list: [
            "Speak clearly and reduce background noise.",
            "Say the amount and the type of transaction.",
            "Check the details and edit them before saving.",
          ],
        },
        { sub: "My transaction did not save" },
        {
          list: [
            "Check your internet connection and try again.",
            "Check whether it already appears in your ledger before sending it again.",
            "The first request can take a few seconds if our server is waking up.",
            "Contact support if the problem continues.",
          ],
        },
        { sub: "My figures look wrong" },
        {
          list: [
            "Review the transactions behind the figures.",
            "Look for duplicate or missing entries.",
            "Check whether a transaction was edited or deleted.",
            "Contact support if they still look wrong.",
          ],
        },
      ],
    },
    {
      title: "10. Contact support",
      blocks: [
        { p: `Email: ${SUPPORT_EMAIL}` },
        { p: "Support hours: Monday to Saturday, 9am to 6pm." },
        { p: "Please include:" },
        {
          list: [
            "Your name and business name.",
            "A short description of the problem.",
            "The date and about what time it happened.",
            "A screenshot or error message, if you have one.",
          ],
        },
        {
          p: "Please do not send your password, PIN or verification codes, or unnecessary customer financial information, by email.",
        },
      ],
    },
    {
      title: "11. Feedback",
      blocks: [
        {
          p: "Your feedback helps us improve. Email us to report a problem, suggest a feature, share your experience or ask for help with a feature. Thank you for using TradePadi. We are working to make recordkeeping simpler for Nigerian small businesses.",
        },
      ],
    },
  ],
};