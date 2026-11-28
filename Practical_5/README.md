# Practical 5 – CityCare Patient Registration

**Aim:** Build an HTML5 form and validate it using JavaScript and regular expressions.

## Run
Open `index.html` in a browser. The form is a client-side demonstration and does not transmit or store patient data.

## Implemented
- Text, email, telephone, date, password, radio, checkbox, select and file controls.
- HTML5 attributes: `required`, `placeholder`, `maxlength`, `min`, `max`, `type`, `accept`.
- JavaScript checks for required fields, name, email, mobile, password strength, matching password, dates, department, gender and consent.
- Inputs are trimmed; submission is prevented if validation fails.

## Viva / analysis answers
1. **HTML5 vs JavaScript validation:** Built-in validation is simple and provides standard checks such as `required`, `type=email`, `min` and `max`. JavaScript is needed for custom rules, password confirmation and tailored messages. Both improve client-side usability; the server must validate again.
2. **RegEx:** Regular expressions describe text patterns. This project uses patterns to check names, email structure, 10-digit mobile numbers and password complexity. RegEx is concise but must be designed and tested carefully.
3. **Unvalidated input risks:** Incorrect or malicious values can cause data corruption, injection attacks or application errors. Client-side validation gives quick feedback but can be bypassed, so server-side validation, sanitization and secure database handling remain essential.
