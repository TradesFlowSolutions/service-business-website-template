
/**
 * 🚀 NEW BUSINESS SETUP SCRIPT
 * 
 * This script helps you quickly set up a new business website
 * by copying the example config and guiding you through customization
 * 
 * Usage: node scripts/setup-new-business.js
 */

const fs = require('fs');
const path = require('path');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function askQuestion(question) {
  return new Promise((resolve) => {
    rl.question(question, resolve);
  });
}

async function setupNewBusiness() {
  console.log('\n🎨 Service Business Website Template Setup');
  console.log('==========================================\n');
  
  console.log('This script will help you set up your business website quickly!\n');

  // Check if business-config.ts exists
  const configPath = path.join(__dirname, '..', 'config', 'business-config.ts');
  const exampleConfigPath = path.join(__dirname, '..', 'config', 'business-config-example.ts');
  
  if (fs.existsSync(configPath)) {
    const overwrite = await askQuestion('business-config.ts already exists. Overwrite? (y/n): ');
    if (overwrite.toLowerCase() !== 'y') {
      console.log('\nSetup cancelled. Edit config/business-config.ts manually.');
      rl.close();
      return;
    }
  }

  // Copy example to main config
  if (fs.existsSync(exampleConfigPath)) {
    fs.copyFileSync(exampleConfigPath, configPath);
    console.log('✅ Created business-config.ts from example\n');
  }

  // Collect basic information
  const businessName = await askQuestion('Business Name: ');
  const businessTagline = await askQuestion('Business Tagline: ');
  const ownerName = await askQuestion('Owner/Contractor Name: ');
  const phone = await askQuestion('Phone Number: ');
  const email = await askQuestion('Contact Email: ');
  const city = await askQuestion('City: ');
  const state = await askQuestion('State: ');

  console.log('\n🎨 Brand Colors (hex codes)');
  const primaryColor = await askQuestion('Primary Color (default: #1B4B66): ') || '#1B4B66';
  const secondaryColor = await askQuestion('Secondary Color (default: #D4AF37): ') || '#D4AF37';

  // Update the config file
  let configContent = fs.readFileSync(configPath, 'utf8');

  // Replace placeholders with actual values
  configContent = configContent.replace(/name: "[^"]*"/, `name: "${businessName}"`);
  configContent = configContent.replace(/tagline: "[^"]*"/, `tagline: "${businessTagline}"`);
  configContent = configContent.replace(/name: "[^"]*"/, `name: "${ownerName}"`);
  configContent = configContent.replace(/phone: "[^"]*"/, `phone: "${phone}"`);
  configContent = configContent.replace(/email: "[^"]*"/, `email: "${email}"`);
  configContent = configContent.replace(/city: "[^"]*"/, `city: "${city}"`);
  configContent = configContent.replace(/state: "[^"]*"/, `state: "${state}"`);
  configContent = configContent.replace(/primary: "[^"]*"/, `primary: "${primaryColor}"`);
  configContent = configContent.replace(/secondary: "[^"]*"/, `secondary: "${secondaryColor}"`);

  fs.writeFileSync(configPath, configContent);

  console.log('\n✅ Setup Complete!');
  console.log('\n📋 Next Steps:');
  console.log('1. Edit config/business-config.ts to finish customization');
  console.log('2. Add your logo URL to the branding section');
  console.log('3. Upload project photos to /uploads/ folder');
  console.log('4. Update the gallery section with your photos');
  console.log('5. Add real customer testimonials');
  console.log('6. Set up email notifications (get Resend API key)');
  console.log('7. Run "yarn dev" to test your site');
  console.log('\n📖 See SETUP_INSTRUCTIONS.md for detailed guidance!');

  rl.close();
}

if (require.main === module) {
  setupNewBusiness().catch(console.error);
}

module.exports = { setupNewBusiness };
