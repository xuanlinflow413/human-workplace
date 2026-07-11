import type { WorkplaceSeoPageConfig } from "@/components/WorkplaceSeoPage";

export type SupportReplyPage = { slug: string; title: string; description: string; config: WorkplaceSeoPageConfig };

export const supportReplyPages: Record<string, SupportReplyPage> = {
  'tools/email-reply-generator': {
    slug: 'tools/email-reply-generator',
    title: 'AI Email Reply Generator for Professional Responses | KindReply',
    description: 'Write kind, professional email replies for difficult work, customer, refund, follow-up, and boundary-setting conversations.',
    config: {
      eyebrow: 'AI email reply generator',
      h1: 'AI email reply generator for professional responses',
      description: 'Turn a rough message, customer note, or difficult email into a kind, clear reply that sounds professional instead of robotic.',
      primaryCta: { href: "#support-reply-tool", label: 'Try the support reply generator' },
      tool: {
        eyebrow: 'AI support reply tool',
        title: 'Generate a reply with KindReply credits',
        description: 'Paste the message you need to answer, choose the goal and tone, and generate a sendable first draft using 1 KindReply credit.',
      },
      secondaryCta: { href: '/workplace-email-templates/', label: 'Browse workplace templates' },
      cards: [
        { title: 'Professional tone', text: 'Rewrite blunt drafts into replies that are clear, warm, and easy to send.' },
        { title: 'Difficult situations', text: 'Handle rude emails, refunds, complaints, follow-ups, and polite declines.' },
        { title: 'Copy-ready structure', text: 'Start with acknowledgement, answer the real issue, and close with a next step.' },
      ],
      templates: [
        { title: 'General professional reply', body: 'Hi [Name],\n\nThanks for reaching out. I understand [briefly name the issue or request], and I appreciate you bringing it to my attention.\n\nHere is what I can do: [clear answer or next step]. If helpful, I can also [optional support].\n\nThanks again,\n[Name]' },
        { title: 'Firm but kind reply', body: 'Hi [Name],\n\nThank you for your message. I understand where you are coming from, but I am not able to [request] because [brief reason].\n\nWhat I can offer is [alternative or next step]. I hope that helps clarify the best path forward.\n\nBest,\n[Name]' },
      ],
      tips: [
        'Name the real concern in the first two lines so the recipient feels heard.',
        'Avoid over-apologizing when the answer is no; be warm, direct, and specific.',
        'Keep one clear next step at the end instead of adding multiple optional paths.',
      ],
      related: [
        { href: "/tools/customer-service-reply-generator/", label: "Customer Service Reply Generator", text: "Draft support replies for complaints, refunds, and escalations." },
        { href: "/reply-to-negative-review/", label: "Negative Review Response", text: "Respond publicly without escalating the issue." },
        { href: "/refund-response-generator/", label: "Refund Response Generator", text: "Approve, deny, or explain refund decisions clearly." },
      ],
    },
  },
  'tools/customer-service-reply-generator': {
    slug: 'tools/customer-service-reply-generator',
    title: 'Customer Service Reply Generator for Support Teams | KindReply',
    description: 'Create customer service replies for complaints, refunds, delays, cancellations, negative reviews, and escalation messages.',
    config: {
      eyebrow: 'Customer service replies',
      h1: 'Customer service reply generator',
      description: 'Draft calm, helpful customer support replies that acknowledge emotion, explain the policy, and protect trust.',
      primaryCta: { href: "#support-reply-tool", label: 'Generate a support reply' },
      tool: {
        eyebrow: 'AI support reply tool',
        title: 'Generate a reply with KindReply credits',
        description: 'Paste the message you need to answer, choose the goal and tone, and generate a sendable first draft using 1 KindReply credit.',
      },
      secondaryCta: { href: '/reply-to-negative-review/', label: 'See negative review replies' },
      cards: [
        { title: 'Acknowledge first', text: 'Show the customer you understood the problem before jumping into policy.' },
        { title: 'Set boundaries', text: 'Explain what you can and cannot do without sounding cold.' },
        { title: 'Close the loop', text: 'End with the next action, timeline, or escalation path.' },
      ],
      templates: [
        { title: 'Support complaint reply', body: 'Hi [Name],\n\nI am sorry this experience did not meet expectations. I understand how frustrating it is when [specific issue].\n\nI checked the details, and here is what we can do next: [resolution or next step]. I will also [follow-up action] so this does not get lost.\n\nThank you for giving us the chance to make this right,\n[Name]' },
        { title: 'Policy explanation reply', body: 'Hi [Name],\n\nThank you for reaching out. I understand why you are asking about [request].\n\nOur policy for this situation is [short policy], so I am not able to [unavailable option]. What I can do is [available option].\n\nBest,\n[Name]' },
      ],
      tips: [
        'Do not hide behind policy language; explain the human reason in plain English.',
        'If the customer is upset, start with the impact before the fix.',
        'Use one owner and one timeline when an issue needs follow-up.',
      ],
      related: [
        { href: "/tools/customer-service-reply-generator/", label: "Customer Service Reply Generator", text: "Draft support replies for complaints, refunds, and escalations." },
        { href: "/reply-to-negative-review/", label: "Negative Review Response", text: "Respond publicly without escalating the issue." },
        { href: "/refund-response-generator/", label: "Refund Response Generator", text: "Approve, deny, or explain refund decisions clearly." },
      ],
    },
  },
  'reply-to-rude-email': {
    slug: 'reply-to-rude-email',
    title: 'How to Reply to a Rude Email Professionally | KindReply',
    description: 'Copy professional replies to rude emails without escalating conflict, sounding defensive, or giving up your boundary.',
    config: {
      eyebrow: 'Difficult email response',
      h1: 'How to reply to a rude email professionally',
      description: 'Respond to a rude email with a steady tone, a clear boundary, and a practical next step — without matching the other person’s energy.',
      primaryCta: { href: "#support-reply-tool", label: 'Get more difficult reply templates' },
      tool: {
        eyebrow: 'AI support reply tool',
        title: 'Generate a reply with KindReply credits',
        description: 'Paste the message you need to answer, choose the goal and tone, and generate a sendable first draft using 1 KindReply credit.',
      },
      secondaryCta: { href: '/professional-email-generator/', label: 'Open professional email generator' },
      cards: [
        { title: 'Pause the reaction', text: 'Do not answer the emotional tone with more emotion.' },
        { title: 'Respond to substance', text: 'Address the real question, correction, or next step.' },
        { title: 'Protect the boundary', text: 'Name what you can continue discussing and what tone you need going forward.' },
      ],
      templates: [
        { title: 'Calm professional reply', body: 'Hi [Name],\n\nI want to respond to the substance of your message and keep the conversation productive. My understanding is that the main concern is [issue].\n\nHere is where things stand: [facts]. The next step I suggest is [next step].\n\nBest,\n[Name]' },
        { title: 'Boundary-setting reply', body: 'Hi [Name],\n\nI am happy to keep working through this, but I want to keep the conversation respectful and focused on the issue.\n\nThe decision point is [issue]. My recommendation is [next step].\n\nThanks,\n[Name]' },
      ],
      tips: [
        'Remove sarcasm, labels, and explanations of your feelings before sending.',
        'Use facts and next steps, not character judgments.',
        'If the email is abusive or threatening, escalate internally instead of handling it alone.',
      ],
      related: [
        { href: "/tools/customer-service-reply-generator/", label: "Customer Service Reply Generator", text: "Draft support replies for complaints, refunds, and escalations." },
        { href: "/reply-to-negative-review/", label: "Negative Review Response", text: "Respond publicly without escalating the issue." },
        { href: "/refund-response-generator/", label: "Refund Response Generator", text: "Approve, deny, or explain refund decisions clearly." },
      ],
    },
  },
  'reply-to-negative-review': {
    slug: 'reply-to-negative-review',
    title: 'Negative Review Response Generator | KindReply',
    description: 'Write calm, professional responses to negative reviews for local businesses, SaaS teams, service providers, and support teams.',
    config: {
      eyebrow: 'Review response',
      h1: 'Negative review response generator',
      description: 'Reply to negative reviews in a way that reassures future customers, invites resolution, and avoids public arguments.',
      primaryCta: { href: "#support-reply-tool", label: 'Unlock support reply templates' },
      tool: {
        eyebrow: 'AI support reply tool',
        title: 'Assess the review before responding',
        description: 'Check risk, choose a resolution, and draft private and public-safe responses using 1 KindReply credit.',
        workbenchScenario: 'negative_review',
      },
      secondaryCta: { href: '/refund-response-generator/', label: 'Open refund response templates' },
      cards: [
        { title: 'Future buyers are reading', text: 'The public response is not only for the unhappy customer.' },
        { title: 'Take ownership', text: 'Acknowledge the experience without admitting things you cannot verify.' },
        { title: 'Move private', text: 'Invite the customer to a direct support path for details and resolution.' },
      ],
      templates: [
        { title: 'Public negative review reply', body: 'Hi [Name],\n\nThank you for sharing this feedback. I am sorry the experience did not match what you expected, and I understand how frustrating [issue] can be.\n\nWe would like to look into this and see what we can do to help. Please contact us at [support contact] with [order/account detail], and we will review it promptly.\n\nThank you,\n[Business]' },
        { title: 'Service recovery reply', body: 'Hi [Name],\n\nI am sorry for the trouble here. This is not the experience we want customers to have.\n\nWe are reviewing what happened and would appreciate the chance to make it right. Please reach us at [contact] so we can connect this review to your visit or order.\n\nBest,\n[Business]' },
      ],
      tips: [
        'Never argue point-by-point with a reviewer in public.',
        'Avoid copy-pasting the same apology on every review; mention one specific issue.',
        'Give a real contact path, not a vague “reach out sometime.”',
      ],
      related: [
        { href: "/tools/customer-service-reply-generator/", label: "Customer Service Reply Generator", text: "Draft support replies for complaints, refunds, and escalations." },
        { href: "/reply-to-negative-review/", label: "Negative Review Response", text: "Respond publicly without escalating the issue." },
        { href: "/refund-response-generator/", label: "Refund Response Generator", text: "Approve, deny, or explain refund decisions clearly." },
      ],
    },
  },
  'refund-response-generator': {
    slug: 'refund-response-generator',
    title: 'Refund Response Generator for Customer Support | KindReply',
    description: 'Write refund approval, partial refund, refund denial, and policy explanation emails that stay clear and respectful.',
    config: {
      eyebrow: 'Refund replies',
      h1: 'Refund response generator',
      description: 'Handle refund requests with clarity and empathy, whether you are approving, denying, or offering a partial resolution.',
      primaryCta: { href: "#support-reply-tool", label: 'Generate a refund reply' },
      tool: {
        eyebrow: 'AI support reply tool',
        title: 'Review the refund case before you reply',
        description: 'Assess risk, stay inside your refund policy, and draft private and public responses using 1 KindReply credit.',
        workbenchScenario: 'refund',
      },
      secondaryCta: { href: '/tools/customer-service-reply-generator/', label: 'See customer service generator' },
      cards: [
        { title: 'Clarify the outcome', text: 'State whether the refund is approved, denied, partial, or still under review.' },
        { title: 'Explain the reason', text: 'Use short policy language customers can understand.' },
        { title: 'Offer a next step', text: 'Provide timeline, confirmation, credit, or escalation path.' },
      ],
      templates: [
        { title: 'Refund approved', body: 'Hi [Name],\n\nThanks for reaching out. We reviewed your request and approved the refund for [order/product].\n\nYou should see the refund processed to your original payment method within [timeframe]. If it does not appear by then, please let us know and we will help check the status.\n\nBest,\n[Name]' },
        { title: 'Refund not available', body: 'Hi [Name],\n\nThank you for contacting us. I understand why you are asking for a refund. After reviewing the request, we are not able to issue a refund because [short policy reason].\n\nWhat I can offer is [credit/alternative/help]. I know this may not be the answer you hoped for, but I wanted to be clear about the available options.\n\nBest,\n[Name]' },
      ],
      tips: [
        'Do not bury the refund decision at the end.',
        'If denying a refund, pair the policy with one useful alternative when possible.',
        'Include timing and payment method details when approving a refund.',
      ],
      related: [
        { href: "/tools/customer-service-reply-generator/", label: "Customer Service Reply Generator", text: "Draft support replies for complaints, refunds, and escalations." },
        { href: "/reply-to-negative-review/", label: "Negative Review Response", text: "Respond publicly without escalating the issue." },
        { href: "/refund-response-generator/", label: "Refund Response Generator", text: "Approve, deny, or explain refund decisions clearly." },
      ],
    },
  },
  'templates/apology-email': {
    slug: 'templates/apology-email',
    title: 'Apology Email Templates for Work and Customers | KindReply',
    description: 'Copy apology email templates for mistakes, delays, missed deadlines, customer issues, and professional follow-ups.',
    config: {
      eyebrow: 'Apology templates',
      h1: 'Apology email templates',
      description: 'Write apologies that take responsibility, repair trust, and move the situation forward without sounding dramatic or generic.',
      primaryCta: { href: "#support-reply-tool", label: 'Get premium apology templates' },
      tool: {
        eyebrow: 'AI support reply tool',
        title: 'Generate a reply with KindReply credits',
        description: 'Paste the message you need to answer, choose the goal and tone, and generate a sendable first draft using 1 KindReply credit.',
      },
      secondaryCta: { href: '/workplace-email-templates/', label: 'Open workplace templates' },
      cards: [
        { title: 'Own the impact', text: 'Say what happened and why it mattered.' },
        { title: 'Avoid excuses', text: 'Context can help, but it should not erase responsibility.' },
        { title: 'Repair with action', text: 'Explain what you are doing now and what changes next.' },
      ],
      templates: [
        { title: 'Work apology email', body: 'Hi [Name],\n\nI am sorry for [specific mistake or delay]. I understand this affected [impact], and I should have communicated sooner.\n\nHere is what I am doing now: [next step]. I will also [prevention step] so this does not happen again.\n\nThank you for your patience,\n[Name]' },
        { title: 'Customer apology email', body: 'Hi [Name],\n\nI am sorry for the trouble with [issue]. I understand this created frustration and took time you should not have had to spend.\n\nWe are taking care of it by [resolution]. I will follow up by [time] with [specific update].\n\nBest,\n[Name]' },
      ],
      tips: [
        'Avoid “sorry if” language. Apologize for the actual problem.',
        'Keep the fix concrete: owner, action, and timing.',
        'Do not over-promise compensation or policy exceptions you cannot provide.',
      ],
      related: [
        { href: "/tools/customer-service-reply-generator/", label: "Customer Service Reply Generator", text: "Draft support replies for complaints, refunds, and escalations." },
        { href: "/reply-to-negative-review/", label: "Negative Review Response", text: "Respond publicly without escalating the issue." },
        { href: "/refund-response-generator/", label: "Refund Response Generator", text: "Approve, deny, or explain refund decisions clearly." },
      ],
    },
  },
  'templates/follow-up-reply': {
    slug: 'templates/follow-up-reply',
    title: 'Follow-Up Reply Templates for Work and Customers | KindReply',
    description: 'Copy follow-up reply templates for no response, project updates, customer check-ins, invoices, interviews, and polite reminders.',
    config: {
      eyebrow: 'Follow-up replies',
      h1: 'Follow-up reply templates',
      description: 'Send follow-ups that are polite, specific, and easy to answer, whether you are nudging a customer, colleague, client, or hiring team.',
      primaryCta: { href: "#support-reply-tool", label: 'Unlock follow-up templates' },
      tool: {
        eyebrow: 'AI support reply tool',
        title: 'Generate a reply with KindReply credits',
        description: 'Paste the message you need to answer, choose the goal and tone, and generate a sendable first draft using 1 KindReply credit.',
      },
      secondaryCta: { href: '/follow-up-email-after-interview/', label: 'Open interview follow-up email' },
      cards: [
        { title: 'Give context', text: 'Remind them what this is about in one line.' },
        { title: 'Make it easy', text: 'Ask for one answer, file, approval, or decision.' },
        { title: 'Respect timing', text: 'Use urgency only when the timeline is truly urgent.' },
      ],
      templates: [
        { title: 'Polite follow-up', body: 'Hi [Name],\n\nI wanted to follow up on [topic/request]. When you have a moment, could you please let me know [specific question]?\n\nThis will help me [reason or next step].\n\nThanks,\n[Name]' },
        { title: 'Second follow-up', body: 'Hi [Name],\n\nJust checking back on [topic]. I know things get busy, so I wanted to bring this back to the top of your inbox.\n\nCould you send [specific item/answer] by [date] if possible?\n\nThank you,\n[Name]' },
      ],
      tips: [
        'Do not say “just following up” without explaining the decision you need.',
        'Include the original ask in the follow-up so they do not have to search.',
        'If it is the third follow-up, change the channel or close the loop politely.',
      ],
      related: [
        { href: "/tools/customer-service-reply-generator/", label: "Customer Service Reply Generator", text: "Draft support replies for complaints, refunds, and escalations." },
        { href: "/reply-to-negative-review/", label: "Negative Review Response", text: "Respond publicly without escalating the issue." },
        { href: "/refund-response-generator/", label: "Refund Response Generator", text: "Approve, deny, or explain refund decisions clearly." },
      ],
    },
  },
  'templates/decline-politely': {
    slug: 'templates/decline-politely',
    title: 'Decline Politely Email Templates | KindReply',
    description: 'Say no professionally to requests, invitations, job offers, discounts, partnerships, and customer asks without burning the relationship.',
    config: {
      eyebrow: 'Polite decline templates',
      h1: 'Decline politely email templates',
      description: 'Say no with warmth, clarity, and respect so the recipient understands the answer and the relationship stays intact.',
      primaryCta: { href: "#support-reply-tool", label: 'Get polite decline templates' },
      tool: {
        eyebrow: 'AI support reply tool',
        title: 'Generate a reply with KindReply credits',
        description: 'Paste the message you need to answer, choose the goal and tone, and generate a sendable first draft using 1 KindReply credit.',
      },
      secondaryCta: { href: '/job-offer-response-email/', label: 'Open job offer response email' },
      cards: [
        { title: 'Lead with thanks', text: 'Acknowledge the ask before saying no.' },
        { title: 'Give a short reason', text: 'You do not need a long defense; one clear reason is enough.' },
        { title: 'Offer a bridge', text: 'When appropriate, suggest timing, another resource, or a smaller yes.' },
      ],
      templates: [
        { title: 'Decline a request', body: 'Hi [Name],\n\nThank you for thinking of me for [request/opportunity]. I appreciate the invitation.\n\nI am not able to take this on right now because [brief reason]. I hope it goes well, and I appreciate you understanding.\n\nBest,\n[Name]' },
        { title: 'Decline but keep relationship', body: 'Hi [Name],\n\nThank you for reaching out. I am going to pass on this for now, but I appreciate you sharing it with me.\n\nPlease feel free to keep me in mind for [better-fit opportunity/timing] in the future.\n\nBest,\n[Name]' },
      ],
      tips: [
        'Do not soften the no so much that it sounds like a maybe.',
        'Skip excessive details that invite negotiation if the decision is final.',
        'Use “I am not able to” rather than blaming another person when possible.',
      ],
      related: [
        { href: "/tools/customer-service-reply-generator/", label: "Customer Service Reply Generator", text: "Draft support replies for complaints, refunds, and escalations." },
        { href: "/reply-to-negative-review/", label: "Negative Review Response", text: "Respond publicly without escalating the issue." },
        { href: "/refund-response-generator/", label: "Refund Response Generator", text: "Approve, deny, or explain refund decisions clearly." },
      ],
    },
  },
  'salary-negotiation-reply': {
    slug: 'salary-negotiation-reply',
    title: 'Salary Negotiation Reply Generator and Templates | KindReply',
    description: 'Write a calm, confident salary negotiation reply when an offer, raise conversation, or compensation pushback feels hard to phrase.',
    config: {
      eyebrow: 'Salary negotiation reply',
      h1: 'Write a salary negotiation reply that is confident, not awkward',
      description: 'Turn a tense compensation moment into a professional reply that names your value, asks clearly, and keeps the relationship warm.',
      primaryCta: { href: "#support-reply-tool", label: 'Generate my salary reply' },
      tool: {
        eyebrow: 'AI salary reply tool',
        title: 'Generate your salary negotiation reply',
        description: 'Paste the offer, recruiter note, or manager message. KindReply drafts a clear reply you can edit before sending.',
      },
      secondaryCta: { href: '/pricing/', label: 'Get the Workplace Reply Pack' },
      cards: [
        { title: 'Ask without flinching', text: 'Make the number, range, or request clear without sounding apologetic.' },
        { title: 'Use real leverage', text: 'Connect your ask to scope, results, market data, or competing offers.' },
        { title: 'Keep goodwill', text: 'Sound collaborative so the conversation stays open.' },
      ],
      beforeAfter: [
        { before: 'Thanks for the offer. Is there any chance you can do more?', after: 'Thank you for the offer. I am excited about the role. Based on the scope and my experience with [specific area], I was hoping we could discuss a salary closer to [target]. Is there flexibility to revisit the compensation?', note: 'The after version keeps enthusiasm while making the ask specific.' },
        { before: 'I need a raise because I have been doing more work.', after: 'Over the past [time period], my role has expanded to include [new responsibility/result]. I would like to discuss aligning my compensation with that added scope. Could we review a raise to [target/range]?', note: 'The after version ties the raise request to scope and evidence.' },
      ],
      leadMagnet: {
        title: 'Get 20 high-pressure workplace reply templates',
        description: 'Free templates for salary asks, resignations, manager feedback, customer complaints, and difficult coworkers.',
        buttonLabel: 'Get the 20 templates',
      },
      templates: [
        { title: 'Counter offer reply', body: 'Hi [Name],\n\nThank you again for the offer. I am excited about the opportunity and the problems the team is working on.\n\nBased on [market data/experience/scope], I was hoping we could discuss a salary closer to [target]. Is there flexibility in the compensation package?\n\nBest,\n[Name]' },
        { title: 'Raise discussion reply', body: 'Hi [Name],\n\nI would like to discuss compensation in light of how my responsibilities have grown around [specific scope].\n\nCould we set time to review my role, recent contributions, and a possible adjustment to [target/range]?\n\nThank you,\n[Name]' },
      ],
      tips: [
        'Lead with enthusiasm or commitment before the number so the message does not feel transactional.',
        'Name the evidence behind your ask: scope, results, market range, or competing offer.',
        'Ask for a discussion when flexibility is uncertain instead of forcing an ultimatum too early.',
      ],
      related: [
        { href: "/salary-negotiation-generator/", label: "Salary Negotiation Generator", text: "Generate a full counter offer email from offer details." },
        { href: "/salary-negotiation-email-template/", label: "Salary Negotiation Email Template", text: "Use proven salary email structures." },
        { href: "/job-offer-response-email/", label: "Job Offer Response Email", text: "Accept, negotiate, or ask for time professionally." },
      ],
    },
  },
  'resignation-reply': {
    slug: 'resignation-reply',
    title: 'Resignation Reply Generator and Templates | KindReply',
    description: 'Write professional resignation replies for managers, coworkers, handoff questions, counteroffers, and emotional goodbye messages.',
    config: {
      eyebrow: 'Resignation reply',
      h1: 'Reply to resignation moments with calm professionalism',
      description: 'Whether you are leaving, responding to a resigning teammate, or handling a counteroffer, get wording that stays respectful and clear.',
      primaryCta: { href: "#support-reply-tool", label: 'Generate my resignation reply' },
      tool: {
        eyebrow: 'AI resignation reply tool',
        title: 'Generate your resignation reply',
        description: 'Paste the message you received or the rough reply you want to send. KindReply drafts a polished version with the right tone.',
      },
      secondaryCta: { href: '/pricing/', label: 'Get the Workplace Reply Pack' },
      cards: [
        { title: 'Leave cleanly', text: 'Keep gratitude, timing, and transition details clear.' },
        { title: 'Handle pressure', text: 'Reply to counteroffers or guilt without overexplaining.' },
        { title: 'Protect relationships', text: 'Close with warmth while keeping the decision firm.' },
      ],
      beforeAfter: [
        { before: 'I am leaving and my last day is Friday. Thanks.', after: 'I wanted to let you know that I have decided to resign from my role. My last day will be [date]. I am grateful for the opportunity to work with the team and will help make the transition as smooth as possible.', note: 'The after version adds context, gratitude, and a transition signal.' },
        { before: 'Thanks for the counteroffer, but I already decided.', after: 'Thank you for taking the time to discuss a counteroffer with me. I appreciate it, but after careful thought I have decided to move forward with my resignation. I am committed to helping with the transition through [last day].', note: 'The after version is firm without sounding dismissive.' },
      ],
      leadMagnet: {
        title: 'Get 20 high-pressure workplace reply templates',
        description: 'Free templates for resignations, counteroffers, manager messages, salary asks, and difficult coworkers.',
        buttonLabel: 'Get the 20 templates',
      },
      templates: [
        { title: 'Resignation confirmation', body: 'Hi [Name],\n\nThank you for understanding. I confirm that my last working day will be [date].\n\nI will document [handoff items] and make sure [owner/team] has what they need before then.\n\nBest,\n[Name]' },
        { title: 'Reply to a resigning teammate', body: 'Hi [Name],\n\nThank you for letting me know. I appreciate the work you have done on [project/team], and I wish you the best in your next step.\n\nLet us align on [handoff item] so the transition is smooth.\n\nBest,\n[Name]' },
      ],
      tips: [
        'Do not use resignation replies to relitigate every frustration.',
        'Include dates, ownership, and handoff items so the message is operationally useful.',
        'If declining a counteroffer, thank them once and keep the decision clear.',
      ],
      related: [
        { href: "/resignation-email-writer/", label: "Resignation Email Writer", text: "Draft the full resignation note." },
        { href: "/resignation-letter-generator/", label: "Resignation Letter Generator", text: "Create a formal resignation letter." },
        { href: "/two-weeks-notice-generator/", label: "Two Weeks Notice Generator", text: "Write a clean notice message." },
      ],
    },
  },
  'customer-complaint-reply': {
    slug: 'customer-complaint-reply',
    title: 'Customer Complaint Reply Generator | KindReply',
    description: 'Respond to customer complaints with empathy, boundaries, policy clarity, and a next step that protects trust.',
    config: {
      eyebrow: 'Customer complaint reply',
      h1: 'Turn angry customer messages into calm professional replies',
      description: 'Draft customer complaint replies that acknowledge the issue, explain what you can do, and avoid making the situation worse.',
      primaryCta: { href: "#support-reply-tool", label: 'Generate my complaint reply' },
      tool: {
        eyebrow: 'AI customer complaint reply tool',
        title: 'Assess the complaint and choose a response',
        description: 'Review risk and policy constraints before drafting a private reply and a public-safe response.',
        workbenchScenario: 'complaint',
      },
      secondaryCta: { href: '/pricing/', label: 'Get the Workplace Reply Pack' },
      cards: [
        { title: 'De-escalate fast', text: 'Acknowledge frustration before explaining policy or next steps.' },
        { title: 'Protect the business', text: 'Stay helpful without promising refunds or exceptions you cannot honor.' },
        { title: 'Give one next step', text: 'Close with a clear action, owner, or timeline.' },
      ],
      beforeAfter: [
        { before: 'We are sorry but that is our policy.', after: 'I am sorry this has been frustrating. I checked the details, and our policy for this situation is [policy]. What I can do right now is [available option], and I can help with [next step] today.', note: 'The after version pairs empathy with a concrete available option.' },
        { before: 'This was not our fault. Please contact shipping.', after: 'I understand how frustrating it is when an order does not arrive as expected. The carrier currently shows [status]. I can help by [action], or you can contact [carrier] with tracking number [number] for the latest scan.', note: 'The after version avoids blame and gives a useful path.' },
      ],
      leadMagnet: {
        title: 'Get 20 high-pressure customer and workplace templates',
        description: 'Free templates for complaints, refunds, negative reviews, salary asks, and manager feedback.',
        buttonLabel: 'Get the 20 templates',
      },
      templates: [
        { title: 'Customer complaint reply', body: 'Hi [Name],\n\nI am sorry this experience did not meet expectations. I understand the main issue is [issue], and I appreciate you bringing it to us.\n\nHere is what we can do next: [resolution/next step]. I will [owner action] by [timeframe].\n\nBest,\n[Name]' },
        { title: 'Policy boundary reply', body: 'Hi [Name],\n\nThank you for explaining the situation. I understand why you are asking for [request].\n\nOur policy for this case is [policy], so I am not able to [unavailable option]. What I can offer is [available option].\n\nBest,\n[Name]' },
      ],
      tips: [
        'Use one sentence of empathy before policy language.',
        'Do not copy the same apology to every complaint; mention the actual issue.',
        'End with ownership: who does what by when.',
      ],
      related: [
        { href: "/tools/customer-service-reply-generator/", label: "Customer Service Reply Generator", text: "Draft support replies for complaints, refunds, and escalations." },
        { href: "/reply-to-negative-review/", label: "Negative Review Response", text: "Respond publicly without escalating the issue." },
        { href: "/refund-response-generator/", label: "Refund Response Generator", text: "Approve, deny, or explain refund decisions clearly." },
      ],
    },
  },
  'manager-feedback-reply': {
    slug: 'manager-feedback-reply',
    title: 'Manager Feedback Reply Generator | KindReply',
    description: 'Reply to manager feedback, performance notes, criticism, praise, or unclear expectations with a steady professional tone.',
    config: {
      eyebrow: 'Manager feedback reply',
      h1: 'Reply to manager feedback without sounding defensive',
      description: 'Use KindReply to acknowledge feedback, ask for clarity, and show ownership while keeping the conversation constructive.',
      primaryCta: { href: "#support-reply-tool", label: 'Generate my feedback reply' },
      tool: {
        eyebrow: 'AI manager feedback reply tool',
        title: 'Generate your manager feedback reply',
        description: 'Paste your manager’s note or your rough response. KindReply turns it into a calm, clear reply with the right level of ownership.',
      },
      secondaryCta: { href: '/pricing/', label: 'Get the Workplace Reply Pack' },
      cards: [
        { title: 'Acknowledge clearly', text: 'Show that you heard the feedback before explaining context.' },
        { title: 'Ask for specifics', text: 'Turn vague criticism into expectations you can act on.' },
        { title: 'Keep credibility', text: 'Avoid defensiveness while still correcting facts when needed.' },
      ],
      beforeAfter: [
        { before: 'I do not think that is fair. I worked hard on this.', after: 'Thank you for the feedback. I understand the concern is [specific issue]. I would like to share context on [fact], and I am also happy to align on what you would like to see differently next time.', note: 'The after version keeps context without opening with defensiveness.' },
        { before: 'Okay, I will do better.', after: 'Thanks for calling this out. To make sure I address it properly, could you clarify what success would look like for [area]? I will use that to adjust [next action].', note: 'The after version turns vague feedback into an actionable next step.' },
      ],
      leadMagnet: {
        title: 'Get 20 high-pressure workplace reply templates',
        description: 'Free templates for manager feedback, difficult coworkers, salary asks, resignations, and customer complaints.',
        buttonLabel: 'Get the 20 templates',
      },
      templates: [
        { title: 'Acknowledge and improve', body: 'Hi [Name],\n\nThank you for the feedback. I understand the main concern is [issue], and I appreciate you being direct about it.\n\nMy next step will be [action]. Could we also align on [success criteria] so I can make sure I am addressing the right thing?\n\nBest,\n[Name]' },
        { title: 'Clarify vague feedback', body: 'Hi [Name],\n\nThanks for sharing this. I want to make sure I understand the expectation clearly.\n\nCould you give me an example of what you would like to see for [area]? That will help me adjust my approach on [project/task].\n\nBest,\n[Name]' },
      ],
      tips: [
        'Reflect the feedback in your own words before responding with context.',
        'Ask for examples when feedback is vague, subjective, or hard to act on.',
        'Save bigger disagreements for a live conversation when tone may be misread.',
      ],
      related: [
        { href: "/difficult-conversation-email/", label: "Difficult Conversation Email", text: "Write sensitive workplace messages with less friction." },
        { href: "/how-to-tell-your-boss-you-are-overwhelmed/", label: "Tell Your Boss You Are Overwhelmed", text: "Ask for support without sounding incapable." },
        { href: "/workplace-email-templates/", label: "Workplace Email Templates", text: "Browse templates for common work moments." },
      ],
    },
  },
  'difficult-coworker-reply': {
    slug: 'difficult-coworker-reply',
    title: 'Difficult Coworker Reply Generator | KindReply',
    description: 'Write professional replies to difficult coworkers, rude messages, passive-aggressive notes, boundary issues, and collaboration friction.',
    config: {
      eyebrow: 'Difficult coworker reply',
      h1: 'Reply to a difficult coworker without escalating the drama',
      description: 'Turn a sharp, messy, or passive-aggressive workplace message into a reply that protects your boundary and keeps the work moving.',
      primaryCta: { href: "#support-reply-tool", label: 'Generate my coworker reply' },
      tool: {
        eyebrow: 'AI difficult coworker reply tool',
        title: 'Generate your difficult coworker reply',
        description: 'Paste the coworker message, choose your goal, and get a professional reply that is firm without being inflammatory.',
      },
      secondaryCta: { href: '/pricing/', label: 'Get the Workplace Reply Pack' },
      cards: [
        { title: 'Lower the temperature', text: 'Answer the work issue instead of the emotional bait.' },
        { title: 'Set boundaries', text: 'Name the behavior or process you need without attacking character.' },
        { title: 'Move to action', text: 'End with a decision, timeline, or meeting path.' },
      ],
      beforeAfter: [
        { before: 'You always dump this on me last minute.', after: 'I can help with [task], but I need more lead time to do it well. For this request, I can complete [part] by [time]. Going forward, please send these requests by [timing] when possible.', note: 'The after version sets a boundary and gives a workable option.' },
        { before: 'That is not my fault. You misunderstood.', after: 'I think we may be looking at different assumptions. My understanding was [context]. To move this forward, can we agree on [next step/owner] by [date]?', note: 'The after version avoids blame and redirects to alignment.' },
      ],
      leadMagnet: {
        title: 'Get 20 high-pressure workplace reply templates',
        description: 'Free templates for difficult coworkers, manager feedback, resignations, salary asks, and customer complaints.',
        buttonLabel: 'Get the 20 templates',
      },
      templates: [
        { title: 'Boundary with coworker', body: 'Hi [Name],\n\nI can help with [request], but I need [boundary/timing] so I can handle it properly.\n\nFor this time, I can do [available option]. Going forward, please [specific process] so we can avoid last-minute confusion.\n\nThanks,\n[Name]' },
        { title: 'Redirect tense thread', body: 'Hi [Name],\n\nI want to keep this focused on the work. My understanding is [facts]. The decision we need now is [decision].\n\nCould we agree on [next step] by [time/date]?\n\nBest,\n[Name]' },
      ],
      tips: [
        'Remove labels like lazy, rude, careless, or unprofessional before sending.',
        'State the process you need, not a judgment about the person.',
        'If the pattern repeats, document facts and involve a manager or HR path instead of debating in email.',
      ],
      related: [
        { href: "/reply-to-rude-email/", label: "Reply to a Rude Email", text: "Answer sharp messages without escalating the tone." },
        { href: "/difficult-conversation-email/", label: "Difficult Conversation Email", text: "Write sensitive workplace messages with less friction." },
        { href: "/polite-professional-email-replies/", label: "Professional Email Replies", text: "Reply politely to requests, reminders, declines, and hard messages." },
      ],
    },
  },
  'for-customer-support': {
    slug: 'for-customer-support',
    title: 'KindReply for Customer Support Teams | Reply Templates and AI Drafts',
    description: 'Use KindReply to write customer support replies for complaints, refunds, escalations, negative reviews, and difficult messages.',
    config: {
      eyebrow: 'For customer support',
      h1: 'KindReply for customer support teams',
      description: 'Give support teams calmer first drafts for high-emotion tickets: complaints, refund requests, negative reviews, escalations, and policy explanations.',
      primaryCta: { href: "#support-reply-tool", label: 'Generate a support reply' },
      tool: {
        eyebrow: 'AI support reply tool',
        title: 'Generate a reply with KindReply credits',
        description: 'Paste the message you need to answer, choose the goal and tone, and generate a sendable first draft using 1 KindReply credit.',
      },
      secondaryCta: { href: '/tools/customer-service-reply-generator/', label: 'Open customer service generator' },
      cards: [
        { title: 'Faster first drafts', text: 'Turn messy ticket context into a professional response structure.' },
        { title: 'Consistent tone', text: 'Keep replies kind, firm, and brand-safe across difficult cases.' },
        { title: 'Escalation-ready', text: 'Make it clear when a reply needs policy, manager, or billing review.' },
      ],
      templates: [
        { title: 'Support team first draft', body: 'Hi [Name],\n\nThank you for explaining what happened. I understand the main issue is [issue], and I can see why that would be frustrating.\n\nI checked [account/order/policy], and the best next step is [resolution]. I will [owner action] by [timeframe].\n\nBest,\n[Agent]' },
        { title: 'Escalation handoff', body: 'Hi [Name],\n\nThanks for your patience. I want to make sure this is reviewed properly, so I am escalating it to [team/person].\n\nThey will review [specific detail] and follow up by [timeframe]. I will keep this ticket open until we have the next update.\n\nBest,\n[Agent]' },
      ],
      tips: [
        'Use templates as first drafts, not final legal or policy decisions.',
        'Add order-specific details before sending so the reply does not feel generic.',
        'Create saved variants for refunds, delays, broken features, and angry reviews.',
      ],
      related: [
        { href: "/tools/customer-service-reply-generator/", label: "Customer Service Reply Generator", text: "Draft support replies for complaints, refunds, and escalations." },
        { href: "/reply-to-negative-review/", label: "Negative Review Response", text: "Respond publicly without escalating the issue." },
        { href: "/refund-response-generator/", label: "Refund Response Generator", text: "Approve, deny, or explain refund decisions clearly." },
      ],
    },
  },
  'for-freelancers': {
    slug: 'for-freelancers',
    title: 'KindReply for Freelancers | Client Email and Boundary Templates',
    description: 'Freelancers can use KindReply to reply to difficult clients, scope changes, late payments, revisions, project delays, and polite declines.',
    config: {
      eyebrow: 'For freelancers',
      h1: 'KindReply for freelancers',
      description: 'Write client emails that protect the relationship and the scope: late payments, revisions, unclear feedback, delays, boundaries, and polite no messages.',
      primaryCta: { href: "#support-reply-tool", label: 'Get freelancer reply templates' },
      tool: {
        eyebrow: 'AI support reply tool',
        title: 'Generate a reply with KindReply credits',
        description: 'Paste the message you need to answer, choose the goal and tone, and generate a sendable first draft using 1 KindReply credit.',
      },
      secondaryCta: { href: '/professional-email-generator/', label: 'Open professional email generator' },
      cards: [
        { title: 'Protect scope', text: 'Say what is included, what changed, and what costs extra.' },
        { title: 'Keep clients calm', text: 'Explain delays, revisions, and next steps without sounding defensive.' },
        { title: 'Ask for payment', text: 'Follow up on invoices with professional firmness.' },
      ],
      templates: [
        { title: 'Scope boundary reply', body: 'Hi [Name],\n\nThanks for sending this over. I can help with [request], but it falls outside the original scope we agreed on for [project].\n\nI can add it as an extra item for [price/timeline], or we can keep this round focused on [included work]. Which option would you prefer?\n\nBest,\n[Name]' },
        { title: 'Late payment follow-up', body: 'Hi [Name],\n\nI wanted to follow up on invoice [number], which was due on [date]. Could you let me know when payment is expected?\n\nOnce it is processed, I can continue with [next project step].\n\nThanks,\n[Name]' },
      ],
      tips: [
        'Keep money emails factual: invoice number, due date, amount, and next step.',
        'When scope expands, offer options instead of sounding annoyed.',
        'Do not apologize for reasonable boundaries.',
      ],
      related: [
        { href: "/tools/customer-service-reply-generator/", label: "Customer Service Reply Generator", text: "Draft support replies for complaints, refunds, and escalations." },
        { href: "/reply-to-negative-review/", label: "Negative Review Response", text: "Respond publicly without escalating the issue." },
        { href: "/refund-response-generator/", label: "Refund Response Generator", text: "Approve, deny, or explain refund decisions clearly." },
      ],
    },
  },
  'for-small-business': {
    slug: 'for-small-business',
    title: 'KindReply for Small Business | Customer Reply Templates',
    description: 'Small businesses can use KindReply to respond to customer complaints, refund requests, reviews, delays, cancellations, and service issues.',
    config: {
      eyebrow: 'For small business',
      h1: 'KindReply for small business replies',
      description: 'Small teams need fast, careful replies when customers are upset. KindReply helps turn stressful messages into clear customer communication.',
      primaryCta: { href: "#support-reply-tool", label: 'Generate a customer reply' },
      tool: {
        eyebrow: 'AI support reply tool',
        title: 'Generate a reply with KindReply credits',
        description: 'Paste the message you need to answer, choose the goal and tone, and generate a sendable first draft using 1 KindReply credit.',
      },
      secondaryCta: { href: '/reply-to-negative-review/', label: 'Open negative review response' },
      cards: [
        { title: 'Handle complaints', text: 'Reply quickly without sounding rushed or dismissive.' },
        { title: 'Protect reputation', text: 'Write public review responses future customers can trust.' },
        { title: 'Stay consistent', text: 'Use repeatable language for refunds, delays, cancellations, and mistakes.' },
      ],
      templates: [
        { title: 'Small business complaint reply', body: 'Hi [Name],\n\nI am sorry this happened. I understand the issue was [issue], and I appreciate you letting us know.\n\nHere is what we can do now: [resolution]. If you can send [detail], we will take care of the next step.\n\nThank you,\n[Business]' },
        { title: 'Delay update', body: 'Hi [Name],\n\nI wanted to update you on [order/service]. We are running behind because [brief reason], and I am sorry for the inconvenience.\n\nThe current expected timing is [timeframe]. I will update you again by [time] if anything changes.\n\nBest,\n[Business]' },
      ],
      tips: [
        'For public messages, write for the next customer as much as the current one.',
        'Do not promise custom exceptions unless the business can honor them.',
        'Keep a saved reply bank for the five issues that repeat every week.',
      ],
      related: [
        { href: "/tools/customer-service-reply-generator/", label: "Customer Service Reply Generator", text: "Draft support replies for complaints, refunds, and escalations." },
        { href: "/reply-to-negative-review/", label: "Negative Review Response", text: "Respond publicly without escalating the issue." },
        { href: "/refund-response-generator/", label: "Refund Response Generator", text: "Approve, deny, or explain refund decisions clearly." },
      ],
    },
  },
  'for-hr-teams': {
    slug: 'for-hr-teams',
    title: 'KindReply for HR Teams | Difficult Employee Reply Templates',
    description: 'Use KindReply to draft careful employee replies for feedback, performance issues, policy reminders, resignation responses, and emotionally charged workplace moments.',
    config: {
      eyebrow: 'For HR teams',
      h1: 'KindReply for HR and people teams',
      description: 'Give HR, people ops, and team leads calmer first drafts for performance feedback, policy reminders, resignation replies, and difficult employee conversations.',
      primaryCta: { href: "#support-reply-tool", label: 'Generate an HR reply' },
      tool: {
        eyebrow: 'AI workplace reply tool',
        title: 'Generate a reply with KindReply credits',
        description: 'Paste the message you need to answer, choose the goal and tone, and generate a sendable first draft using 1 KindReply credit.',
      },
      secondaryCta: { href: '/manager-feedback-reply/', label: 'Open manager feedback reply page' },
      cards: [
        { title: 'Lower emotional heat', text: 'Respond to tense situations with clarity before a thread spirals.' },
        { title: 'Protect trust', text: 'Keep people-facing language professional, respectful, and consistent.' },
        { title: 'Support managers', text: 'Give managers a safer first draft for hard conversations they avoid.' },
      ],
      templates: [
        { title: 'Performance feedback follow-up', body: 'Hi [Name],\n\nThank you for taking the time to talk through the feedback today. I know these conversations can feel difficult, and I want to make sure the expectations are clear and manageable.\n\nThe main areas to focus on are [area 1] and [area 2]. Over the next [timeframe], the goal is to see [specific outcome]. If helpful, we can also set up [support/check-in/resource].\n\nBest,\n[Manager or HR]' },
        { title: 'Resignation response', body: 'Hi [Name],\n\nThank you for letting us know. I appreciate the work you have contributed here and wanted to confirm that we received your resignation notice.\n\nOur next steps are [handoff/offboarding details]. If there is anything you need from HR during the transition, please let us know.\n\nBest,\n[HR]' },
      ],
      tips: [
        'Keep policy and empathy in separate sentences so neither gets lost.',
        'Do not improvise legal or disciplinary language if the case needs formal review.',
        'Use saved first drafts for resignation responses, performance follow-ups, and sensitive reminders.',
      ],
      related: [
        { href: '/manager-feedback-reply/', label: 'Manager Feedback Reply', text: 'Handle criticism, missed expectations, and follow-up notes.' },
        { href: '/resignation-reply/', label: 'Resignation Reply', text: 'Respond clearly when an employee gives notice.' },
        { href: '/pricing/', label: 'Workplace Reply Pack', text: 'Start with a one-time pack before moving teams to recurring usage.' },
      ],
    },
  },
  'for-founder-comms': {
    slug: 'for-founder-comms',
    title: 'KindReply for Founder Comms | Sensitive Customer and Team Replies',
    description: 'Founders can use KindReply to answer difficult customer emails, public reviews, team tensions, apology notes, and high-stakes communication without sounding reactive.',
    config: {
      eyebrow: 'For founder comms',
      h1: 'KindReply for founders who still write the hard replies',
      description: 'When the founder still handles the hardest customer and team messages, KindReply turns reactive drafts into calmer communication that protects trust and momentum.',
      primaryCta: { href: "#support-reply-tool", label: 'Generate a founder reply' },
      tool: {
        eyebrow: 'AI workplace reply tool',
        title: 'Generate a reply with KindReply credits',
        description: 'Paste the message you need to answer, choose the goal and tone, and generate a sendable first draft using 1 KindReply credit.',
      },
      secondaryCta: { href: '/for-small-business/', label: 'See small business reply workflows' },
      cards: [
        { title: 'Protect the brand voice', text: 'Reply firmly without sounding cold, rushed, or defensive.' },
        { title: 'Save founder time', text: 'Use a strong first draft instead of rewriting stressful messages from scratch.' },
        { title: 'Handle public pressure', text: 'Answer complaints, review blowups, and sensitive team notes with more control.' },
      ],
      templates: [
        { title: 'Founder customer apology', body: 'Hi [Name],\n\nI wanted to reply personally because I understand why this experience was frustrating. You trusted us to [expectation], and we did not meet that standard here.\n\nHere is what we are doing now: [action]. I cannot promise [unavailable outcome], but I can make sure [available resolution] happens next.\n\nThank you for the direct feedback,\n[Founder]' },
        { title: 'Sensitive internal reply', body: 'Hi [Name],\n\nThanks for raising this directly. I want to respond carefully because the concern you mentioned around [issue] matters.\n\nMy read is [brief reality], and the next step I suggest is [next step]. If helpful, we can talk live and decide how to handle it in a way that is fair and clear for everyone involved.\n\nBest,\n[Founder]' },
      ],
      tips: [
        'Do not send the first emotional draft when the founder is also the escalation point.',
        'Use one clear outcome per message: clarify, apologize, deny, or ask for a next step.',
        'Save founder-only variants for public complaints, investor-adjacent notes, and internal tensions.',
      ],
      related: [
        { href: '/customer-complaint-reply/', label: 'Customer Complaint Reply', text: 'De-escalate high-emotion customer messages.' },
        { href: '/reply-to-negative-review/', label: 'Negative Review Response', text: 'Handle reputation-sensitive public replies.' },
        { href: '/pricing/', label: 'Workplace Reply Pack', text: 'Buy a one-time pack for the founder inbox before recurring usage.' },
      ],
    },
  },
  'agentic-commerce-customer-service': {
    slug: 'agentic-commerce-customer-service',
    title: 'Agentic Commerce Customer Service Replies | KindReply',
    description: 'Customer service reply templates for agentic commerce, AI shopping agents, order questions, refund boundaries, and post-purchase support.',
    config: {
      eyebrow: 'Agentic commerce support',
      h1: 'Agentic commerce customer service replies',
      description: 'AI shopping agents can create faster purchases, but customers still need clear human support when orders, refunds, subscriptions, and expectations get messy.',
      primaryCta: { href: "#support-reply-tool", label: 'Generate a support reply' },
      tool: {
        eyebrow: 'AI support reply tool',
        title: 'Generate a reply with KindReply credits',
        description: 'Paste the customer message, choose the goal and tone, and draft a sendable response using 1 KindReply credit. Static templates on this page are free.',
      },
      secondaryCta: { href: '/tools/customer-service-reply-generator/', label: 'Open customer service generator' },
      cards: [
        { title: 'Agent-assisted orders', text: 'Explain what happened when a customer, AI shopping agent, or automation submitted the wrong item, address, or preference.' },
        { title: 'Refund boundaries', text: 'Stay helpful while clarifying policies for mistaken purchases, duplicate orders, delayed delivery, or subscription confusion.' },
        { title: 'Trust recovery', text: 'Use transparent language when automation caused friction and the customer needs a clear next step.' },
      ],
      templates: [
        { title: 'AI-assisted order mistake', body: 'Hi [Name],\n\nThanks for reaching out. I understand the order was placed through [agent/tool/channel], and the result did not match what you expected.\n\nHere is what I can do now: [resolution or next step]. If you can confirm [detail], I will help update the order or explain the available options.\n\nThank you,\n[Name]' },
        { title: 'Agentic commerce refund boundary', body: 'Hi [Name],\n\nI understand why you are asking for a refund after [order/subscription/action]. I checked the details, and our policy for this situation is [short policy].\n\nI am not able to [unavailable option], but I can [available option]. If you would like, I can also help with [next step].\n\nBest,\n[Name]' },
      ],
      tips: [
        'Name whether the issue came from the customer, the shopping agent, or the merchant system without blaming the customer.',
        'Separate policy from empathy: acknowledge the friction first, then explain the available options.',
        'For AI-assisted purchases, ask for one verifying detail before changing an order, refund, or subscription.',
      ],
      related: [
        { href: "/tools/customer-service-reply-generator/", label: "Customer Service Reply Generator", text: "Draft support replies for complaints, refunds, and escalations." },
        { href: "/refund-response-generator/", label: "Refund Response Generator", text: "Approve, deny, or explain refund decisions clearly." },
        { href: "/for-small-business/", label: "KindReply for Small Business", text: "Use repeatable customer communication templates for small teams." },
      ],
    },
  },
};
