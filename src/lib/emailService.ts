import nodemailer from "nodemailer";

const GMAIL_USER = process.env.GMAIL_USER || "luxurycarindia06@gmail.com";
const GMAIL_APP_PASS = (process.env.GMAIL_APP_PASS || "npbc dhcy uylt htsu").replace(/\s+/g, "");

export function getTransporter() {
  return nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: GMAIL_USER,
      pass: GMAIL_APP_PASS,
    },
  });
}

/**
 * Sends credentials and portal access email to a newly added team member
 */
export async function sendTeamMemberWelcomeEmail(data: {
  name: string;
  email: string;
  password: string;
  role: "super_admin" | "manager" | "employee";
  designation: string;
  permissions: string[];
  loginUrl?: string;
}) {
  const transporter = getTransporter();
  const portalUrl =
    data.loginUrl ||
    process.env.NEXT_PUBLIC_SITE_URL ||
    "https://stitchauraluxurymarketplace-six.vercel.app/admin";

  const roleTitle =
    data.role === "super_admin"
      ? "Super Admin"
      : data.role === "manager"
      ? "Admin / Manager"
      : "Team Member (Mini Admin)";

  const permissionsListHtml = data.permissions
    .map((p) => {
      const label = p
        .replace(/_/g, " ")
        .replace(/\b\w/g, (c) => c.toUpperCase());
      return `<li style="padding: 4px 0; color: #DFBA73;">✓ ${label}</li>`;
    })
    .join("");

  const html = `
    <!DOCTYPE html>
    <html>
    <head><meta charset="utf-8" /></head>
    <body style="margin: 0; padding: 0; background-color: #050505; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #ffffff;">
      <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #050505; padding: 40px 20px;">
        <tr>
          <td align="center">
            <table width="600" cellpadding="0" cellspacing="0" style="background-color: #0d0d0d; border: 1px solid rgba(223, 186, 115, 0.3); border-radius: 20px; overflow: hidden; box-shadow: 0 10px 40px rgba(0,0,0,0.8);">
              <!-- Gold Header Ribbon -->
              <tr>
                <td style="background: linear-gradient(90deg, #DFBA73, #FFF3B0, #C29339); padding: 18px 30px; text-align: center;">
                  <span style="color: #000000; font-size: 11px; font-weight: 800; letter-spacing: 3px; text-transform: uppercase;">
                    LUXURY CAR INDIA • TEAM PORTAL ACCESS
                  </span>
                </td>
              </tr>

              <!-- Main Body -->
              <tr>
                <td style="padding: 36px 36px 20px 36px;">
                  <h1 style="color: #ffffff; font-size: 22px; margin: 0 0 10px 0; font-weight: 700;">
                    Welcome to the Team, <span style="color: #DFBA73;">${data.name}</span>!
                  </h1>
                  <p style="color: #aaaaaa; font-size: 14px; line-height: 1.6; margin: 0 0 24px 0;">
                    You have been provisioned official access to the <strong>Luxury Car India Administrative Command Center</strong>. Your account has been configured with role-based operational permissions.
                  </p>

                  <!-- Account Details Box -->
                  <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #141414; border: 1px solid rgba(255,255,255,0.08); border-radius: 12px; margin-bottom: 24px;">
                    <tr>
                      <td style="padding: 20px;">
                        <table width="100%" cellpadding="6" cellspacing="0" style="font-size: 13px;">
                          <tr>
                            <td width="35%" style="color: #888888; text-transform: uppercase; font-size: 10px; letter-spacing: 1.5px; font-weight: 700;">Designation:</td>
                            <td style="color: #ffffff; font-weight: 600;">${data.designation} (${roleTitle})</td>
                          </tr>
                          <tr>
                            <td style="color: #888888; text-transform: uppercase; font-size: 10px; letter-spacing: 1.5px; font-weight: 700;">Login ID (Gmail):</td>
                            <td style="color: #DFBA73; font-weight: 700; font-family: monospace; font-size: 14px;">${data.email}</td>
                          </tr>
                          <tr>
                            <td style="color: #888888; text-transform: uppercase; font-size: 10px; letter-spacing: 1.5px; font-weight: 700;">Temporary Password:</td>
                            <td style="color: #ffffff; font-weight: 700; font-family: monospace; font-size: 14px; background: rgba(223, 186, 115, 0.1); padding: 4px 8px; border-radius: 6px; display: inline-block;">${data.password}</td>
                          </tr>
                        </table>
                      </td>
                    </tr>
                  </table>

                  <!-- Permissions List -->
                  <div style="margin-bottom: 28px;">
                    <h3 style="color: #ffffff; font-size: 12px; text-transform: uppercase; letter-spacing: 2px; margin: 0 0 10px 0;">
                      Assigned Portal Capabilities:
                    </h3>
                    <ul style="margin: 0; padding-left: 20px; font-size: 12px; line-height: 1.7; color: #cccccc;">
                      ${permissionsListHtml}
                    </ul>
                  </div>

                  <!-- CTA Login Button -->
                  <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom: 20px;">
                    <tr>
                      <td align="center">
                        <a href="${portalUrl}" style="background: linear-gradient(90deg, #DFBA73, #FFF3B0, #C29339); color: #000000; font-size: 12px; font-weight: 800; letter-spacing: 2px; text-transform: uppercase; padding: 14px 32px; border-radius: 50px; text-decoration: none; display: inline-block; box-shadow: 0 4px 20px rgba(223, 186, 115, 0.3);">
                          ACCESS PORTAL NOW →
                        </a>
                      </td>
                    </tr>
                  </table>
                  <p style="text-align: center; color: #666666; font-size: 11px; margin: 0;">
                    Direct link: <a href="${portalUrl}" style="color: #DFBA73; text-decoration: none;">${portalUrl}</a>
                  </p>
                </td>
              </tr>

              <!-- Footer -->
              <tr>
                <td style="padding: 20px 36px; background-color: #0a0a0a; border-top: 1px solid rgba(255,255,255,0.05); text-align: center;">
                  <p style="color: #555555; font-size: 11px; line-height: 1.5; margin: 0;">
                    Luxury Car India • Operational Command Center<br />
                    Confidential &amp; Proprietary System Access • Do not forward this credential email.
                  </p>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </body>
    </html>
  `;

  return transporter.sendMail({
    from: '"Luxury Car India Super Admin" <' + GMAIL_USER + ">",
    to: data.email,
    subject: `✦ Your Luxury Car India Staff Credentials (${data.designation})`,
    html,
  });
}

/**
 * Sends an instant email notification to luxurycarindia06@gmail.com when a new customer lead arrives
 */
export async function sendLeadNotificationEmail(data: {
  leadType: "rent_a_car" | "buy" | "seller" | "inspection" | "test_drive";
  name: string;
  email: string;
  phone: string;
  carName?: string;
  rentalDuration?: string;
  startDate?: string;
  city?: string;
  notes?: string;
}) {
  const transporter = getTransporter();

  const typeTitle =
    data.leadType === "rent_a_car"
      ? "🚗 RENT A LUXURY CAR"
      : data.leadType === "buy"
      ? "🏷 BUY INQUIRY"
      : data.leadType === "seller"
      ? "📋 SELLER SUBMISSION"
      : "🔍 INSPECTION REQUEST";

  const html = `
    <!DOCTYPE html>
    <html>
    <head><meta charset="utf-8" /></head>
    <body style="margin: 0; padding: 0; background-color: #050505; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #ffffff;">
      <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #050505; padding: 30px 16px;">
        <tr>
          <td align="center">
            <table width="600" cellpadding="0" cellspacing="0" style="background-color: #0d0d0d; border: 1px solid rgba(223, 186, 115, 0.4); border-radius: 16px; overflow: hidden;">
              <tr>
                <td style="background: linear-gradient(90deg, #DFBA73, #C29339); padding: 14px 24px; text-align: center;">
                  <span style="color: #000; font-weight: 800; font-size: 11px; letter-spacing: 2.5px; text-transform: uppercase;">
                    NEW CUSTOMER LEAD ALERT • ${typeTitle}
                  </span>
                </td>
              </tr>
              <tr>
                <td style="padding: 28px;">
                  <h2 style="color: #ffffff; font-size: 18px; margin: 0 0 16px 0;">
                    New Customer Submission: <span style="color: #DFBA73;">${data.name}</span>
                  </h2>

                  <table width="100%" cellpadding="8" cellspacing="0" style="font-size: 13px; background-color: #121212; border-radius: 10px; border: 1px solid rgba(255,255,255,0.06); margin-bottom: 20px;">
                    <tr>
                      <td width="30%" style="color: #777; font-weight: 600; text-transform: uppercase; font-size: 10px;">Name:</td>
                      <td style="color: #fff; font-weight: 700;">${data.name}</td>
                    </tr>
                    <tr>
                      <td style="color: #777; font-weight: 600; text-transform: uppercase; font-size: 10px;">Phone:</td>
                      <td style="color: #DFBA73; font-weight: 700; font-size: 14px;">
                        <a href="tel:${data.phone}" style="color: #DFBA73; text-decoration: none;">${data.phone}</a>
                        &nbsp;|&nbsp;
                        <a href="https://wa.me/${data.phone.replace(/[^0-9]/g, "")}" style="color: #4ade80; text-decoration: none; font-size: 11px;">WhatsApp Chat →</a>
                      </td>
                    </tr>
                    <tr>
                      <td style="color: #777; font-weight: 600; text-transform: uppercase; font-size: 10px;">Email:</td>
                      <td style="color: #fff;"><a href="mailto:${data.email}" style="color: #ffffff; text-decoration: none;">${data.email}</a></td>
                    </tr>
                    ${
                      data.carName
                        ? `<tr><td style="color: #777; font-weight: 600; text-transform: uppercase; font-size: 10px;">Vehicle:</td><td style="color: #FFF3B0; font-weight: 700;">${data.carName}</td></tr>`
                        : ""
                    }
                    ${
                      data.rentalDuration
                        ? `<tr><td style="color: #777; font-weight: 600; text-transform: uppercase; font-size: 10px;">Duration:</td><td style="color: #fff;">${data.rentalDuration}</td></tr>`
                        : ""
                    }
                    ${
                      data.startDate
                        ? `<tr><td style="color: #777; font-weight: 600; text-transform: uppercase; font-size: 10px;">Start Date:</td><td style="color: #fff;">${data.startDate}</td></tr>`
                        : ""
                    }
                    ${
                      data.city
                        ? `<tr><td style="color: #777; font-weight: 600; text-transform: uppercase; font-size: 10px;">City:</td><td style="color: #fff;">${data.city}</td></tr>`
                        : ""
                    }
                    ${
                      data.notes
                        ? `<tr><td style="color: #777; font-weight: 600; text-transform: uppercase; font-size: 10px;">Notes:</td><td style="color: #ccc; font-style: italic;">"${data.notes}"</td></tr>`
                        : ""
                    }
                  </table>

                  <p style="color: #888; font-size: 12px; line-height: 1.5; margin: 0 0 20px 0;">
                    This lead has been registered in the <strong>Super Admin &amp; Lead Management Portal</strong>. You and your assigned team can view and update its progress immediately.
                  </p>

                  <div style="text-align: center;">
                    <a href="https://stitchauraluxurymarketplace-six.vercel.app/admin" style="background: linear-gradient(90deg, #DFBA73, #C29339); color: #000; font-size: 11px; font-weight: 800; letter-spacing: 2px; text-transform: uppercase; padding: 12px 28px; border-radius: 50px; text-decoration: none; display: inline-block;">
                      OPEN LEADS IN ADMIN PANEL →
                    </a>
                  </div>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </body>
    </html>
  `;

  return transporter.sendMail({
    from: '"Luxury Car India Leads" <' + GMAIL_USER + ">",
    to: GMAIL_USER,
    replyTo: data.email,
    subject: `[NEW LEAD] ${data.name} • ${typeTitle}${data.carName ? ` - ${data.carName}` : ""}`,
    html,
  });
}

/**
 * Sends a live verification test email
 */
export async function sendTestEmail(targetRecipient: string = GMAIL_USER) {
  try {
    const transporter = getTransporter();
    const result = await transporter.sendMail({
      from: `"Luxury Car India" <${GMAIL_USER}>`,
      to: targetRecipient,
      subject: " luxurycarindia06@gmail.com - Email Integration Live Test",
      html: `
        <div style="background-color: #070707; color: #fff; padding: 30px; font-family: sans-serif; border: 1px solid #DFBA73; border-radius: 12px; max-width: 500px;">
          <h2 style="color: #DFBA73; margin: 0 0 10px 0; text-transform: uppercase;">Luxury Car India System Test</h2>
          <p style="font-size: 14px; color: #e5e5e5; line-height: 1.6;">
            Email notification dispatch system is <strong>operational and verified</strong>.
          </p>
          <div style="background: #141414; padding: 15px; border-radius: 8px; margin: 20px 0; border: 1px solid rgba(223,186,115,0.2);">
            <p style="margin: 4px 0; font-size: 12px; color: #888;"><strong>Timestamp:</strong> ${new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })} IST</p>
            <p style="margin: 4px 0; font-size: 12px; color: #888;"><strong>Sender:</strong> ${GMAIL_USER}</p>
            <p style="margin: 4px 0; font-size: 12px; color: #888;"><strong>Recipient:</strong> ${targetRecipient}</p>
            <p style="margin: 4px 0; font-size: 12px; color: #888;"><strong>Status:</strong> Active &amp; Ready for Lead &amp; Team Credential Alerts</p>
          </div>
          <p style="font-size: 11px; color: #666;">Luxury Car India &bull; Super Admin Command Center</p>
        </div>
      `,
    });
    return { success: true, messageId: result.messageId };
  } catch (error: any) {
    console.error("Test email failed:", error);
    return { success: false, error: error.message };
  }
}

