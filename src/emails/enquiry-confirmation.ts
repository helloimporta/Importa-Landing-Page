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
        <td align="center" style="padding:42px 24px 48px;">
          <!--[if mso]><table role="presentation" width="520" cellspacing="0" cellpadding="0" border="0"><tr><td><![endif]-->
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:520px;">
            <tr>
              <td align="left">
                <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                  <tr>
                    <td valign="middle"><img src="cid:${logoContentId}" width="28" height="28" alt="" style="display:block;border:0;border-radius:5px;"></td>
                    <td valign="middle" style="padding-left:9px;color:#292929;font-family:Helvetica Neue,Arial,sans-serif;font-size:17px;font-weight:700;">Importa</td>
                  </tr>
                </table>
              </td>
            </tr>
            <tr>
              <td align="left" style="padding-top:36px;font-family:Helvetica Neue,Arial,sans-serif;">
                <h1 style="margin:0 0 16px;color:#292929;font-size:34px;font-weight:600;line-height:1.12;letter-spacing:-1.2px;">${receiptTitle}</h1>
                <p style="margin:0;color:#3f3f3f;font-size:16px;line-height:1.6;">${receiptBody}</p>
              </td>
            </tr>
            <tr>
              <td align="left" style="padding-top:28px;font-family:Helvetica Neue,Arial,sans-serif;">
                <p style="margin:0;padding-top:15px;border-top:1px solid #d8d8d8;color:#555555;font-size:14px;line-height:1.5;">${receiptReply}</p>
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
