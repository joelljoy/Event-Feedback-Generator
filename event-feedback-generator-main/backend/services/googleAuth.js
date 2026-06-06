const { google } = require('googleapis');
const fs = require('fs');
const path = require('path');

let authClient = null;

async function getAuthClient() {
  if (authClient) {
    return authClient;
  }

  try {
    // Load credentials
    const credentialsPath = path.join(__dirname, '../config/credentials.json');
    const credentials = JSON.parse(fs.readFileSync(credentialsPath));
    
    const { client_id, client_secret, redirect_uris } = credentials.web || credentials.installed;
    
    // Create OAuth2 client
    const oAuth2Client = new google.auth.OAuth2(
      client_id,
      client_secret,
      redirect_uris[0]
    );
    
    // Set refresh token
    oAuth2Client.setCredentials({
      refresh_token: process.env.GOOGLE_REFRESH_TOKEN
    });
    
    authClient = oAuth2Client;
    console.log('✅ Google Auth initialized');
    return authClient;
    
  } catch (error) {
    console.error('❌ Error initializing Google Auth:', error.message);
    throw error;
  }
}

module.exports = { getAuthClient };