export function mapApprovalEmail(email: any) {
  return {
    id: email.id,

    senderName: email.sender_name,

    senderInitials:
      email.sender_name
        ?.split(" ")
        .map((n: string) => n[0])
        .join("")
        .toUpperCase() ?? "",

    senderEmail: email.sender_email,

    subject: email.subject,

    original: "",

    summary: email.summary,

    priority: (email.priority || "normal").toLowerCase(),

    category: (email.category || "other").toLowerCase(),

    status:
      email.status === "waiting_approval"
        ? "pending"
        : email.status === "replied"
        ? "sent"
        : email.status === "rejected"
        ? "ignored"
        : email.status,

    decision: "approve",

    needsReply: true,

    confidence: 95,

    reasoning: [
      "AI classified this email for manual approval.",
    ],

    replySubject: email.reply_subject,

    replyBody: email.reply_body,

    model: "IronMind AI",

    processingMs: 0,

    processedRelative: "Just now",
  };
}