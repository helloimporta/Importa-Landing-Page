import { projectEnquiryCopy } from '../content/contact';
import type { Locale } from '../content/landing';
import logo from '../../public/logo.jpg?inline';

const logoContentId = 'importa-logo';

export function enquiryConfirmation(locale: Locale) {
  const { receiptSubject, receiptTitle, receiptBody, receiptReply } = projectEnquiryCopy[locale];

  return {
    subject: receiptSubject,
    text: [receiptTitle, receiptBody, receiptReply, 'Importa'].join('\n\n'),
    html: `<!doctype html>
<html lang="${locale}">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${receiptSubject}</title>
  </head>
  <body style="margin:0;padding:0;background-color:#f1f1f1;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" bgcolor="#f1f1f1">
      <tr>
        <td align="center" style="padding:24px 12px;">
          <!--[if mso]><table role="presentation" width="560" cellspacing="0" cellpadding="0" border="0"><tr><td><![endif]-->
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" bgcolor="#fcfcfc" style="max-width:560px;">
            <tr>
              <td bgcolor="#292929" style="padding:20px 28px;border-top:3px solid #f32a77;">
                <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                  <tr>
                    <td><img src="cid:${logoContentId}" width="36" height="36" alt="" style="display:block;border:0;"></td>
                    <td style="padding-left:10px;color:#ffffff;font-family:Arial,Helvetica,sans-serif;font-size:20px;font-weight:bold;">Importa</td>
                  </tr>
                </table>
              </td>
            </tr>
            <tr>
              <td style="padding:32px 28px 36px;color:#292929;font-family:Arial,Helvetica,sans-serif;">
                <h1 style="margin:0 0 16px;font-size:28px;line-height:1.15;letter-spacing:-0.5px;">${receiptTitle}</h1>
                <p style="margin:0 0 24px;font-size:16px;line-height:1.6;">${receiptBody}</p>
                <p style="margin:0;padding-top:16px;border-top:1px solid #dedede;color:#555555;font-size:14px;line-height:1.5;">${receiptReply}</p>
              </td>
            </tr>
          </table>
          <!--[if mso]></td></tr></table><![endif]-->
        </td>
      </tr>
    </table>
  </body>
</html>`,
    attachments: [{
      filename: 'importa-logo.jpg',
      content: logo.split(',')[1],
      contentType: 'image/jpeg',
      contentId: logoContentId,
    }],
  };
}
