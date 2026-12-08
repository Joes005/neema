<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>New Residence Inquiry</title>
</head>
<body style="margin:0;padding:0;background-color:#F9F8F3;font-family:Arial,Helvetica,sans-serif;color:#1C1B18;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#F9F8F3;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;background-color:#FFFFFF;border:1px solid #E5E1D8;border-radius:12px;overflow:hidden;">
          <tr>
            <td style="background-color:#1C1B18;padding:24px 28px;">
              <p style="margin:0;font-size:11px;letter-spacing:2.5px;text-transform:uppercase;color:#C5A880;font-weight:bold;">
                LUVELLE INTERIORS · NEW INQUIRY
              </p>
              <h1 style="margin:8px 0 0;font-size:22px;font-weight:500;color:#F9F8F3;">
                Residence Consultation Request
              </h1>
            </td>
          </tr>
          <tr>
            <td style="padding:28px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;">
                <tr>
                  <td style="padding:10px 0;border-bottom:1px solid #EFECE4;width:150px;font-size:12px;text-transform:uppercase;letter-spacing:1px;color:#71552F;font-weight:bold;">
                    Name
                  </td>
                  <td style="padding:10px 0;border-bottom:1px solid #EFECE4;font-size:14px;color:#1C1B18;">
                    {{ $inquiry->name }}
                  </td>
                </tr>
                <tr>
                  <td style="padding:10px 0;border-bottom:1px solid #EFECE4;font-size:12px;text-transform:uppercase;letter-spacing:1px;color:#71552F;font-weight:bold;">
                    Phone
                  </td>
                  <td style="padding:10px 0;border-bottom:1px solid #EFECE4;font-size:14px;color:#1C1B18;">
                    {{ $inquiry->phone }}
                  </td>
                </tr>
                <tr>
                  <td style="padding:10px 0;border-bottom:1px solid #EFECE4;font-size:12px;text-transform:uppercase;letter-spacing:1px;color:#71552F;font-weight:bold;">
                    Email
                  </td>
                  <td style="padding:10px 0;border-bottom:1px solid #EFECE4;font-size:14px;color:#1C1B18;">
                    <a href="mailto:{{ $inquiry->email }}" style="color:#1C1B18;">{{ $inquiry->email }}</a>
                  </td>
                </tr>
                @if($inquiry->location)
                <tr>
                  <td style="padding:10px 0;border-bottom:1px solid #EFECE4;font-size:12px;text-transform:uppercase;letter-spacing:1px;color:#71552F;font-weight:bold;">
                    Location
                  </td>
                  <td style="padding:10px 0;border-bottom:1px solid #EFECE4;font-size:14px;color:#1C1B18;">
                    {{ $inquiry->location }}
                  </td>
                </tr>
                @endif
                @if($inquiry->project_scope)
                <tr>
                  <td style="padding:10px 0;border-bottom:1px solid #EFECE4;font-size:12px;text-transform:uppercase;letter-spacing:1px;color:#71552F;font-weight:bold;">
                    Scope
                  </td>
                  <td style="padding:10px 0;border-bottom:1px solid #EFECE4;font-size:14px;color:#1C1B18;">
                    {{ $inquiry->project_scope }}
                  </td>
                </tr>
                @endif
                @if($inquiry->budget_range)
                <tr>
                  <td style="padding:10px 0;border-bottom:1px solid #EFECE4;font-size:12px;text-transform:uppercase;letter-spacing:1px;color:#71552F;font-weight:bold;">
                    Budget
                  </td>
                  <td style="padding:10px 0;border-bottom:1px solid #EFECE4;font-size:14px;color:#1C1B18;">
                    {{ $inquiry->budget_range }}
                  </td>
                </tr>
                @endif
              </table>

              <div style="margin-top:20px;">
                <p style="margin:0 0 8px;font-size:12px;text-transform:uppercase;letter-spacing:1px;color:#71552F;font-weight:bold;">
                  Project Notes &amp; Timeline
                </p>
                <div style="background-color:#F9F8F3;border:1px solid #E5E1D8;border-radius:8px;padding:14px;font-size:14px;line-height:1.6;color:#1C1B18;white-space:pre-line;">
                  {{ $inquiry->message ?: 'No additional notes provided.' }}
                </div>
              </div>
            </td>
          </tr>
          <tr>
            <td style="background-color:#F2EFE9;padding:14px 28px;font-size:11px;color:#66635B;">
              Source: {{ $inquiry->source }} · Received {{ $inquiry->created_at?->format('d M Y, h:i A') }}
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
