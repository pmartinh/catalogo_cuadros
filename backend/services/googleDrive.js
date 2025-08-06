// backend/services/googleDrive.js
const fs = require('fs');
const { google } = require('googleapis');

const auth = new google.auth.GoogleAuth({
  keyFile: './credentials.json', // archivo de servicio
  scopes: ['https://www.googleapis.com/auth/drive.file']
});
const drive = google.drive({ version: 'v3', auth });

async function uploadToDrive(filename) {
  const fileMetadata = { name: filename };
  const media = {
    mimeType: 'image/jpeg',
    body: fs.createReadStream(`./uploads/${filename}`)
  };
  const response = await drive.files.create({
    resource: fileMetadata,
    media,
    fields: 'id'
  });
  return response.data.id;
}

module.exports = { uploadToDrive };
