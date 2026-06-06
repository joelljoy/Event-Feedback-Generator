const { google } = require('googleapis');
const fs = require('fs');
const readline = require('readline');

// Load credentials
const credentials = JSON.parse(fs.readFileSync('./config/credentials.json'));
const { client_id, client_secret, redirect_uris } = credentials.web || credentials.installed;

const oAuth2Client = new google.auth.OAuth2(client_id, client_secret, redirect_uris[0]);

// Scopes for Google Forms
const SCOPES = [
  'https://www.googleapis.com/auth/forms.body',
  'https://www.googleapis.com/auth/drive'
];

// Generate auth URL
const authUrl = oAuth2Client.generateAuthUrl({
  access_type: 'offline',
  scope: SCOPES,
});

console.log('\n🔐 Authorize this app by visiting this URL:\n');
console.log(authUrl);
console.log('\n');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question('Enter the code from that page here: ', (code) => {
  rl.close();
  oAuth2Client.getToken(code, (err, token) => {
    if (err) {
      console.error('❌ Error retrieving access token', err);
      return;
    }
    console.log('\n✅ Your refresh token:');
    console.log(token.refresh_token);
    console.log('\n📝 Copy this token to your .env file as GOOGLE_REFRESH_TOKEN\n');
  });
});